// The parts of the editing page that do not draw anything: the lock, GitHub, the unpublished draft, and reading and writing the site's data files.
export const OWNER = "gcorderoceramics-byte", REPO = "gcorderoceramics", BRANCH = "main";
const API = `https://api.github.com/repos/${OWNER}/${REPO}/`;
export const LANGS = ["en", "fr", "de"];

/* ---------- The lock ----------
   Nothing secret is in this repository. Publishing needs a GitHub key that only the owner can make.
   It is kept on this device only, encrypted with the password (PBKDF2, AES-GCM); without the password it cannot be read. */
const VAULT = "editor-key", ROUNDS = 600000;
const b64 = (bytes) => { let s = ""; for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768)); return btoa(s); };
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function keyFrom(password, salt, rounds) {
  const raw = await crypto.subtle.importKey("raw", new TextEncoder().encode(password.normalize("NFC")), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({name: "PBKDF2", hash: "SHA-256", salt, iterations: rounds}, raw, {name: "AES-GCM", length: 256}, false, ["encrypt", "decrypt"]);
}
export const vault = {
  exists: () => !!localStorage.getItem(VAULT),
  async lock(token, password) {
    const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const data = await crypto.subtle.encrypt({name: "AES-GCM", iv}, await keyFrom(password, salt, ROUNDS), new TextEncoder().encode(token));
    localStorage.setItem(VAULT, JSON.stringify({rounds: ROUNDS, salt: b64(salt), iv: b64(iv), data: b64(new Uint8Array(data))}));
  },
  async open(password) {   // null when the password is wrong
    const v = JSON.parse(localStorage.getItem(VAULT));
    try {
      return new TextDecoder().decode(await crypto.subtle.decrypt({name: "AES-GCM", iv: unb64(v.iv)}, await keyFrom(password, unb64(v.salt), v.rounds), unb64(v.data)));
    } catch (e) { return null; }
  },
  forget: () => localStorage.removeItem(VAULT),
};

/* ---------- GitHub ---------- */
let token = null;
export const setToken = (t) => { token = t; };
export class GitHubError extends Error { constructor(status, text) { super(text); this.status = status; } }
async function call(path, {method = "GET", body, raw} = {}) {
  let r;
  try {
    r = await fetch(API + path, {method, cache: "no-store", referrerPolicy: "no-referrer", body: body && JSON.stringify(body),
      headers: {Authorization: "Bearer " + token, Accept: raw ? "application/vnd.github.raw+json" : "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28"}});
  } catch (e) { throw new GitHubError(0, "No connection. Check your internet and try again."); }
  if (!r.ok) {
    const said = await r.json().catch(() => ({}));
    throw new GitHubError(r.status, r.status === 401 ? "GitHub no longer accepts your key. It may have expired."
      : r.status === 403 || r.status === 404 ? "Your key is not allowed to change this website." : `GitHub answered with an error (${r.status}: ${said.message || "no details"}).`);
  }
  return raw ? r.text() : r.json();
}
// Storing one unused, empty text proves that the key may write, and changes nothing on the site.
export const checkKey = () => call("git/blobs", {method: "POST", body: {content: "", encoding: "utf-8"}});

/* ---------- The site's files and the draft ----------
   draft: path -> {text} or {bytes} or {gone: true}, each with `was`, the version it was made from. */
const files = {head: null, tree: new Map(), text: new Map()};
export let draft = new Map();
let steps = [];
const recent = new Map();   // photographs just published, which the real site does not have yet
const isText = (p) => /^[^/]+\.(html|js|xml|css)$/.test(p) && p !== "matter.min.js";

async function readHead() {
  const head = (await call("git/ref/heads/" + BRANCH)).object.sha;
  if (head === files.head) return;
  const commit = await call("git/commits/" + head);
  const list = await call(`git/trees/${commit.tree.sha}?recursive=1`);
  if (list.truncated) throw new Error("The list of files is too long to read.");
  const tree = new Map(list.tree.filter((f) => f.type === "blob").map((f) => [f.path, f.sha]));
  const text = new Map();
  await Promise.all([...tree].filter(([p]) => isText(p)).map(async ([p, sha]) => {
    text.set(p, files.tree.get(p) === sha && files.text.has(p) ? files.text.get(p) : await call("git/blobs/" + sha, {raw: true}));
  }));
  Object.assign(files, {head, commit, tree, text});
}

function idb(mode, work) {
  return new Promise((done, fail) => {
    const open = indexedDB.open("editor", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("kept");
    open.onerror = () => fail(open.error);
    open.onsuccess = () => {
      const t = open.result.transaction("kept", mode), r = work(t.objectStore("kept"));
      t.oncomplete = () => { open.result.close(); done(r.result); };
      t.onerror = t.onabort = () => fail(t.error);
    };
  });
}
let saving = Promise.resolve();
const listeners = [];
export const onChange = (f) => listeners.push(f);
function changed() {
  const copy = new Map(draft);
  saving = saving.then(() => idb("readwrite", (s) => s.put(copy, "draft"))).catch(() => listeners.forEach((f) => f("unsaved")));
  listeners.forEach((f) => f());
}

export async function load() {
  await readHead();
  draft = (await idb("readonly", (s) => s.get("draft")).catch(() => null)) || new Map();
  steps = [];
  await syncPreview(true);
}
export const exists = (p) => draft.has(p) ? !draft.get(p).gone : files.tree.has(p);
export const read = (p) => draft.has(p) ? draft.get(p).text : files.text.get(p);
export const textFiles = () => [...new Set([...files.text.keys(), ...draft.keys()])].filter((p) => isText(p) && exists(p));
export const bytesOf = (p) => draft.has(p) ? draft.get(p).bytes : recent.get(p);

// Everything changed inside `work` becomes one step for the Undo button.
export function change(work) {
  const before = new Map(draft);
  const put = (p, entry) => {
    const was = draft.has(p) ? draft.get(p).was : files.tree.get(p) || null;
    if (entry.text !== undefined && entry.text === files.text.get(p)) draft.delete(p);
    else if (entry.gone && !was) draft.delete(p);
    else draft.set(p, {...entry, was});
  };
  try { work({write: (p, text) => put(p, {text}), store: (p, bytes) => put(p, {bytes}), remove: (p) => put(p, {gone: true})}); }
  catch (e) { draft = before; throw e; }
  steps.push(before);
  if (steps.length > 40) steps.shift();
  changed();
}
export const canUndo = () => steps.length > 0;
export function undo() { draft = steps.pop(); changed(); }
export function discard() { steps.push(new Map(draft)); draft = new Map(); changed(); }

/* ---------- Preview ----------
   admin/preview/ shows the site with the draft in it: sw.js answers from this cache first and from the real site otherwise. */
const base = new URL("preview/", import.meta.url).href;
export const previewAddress = (p) => base + p;
const typeOf = (p) => ({html: "text/html; charset=utf-8", js: "text/javascript; charset=utf-8", css: "text/css; charset=utf-8", xml: "text/xml", webp: "image/webp"}[p.split(".").pop()] || "application/octet-stream");
const shown = new Map();
// Google's ad code stays out of the preview: there it would run beside the unlocked editor and its key.
const withoutAds = (html) => html.replace(/<script\b[^>]*\bpagead2\.googlesyndication\.com[^>]*>\s*<\/script>\n?/g, "");
export async function startPreview() {
  if (!navigator.serviceWorker) throw new Error("This browser cannot show the preview. Leave private browsing, or use a current Safari or Chrome.");
  const reg = await navigator.serviceWorker.register(new URL("sw.js", import.meta.url), {scope: base});
  const sw = reg.installing || reg.waiting || reg.active;
  if (sw.state !== "activated") await new Promise((ok) => sw.addEventListener("statechange", () => { if (sw.state === "activated") ok(); }));
}
let turn = Promise.resolve();   // one at a time, so that nobody is told "ready" too early
export function syncPreview(fresh, stamp) { return turn = turn.catch(() => {}).then(() => fill(fresh, stamp)); }
async function fill(fresh, stamp = (p, t) => t) {
  if (fresh) { await caches.delete("editor-preview"); shown.clear(); }
  const cache = await caches.open("editor-preview");
  const wanted = new Map(recent);
  for (const p of files.text.keys()) wanted.set(p, files.text.get(p));
  for (const [p, d] of draft) wanted.set(p, d.gone ? null : d.text !== undefined ? d.text : d.bytes);
  await Promise.all([...new Set([...wanted.keys(), ...shown.keys()])].map(async (p) => {
    let v = wanted.get(p);
    if (typeof v === "string" && p.endsWith(".html")) v = withoutAds(stamp(p, v));
    if (wanted.has(p) && shown.has(p) && shown.get(p) === v) return;
    shown.set(p, v);
    if (!wanted.has(p)) { shown.delete(p); return cache.delete(base + p); }
    return cache.put(base + p, v === null ? new Response("", {status: 404}) : new Response(v, {headers: {"Content-Type": typeOf(p)}}));
  }));
}
export const clearPreview = () => caches.delete("editor-preview");

/* ---------- Publishing: the whole draft becomes one commit ---------- */
const MARK = "Website edit: ";
export async function clashes() {   // files in the draft that someone else has changed since
  await readHead();
  return [...draft].filter(([p, d]) => (files.tree.get(p) || null) !== d.was).map(([p]) => p);
}
export function keepMine(paths) { paths.forEach((p) => { draft.set(p, {...draft.get(p), was: files.tree.get(p) || null}); }); changed(); }
export function dropMine(paths) { paths.forEach((p) => draft.delete(p)); steps = []; changed(); }

export async function publish(title, progress) {
  await readHead();
  const out = new Map([...draft].filter(([p, d]) => !(d.gone && !files.tree.has(p))));
  // Visitors' browsers keep .js and .css files for a while; a new ?v= number makes them fetch the new ones at once.
  const fresh = [...out.keys()].filter((p) => /^[^/]+\.(js|css)$/.test(p));
  if (fresh.length) for (const p of textFiles().filter((f) => f.endsWith(".html"))) {
    const old = read(p), text = fresh.reduce((t, f) => t.replace(new RegExp(`(["'])${f.replace(/\./g, "\\.")}(?:\\?v=(\\d+))?\\1`, "g"), (m, q, v) => `${q}${f}?v=${Number(v || 0) + 1}${q}`), old);
    if (text !== old) out.set(p, {text});
  }
  const entries = [];
  let n = 0;
  for (const [path, d] of out) {
    const entry = {path, mode: "100644", type: "blob"};
    if (d.gone) entry.sha = null;
    else if (d.text !== undefined) entry.content = d.text;
    else { progress(`Sending photos (${++n})`); entry.sha = (await call("git/blobs", {method: "POST", body: {content: b64(new Uint8Array(d.bytes)), encoding: "base64"}})).sha; }
    entries.push(entry);
  }
  progress("Publishing");
  const tree = await call("git/trees", {method: "POST", body: {base_tree: files.commit.tree.sha, tree: entries}});
  const commit = await call("git/commits", {method: "POST", body: {message: MARK + title, tree: tree.sha, parents: [files.head]}});
  await call("git/refs/heads/" + BRANCH, {method: "PATCH", body: {sha: commit.sha, force: false}});
  for (const [p, d] of out) if (d.bytes) recent.set(p, d.bytes);
  draft = new Map(); steps = []; changed();
  await readHead();
}
export async function lastEdit() {   // the newest change, when it was made here and can be taken back
  await readHead();
  const c = files.commit;
  return c.message.startsWith(MARK) && c.parents.length === 1 ? {title: c.message.slice(MARK.length), date: c.committer.date} : null;
}
export async function takeBack(title) {
  const parent = await call("git/commits/" + files.commit.parents[0].sha);
  const commit = await call("git/commits", {method: "POST", body: {message: "Take back: " + title, tree: parent.tree.sha, parents: [files.head]}});
  await call("git/refs/heads/" + BRANCH, {method: "PATCH", body: {sha: commit.sha, force: false}});
  await readHead();
  await syncPreview(true);
}

/* ---------- Data inside the .js files: const NAME = {...}; ---------- */
function literal(s, i) {   // reads one plain value (also unquoted names, comments and trailing commas); never runs it
  const fail = () => { throw new Error("The site's data file has a form this page cannot read."); };
  const skip = () => { for (;;) { while (/\s/.test(s[i])) i++; if (s.startsWith("//", i)) { i = s.indexOf("\n", i); if (i < 0) fail(); } else if (s.startsWith("/*", i)) i = s.indexOf("*/", i) + 2; else return; } };
  const text = () => { const from = i++; while (s[i] !== '"') { if (i >= s.length) fail(); i += s[i] === "\\" ? 2 : 1; } return JSON.parse(s.slice(from, ++i)); };
  const value = () => {
    skip();
    if (s[i] === '"') return text();
    if (s[i] === "[") { const a = []; i++; for (skip(); s[i] !== "]"; skip()) { a.push(value()); skip(); if (s[i] === ",") i++; else if (s[i] !== "]") fail(); } i++; return a; }
    if (s[i] === "{") {
      const o = {}; i++;
      for (skip(); s[i] !== "}"; skip()) {
        let k; if (s[i] === '"') k = text(); else { const m = /^[\w$]+/.exec(s.slice(i, i + 60)); if (!m) fail(); k = m[0]; i += k.length; }
        skip(); if (s[i++] !== ":") fail();
        o[k] = value(); skip(); if (s[i] === ",") i++; else if (s[i] !== "}") fail();
      }
      i++; return o;
    }
    const m = /^(?:true|false|null|-?\d+(?:\.\d+)?)/.exec(s.slice(i, i + 40)); if (!m) fail();
    i += m[0].length; return JSON.parse(m[0]);
  };
  const v = value();
  return [v, i];
}
function locate(src, name) {
  const m = new RegExp(`^const ${name} = `, "m").exec(src);
  if (!m) throw new Error(`${name} is missing from the site's files.`);
  const from = m.index + m[0].length, [value, to] = literal(src, from);
  return {from, to, value};
}
export const getData = (file, name) => locate(read(file), name).value;
export function setData(src, name, value) {
  const {from, to} = locate(src, name);
  const text = name === "WORKS" ? "[\n" + value.map((w) => JSON.stringify(w, null, 2)).join(",\n") + "\n]"
    : name === "MENU" ? "[\n" + value.map((m) => "  " + JSON.stringify(m)).join(",\n") + "\n]"
    : name === "LINEUP" ? JSON.stringify(value) : JSON.stringify(value, null, 2);
  return src.slice(0, from) + text + src.slice(to);
}
// One line of TRANSLATIONS, leaving the other lines and the comments as they are.
export function setTranslation(src, english, fr, de) {
  const key = JSON.stringify(english.toLowerCase()), line = `  ${key}: ${JSON.stringify([fr, de]).replace('","', '", "')},`;
  const {to} = locate(src, "TRANSLATIONS");
  const at = src.indexOf("\n  " + key + ":");
  if (at >= 0 && at < to) { const end = src.indexOf("\n", at + 1); return src.slice(0, at + 1) + line + src.slice(end); }
  return src.slice(0, to - 1) + line + "\n" + src.slice(to - 1);
}

/* ---------- sitemap.xml ---------- */
const SITE = "https://gcorderoceramics.ch/";
const addressOf = (p, l) => SITE + p + (l ? (p.includes("?") ? "&amp;" : "?") + "lang=" + l : "");
export function addToSitemap(xml, p) {
  const alt = LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${addressOf(p, l)}"/>`).join("") + `<xhtml:link rel="alternate" hreflang="x-default" href="${addressOf(p)}"/>`;
  return xml.replace("</urlset>", ["", ...LANGS].map((l) => `<url><loc>${addressOf(p, l)}</loc>${alt}</url>\n`).join("") + "</urlset>");
}
export function dropFromSitemap(xml, p) {
  const gone = ["", ...LANGS].map((l) => `<loc>${addressOf(p, l)}</loc>`);
  return xml.split("\n").filter((line) => !gone.some((g) => line.includes(g))).join("\n");
}
