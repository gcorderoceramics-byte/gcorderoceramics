import * as core from "./core.js";
import {photo, cutout} from "./images.js";
const {LANGS, read, exists, change, getData, setData} = core;
const NAMES = {en: "English", fr: "French", de: "German"};
const SUFFIX = " | Gabriel Cordero Ceramics";
// The pages the site is built around; they can be edited but not deleted.
const CORE = ["index.html", "work.html", "piece.html", "portfolio.html", "commissions.html", "about.html", "statement.html", "cv.html", "contact.html"];
const app = document.getElementById("app");

/* ---------- Small helpers ---------- */
function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (k === "value" || k === "checked") el[k] = v;
    else el.setAttribute(k, v === true ? "" : v);
  }
  el.append(...kids.flat().filter((x) => x !== null && x !== undefined && x !== false));
  return el;
}
const button = (text, onclick, kind = "", props = {}) => h("button", {type: "button", class: "b " + kind, onclick, ...props}, text);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const slugOf = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
const spans = (v) => v.en === v.fr && v.en === v.de ? v.en : LANGS.map((l) => `<span lang="${l}">${v[l]}</span>`).join("");
const plain = (html) => new DOMParser().parseFromString(html, "text/html").body.textContent.trim();
const filled = (v) => ({en: v.en, fr: v.fr || v.en, de: v.de || v.en});   // a language left empty shows the English
// Words that site.js puts straight into the page
const safeWords = (s) => s.replace(/[<>]/g, "").replace(/"([^"]*)"/g, "“$1”").replace(/"/g, "”");
let toastTimer;
function toast(text) {
  document.querySelectorAll(".toast").forEach((t) => t.remove());
  const t = h("div", {class: "toast", role: "status"}, text);
  (document.querySelector("dialog[open]") || document.body).append(t);
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.remove(), 6000);
}
const pictures = new Map();
function picture(p) {   // address of a photograph, also when it is not published yet
  const bytes = core.bytesOf(p);
  if (!bytes) return "../" + p;
  if (!pictures.has(bytes)) pictures.set(bytes, URL.createObjectURL(new Blob([bytes], {type: "image/webp"})));
  return pictures.get(bytes);
}
async function busy(btn, work) {
  const text = btn.textContent;
  btn.disabled = true;
  try { await work((t) => { btn.textContent = t; }); }
  catch (e) { if (e.status === 401) return locked("Your GitHub key has expired or was removed. Make a new one; your unpublished changes are kept."); console.error(e); toast(e.message); }
  finally { btn.disabled = false; btn.textContent = text; }
}

/* ---------- Sheets ---------- */
function sheet(title, content, actions = []) {
  const d = h("dialog", {"aria-label": title});
  const close = () => { d.close(); };
  d.addEventListener("close", () => d.remove());
  d.append(h("header", {}, h("h2", {}, title), button("Close", close, "soft small")), h("div", {class: "in stack"}, content), ...(actions.length ? [h("footer", {}, actions)] : []));
  document.body.append(d);
  d.showModal();
  return close;
}
const ask = (title, text, yes) => new Promise((done) => {
  let answer = false;
  const close = sheet(title, [h("p", {}, text)], [button(yes, () => { answer = true; close(); })]);
  [...document.querySelectorAll("dialog")].pop().addEventListener("close", () => done(answer));
});

/* ---------- Fields ---------- */
let counter = 0;
function field(label, input, note) {
  input.id = "f" + ++counter;
  return h("div", {class: "f"}, h("label", {for: input.id}, label), input, note && h("small", {}, note));
}
const translate = (from, l) => h("a", {href: "#", onclick: (e) => { e.preventDefault(); window.open(`https://www.deepl.com/translator#en/${l}/${encodeURIComponent(from())}`, "_blank", "noopener"); }}, "Translate with DeepL");
// Three plain text fields. get() gives {en, fr, de}.
function words(label, value, long) {
  const inputs = {};
  const box = h("div", {class: "trio"}, LANGS.map((l) => {
    const i = inputs[l] = h(long ? "textarea" : "input", {value: value[l] || "", id: "f" + ++counter, lang: l});
    return h("div", {class: "f"}, h("div", {class: "lab"}, h("label", {for: i.id}, label ? `${label}, ${NAMES[l]}` : NAMES[l]), l !== "en" && translate(() => inputs.en.value, l)), i);
  }));
  return {box, inputs, get: () => Object.fromEntries(LANGS.map((l) => [l, inputs[l].value.trim()]))};
}
const safeLink = (s) => {
  s = s.trim();
  if (/^(https?:|mailto:|tel:|#)/i.test(s)) return s;
  if (/^[\w-]+\.html([?#].*)?$/.test(s)) return s;
  if (/^photos\/[\w./-]+$/.test(s)) return s;
  if (/^[^\s@/:]+@[^\s@/:]+\.[a-z]+$/i.test(s)) return "mailto:" + s;
  if (/^[\w-]+(\.[\w-]+)+([/?#].*)?$/.test(s)) return "https://" + s;
  return "";
};
// Keeps only what the site's texts are made of.
function clean(root, block) {
  const walk = (n) => {
    if (n.nodeType === 3) return esc(n.data.replace(/\u00a0(?=\S)/g, "\u00a0")).replace(/&quot;/g, '"');
    if (n.nodeType !== 1) return "";
    const inner = [...n.childNodes].map(walk).join(""), tag = n.tagName;
    if (tag === "BR") return "<br>";
    if (tag === "B" || tag === "STRONG") return inner && `<strong>${inner}</strong>`;
    if (tag === "I" || tag === "EM") return inner && `<em>${inner}</em>`;
    if (tag === "A") { const to = safeLink(n.getAttribute("href") || ""); return to && inner ? `<a href="${esc(to)}">${inner}</a>` : inner; }
    if (tag === "SPAN" && inner) {
      const a = (n.classList.contains("whole") ? ' class="whole"' : "") + ["data-from", "data-until"].map((k) => /^\d{4}-\d\d-\d\d$/.test(n.getAttribute(k) || "") ? ` ${k}="${n.getAttribute(k)}"` : "").join("") + (n.hasAttribute("data-from") && n.hidden ? " hidden" : "");
      return a ? `<span${a}>${inner}</span>` : inner;
    }
    if (tag === "P" || tag === "DIV") return block ? `\u0001${inner}\u0001` : inner + "<br>";
    if (tag === "SCRIPT" || tag === "STYLE") return "";
    return inner;
  };
  let out = [...root.childNodes].map(walk).join("");
  if (!block) return out.replace(/(<br>|\s)+$/, "").trim();
  return out.split("\u0001").map((p) => p.replace(/^(<br>|\s)+|(<br>|\s)+$/g, "")).filter(Boolean).map((p) => `<p>${p}</p>`).join("");
}
function rich(label, html, block, l, source) {
  const box = h("div", {class: "rich", contenteditable: "true", role: "textbox", "aria-multiline": "true", "aria-label": label, lang: l || "en"});
  box.innerHTML = html;
  let touched = false;
  box.addEventListener("input", () => { touched = true; });
  box.addEventListener("keydown", (e) => { if (e.key === "Enter" && !block) { e.preventDefault(); document.execCommand("insertLineBreak"); } });
  box.addEventListener("focus", () => document.execCommand("defaultParagraphSeparator", false, "p"));
  box.addEventListener("paste", (e) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text/plain").trim(), parts = text.split(/\n\s*\n/);
    if (block && parts.length > 1) document.execCommand("insertHTML", false, parts.map((p) => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join(""));
    else document.execCommand("insertText", false, text.replace(/\s*\n\s*/g, " "));
  });
  box.addEventListener("drop", (e) => e.preventDefault());
  const tool = (name, text, run) => h("button", {type: "button", "aria-label": name, onmousedown: (e) => e.preventDefault(), onclick: () => { run(); touched = true; }}, text);
  const link = () => {
    const sel = getSelection();
    if (!sel.rangeCount || sel.isCollapsed || !box.contains(sel.anchorNode)) return toast("First select the words that should become a link.");
    const range = sel.getRangeAt(0).cloneRange(), to = h("input", {placeholder: "https://… or a page such as work.html"});
    const close = sheet("Add a link", [field("Where should it go?", to)], [button("Add link", () => {
      const ok = safeLink(to.value); if (!ok) return toast("This address is not complete.");
      close(); box.focus(); sel.removeAllRanges(); sel.addRange(range); document.execCommand("createLink", false, ok); touched = true;
    })]);
  };
  const el = h("div", {class: "f"}, h("div", {class: "lab"}, label, source && translate(source, l)), box,
    h("div", {class: "tools"}, tool("Bold", h("b", {}, "B"), () => { box.focus(); document.execCommand("bold"); }), tool("Italic", h("i", {}, "I"), () => { box.focus(); document.execCommand("italic"); }), tool("Link", "Link", link)));
  return {el, box, touched: () => touched, touch: () => { touched = true; }, get: () => clean(box, block), text: () => box.innerText.trim()};
}
const pick = (text, multiple, onfiles, kind = "soft") => {
  const i = h("input", {type: "file", accept: "image/*", multiple, "aria-label": text, onchange: () => { const all = [...i.files]; i.value = ""; if (all.length) onfiles(all, b); }});
  const t = h("span", {}, text), b = h("span", {class: "b pick " + kind}, t, i);
  return b;
};
async function working(b, run) {
  const t = b.querySelector("span"), old = t.textContent, i = b.querySelector("input");
  t.textContent = "Preparing photo"; i.disabled = true;
  try { await run(); } catch (e) { console.error(e); toast(e.message); } finally { t.textContent = old; i.disabled = false; }
}
function freeName(folder, name) {
  const s = slugOf(name.replace(/\.\w+$/, "")) || "photo", taken = (n) => exists(`photos/${folder}${n}.webp`);
  let n = s, i = 2;
  while (taken(n)) n = `${s}-${i++}`;
  return n;
}

/* ---------- The lock ---------- */
function locked(note) {
  core.setToken(null);
  return core.vault.exists() && !note ? unlockView() : setupView(note);
}
function unlockView() {
  const pass = h("input", {type: "password", autocomplete: "current-password", required: true}), err = h("p", {class: "error", role: "alert"});
  const go = h("button", {class: "b"}, "Unlock");
  app.replaceChildren(h("main", {class: "gate stack"}, h("h1", {}, "Edit the website"),
    h("form", {class: "stack", onsubmit: (e) => { e.preventDefault(); err.textContent = ""; busy(go, async () => {
      const token = await core.vault.open(pass.value);
      if (!token) { err.textContent = "This password is not right."; pass.select(); return; }
      await enter(token);
    }); }}, h("input", {type: "text", autocomplete: "username", value: "website-editor", hidden: true}), field("Password", pass), err, go),
    button("I forgot my password", () => setupView("Choose a new password. You need a new GitHub key for this; your unpublished changes are kept."), "danger")));
  pass.focus();
}
function setupView(note) {
  const make = "https://github.com/settings/personal-access-tokens/new?" + new URLSearchParams({name: "Website editor", description: "Lets the editing page publish changes to my website", target_name: core.OWNER, expires_in: "366", contents: "write"});
  const key = h("input", {type: "password", autocomplete: "off", required: true, placeholder: "github_pat_…"});
  const pass = h("input", {type: "password", autocomplete: "new-password", required: true, minlength: 10}), again = h("input", {type: "password", autocomplete: "new-password", required: true});
  const err = h("p", {class: "error", role: "alert"}), go = h("button", {class: "b"}, "Save and open the editor");
  app.replaceChildren(h("main", {class: "gate stack"}, h("h1", {}, "Set up this device"),
    h("p", {}, note || "You do this once on each phone or computer. Afterwards you only type your password."),
    /iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone && h("p", {class: "card"}, "On an iPhone or iPad, first tap Share, then Add to Home Screen, and open the editor from that icon. Safari itself forgets the key after about a week without a visit."),
    h("ol", {},
      h("li", {}, "Sign in to GitHub as ", h("b", {}, core.OWNER), ", the account that owns the website."),
      h("li", {}, h("a", {href: make, target: "_blank", rel: "noopener noreferrer"}, "Open the page that makes your key"), ". Most of it is already filled in."),
      h("li", {}, "Under “Repository access” choose “Only select repositories”, then ", h("b", {}, core.REPO), "."),
      h("li", {}, "Press “Generate token”, copy the key and paste it here. Keep a copy only in your password app, and never give it to anyone.")),
    h("form", {class: "stack", onsubmit: (e) => { e.preventDefault(); err.textContent = "";
      if (pass.value !== again.value) { err.textContent = "The two passwords are different."; return; }
      busy(go, async () => {
        const token = key.value.trim();
        core.setToken(token);
        try { await core.checkKey(); }
        catch (x) { err.textContent = x.status === 401 ? "GitHub does not know this key. Copy it again in full." : x.status === 403 || x.status === 404 ? `This key cannot change the website. Check that you were signed in as ${core.OWNER}, chose the repository ${core.REPO}, and that “Contents” says “Read and write”.` : x.message; return; }
        await core.vault.lock(token, pass.value);
        await enter(token);
      }); }}, h("input", {type: "text", autocomplete: "username", value: "website-editor", hidden: true}),
      field("GitHub key", key), field("Choose a password", pass, "At least 10 characters. It protects the key on this device."), field("The same password again", again), err, go),
    core.vault.exists() && button("Back to the password", () => unlockView(), "danger")));
}
let open = false, idle = Date.now();
async function enter(token) {
  core.setToken(token);
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  await core.startPreview();
  await core.load();
  open = true; idle = Date.now();
  show();
}
async function lock() { open = false; core.setToken(null); await core.clearPreview(); location.reload(); }
["pointerdown", "keydown"].forEach((t) => addEventListener(t, () => { idle = Date.now(); }, true));
setInterval(() => { if (open && Date.now() - idle > 30 * 60000) lock(); }, 20000);

/* ---------- Pages as data ---------- */
const split = (src) => /^([\s\S]*<main id="main">)([\s\S]*)(<\/main>[\s\S]*)$/.exec(src);
function parse(path) {
  const m = split(read(path)), doc = document.implementation.createHTMLDocument(""), main = doc.createElement("main");
  doc.body.append(main); main.innerHTML = m[2];
  return {main, text: () => m[1] + main.innerHTML.replace(/ hidden=""/g, " hidden") + m[3]};
}
const nth = (main, n) => main.querySelectorAll("*")[n];
function editPage(path, work) { const p = parse(path); work(p.main); change((c) => c.write(path, p.text())); }
// Numbers every element, so that a tap in the preview finds the same element in the file.
function stamp(path, src) {
  const m = split(src); if (!m) return src;
  const main = document.implementation.createHTMLDocument("").createElement("main");
  main.innerHTML = m[2];
  main.querySelectorAll("*").forEach((el, i) => el.setAttribute("data-e", i));
  return m[1] + main.innerHTML + m[3];
}
const titleIn = (src, l) => { const m = new RegExp(`data-title-${l}="([^"]*)"`).exec(src); return m ? plain(m[1]).replace(SUFFIX, "") : ""; };
const pageName = (path) => path === "index.html" ? "Home" : titleIn(read(path), "en") || path;
const pages = () => { const all = core.textFiles().filter((p) => p.endsWith(".html") && p !== "piece.html"); return [...CORE.filter((p) => all.includes(p)), ...all.filter((p) => !CORE.includes(p)).sort()]; };
function withHead(src, titles, about) {
  const put = (re, v) => { src = src.replace(re, (m, a, b) => a + esc(v) + b); };
  const full = (t) => t + SUFFIX;
  if (titles) {
    put(/(<title>)[^<]*(<\/title>)/, full(titles.en)); put(/(<meta property="og:title" content=")[^"]*(")/, full(titles.en));
    LANGS.forEach((l) => put(new RegExp(`(data-title-${l}=")[^"]*(")`), full(titles[l])));
  }
  put(/(<meta name="description" content=")[^"]*(")/, about); put(/(<meta property="og:description" content=")[^"]*(")/, about);
  return src;
}

/* ---------- Start: everything there is to edit ---------- */
const mark = (...paths) => paths.some((p) => core.draft.has(p)) ? " dot" : "";
function frame(title, ...content) {
  return [h("div", {class: "bar"}, title !== "Website" && h("a", {class: "b soft small", href: "#"}, "All pages"), h("strong", {}, title), title === "Website" && h("a", {href: "../", target: "_blank"}, "See the live site"), button("Lock", lock, "soft small")), h("main", {class: "view"}, content)];
}
function homeView() {
  const item = (href, name, note, dot) => h("li", {}, h("a", {class: "go", href}, h("span", {}, h("b", {class: dot}, name), h("span", {class: "quiet"}, note))));
  const notes = {"index.html": "First screen, exhibition announcement, texts", "work.html": "The shelves; pieces themselves are under Pieces", "about.html": "Your biography", "statement.html": "Your artist statement"};
  const menu = getData("words.js", "MENU").map((m) => m.href);
  app.replaceChildren(...frame("Website",
    h("section", {class: "stack"}, h("h1", {}, "What would you like to change?"),
      h("ul", {class: "list wide"},
        item("#pieces", "Pieces", `${getData("works.js", "WORKS").filter((w) => !w.sold).length} for sale. Prices, sold, photos, new pieces`, mark("works.js", "translations.js")),
        item("#words", "Menu, buttons and footer", "Menu order, newsletter text, how to buy, categories", mark("words.js")))),
    h("section", {class: "stack"}, h("h2", {}, "Pages"),
      h("ul", {class: "list wide"}, pages().map((p) => item("#page/" + p, pageName(p), notes[p] || (CORE.includes(p) ? "" : menu.includes(p) ? "Added by you, in the menu" : "Added by you, not in the menu"), mark(p)))),
      button("Add a page", newPage)),
    h("section", {class: "stack"}, h("h2", {}, "Made a mistake?"), h("p", {class: "quiet"}, "You can take back the last thing you published."), button("Take back the last publication", (e) => busy(e.target, takeBack), "soft"))));
}
async function takeBack() {
  if (core.draft.size) return toast("First publish or discard your current changes.");
  const last = await core.lastEdit();
  if (!last) return toast("The newest change to the website was not made on this page, so it cannot be taken back here.");
  if (!await ask("Take back the last publication?", `“${last.title}”, published ${new Date(last.date).toLocaleString("en-GB", {dateStyle: "long", timeStyle: "short"})}. The website returns to how it was before.`, "Take it back")) return;
  await core.takeBack(last.title);
  toast("Taken back. The website follows in a minute or two."); show();
}

function newPage() {
  const title = words("Title", {}), intro = words("Opening text", {}, true), inMenu = h("input", {type: "checkbox", checked: true});
  const close = sheet("Add a page", [title.box, intro.box, h("label", {class: "check"}, inMenu, "Show it in the menu")], [button("Add page", () => {
    const t = filled(title.get()), i = filled(intro.get());
    if (!t.en) return toast("Give the page a title in English.");
    let path = (slugOf(t.en) || "page") + ".html", n = 2;
    while (exists(path)) path = `${slugOf(t.en)}-${n++}.html`;
    const m = split(read("contact.html"));
    const p = i.en ? "\n" + LANGS.map((l) => `<p lang="${l}">${esc(i[l]).replace(/\n/g, "<br>")}</p>`).join("") : "";
    const e = Object.fromEntries(LANGS.map((l) => [l, esc(t[l])]));
    change((c) => {
      c.write(path, withHead(m[1], t, i.en || t.en) + `\n<div class="page-head"><h1>${spans(e)}</h1>${p}</div>\n` + m[3]);
      c.write("sitemap.xml", core.addToSitemap(read("sitemap.xml"), path));
      if (inMenu.checked) c.write("words.js", setData(read("words.js"), "MENU", [...getData("words.js", "MENU"), {href: path, ...t}]));
    });
    close(); location.hash = "#page/" + path;
  })]);
}
function pageSettings(path) {
  const src = read(path), home = path === "index.html", title = words("Title", Object.fromEntries(LANGS.map((l) => [l, titleIn(src, l)])));
  const about = h("textarea", {value: plain((/<meta name="description" content="([^"]*)"/.exec(src) || [])[1] || "")});
  const close = sheet("Page settings", [!home && title.box, field("Description for Google and shared links, in English", about, "One or two sentences. Not shown on the page."),
    !CORE.includes(path) && button("Delete this page", async () => {
      if (!await ask("Delete this page?", `“${pageName(path)}” disappears from the website when you publish.`, "Delete")) return;
      change((c) => { c.remove(path); c.write("sitemap.xml", core.dropFromSitemap(read("sitemap.xml"), path)); c.write("words.js", setData(read("words.js"), "MENU", getData("words.js", "MENU").filter((m) => m.href !== path))); });
      close(); location.hash = "#";
    }, "danger")], [button("Save", () => {
    const t = filled(title.get());
    if (!home && !t.en) return toast("The page needs a title in English.");
    change((c) => c.write(path, withHead(src, home ? null : t, about.value.trim())));
    close();
  })]);
}

/* ---------- A page: tap anything in the preview to change it ---------- */
let current = null, trying = false;
function pageView(address) {
  const path = address.split(/[?#]/)[0];
  if (!exists(path)) { location.hash = "#"; return; }
  const frameEl = h("iframe", {title: "Preview of the page"}), piece = new URLSearchParams(address.split("?")[1] || "").get("p");
  const mode = h("div", {class: "seg", role: "group", "aria-label": "Mode"}), hint = h("div", {class: "hint"});
  const draw = () => {
    mode.replaceChildren(...[["Edit", false], ["Try it", true]].map(([t, v]) => h("button", {type: "button", "aria-pressed": String(trying === v), onclick: () => { trying = v; draw(); frameEl.contentWindow.location.replace(core.previewAddress(address)); }}, t)));
    hint.hidden = trying;
    hint.replaceChildren(h("span", {}, piece ? "Tap the piece to change it." : "Tap any text or photo to change it."), ...(piece ? [] : [button("Add to this page", () => addSection(path), "soft small"), button("Settings", () => pageSettings(path), "soft small")]));
  };
  draw();
  const box = h("div", {class: "pageview"}, h("div", {class: "bar"}, h("a", {class: "b soft small", href: piece ? "#pieces" : "#"}, piece ? "Pieces" : "All pages"), h("strong", {}, piece ? "Piece" : pageName(path)), mode), hint, frameEl);
  app.replaceChildren(box);
  let scroll = 0;
  frameEl.addEventListener("load", () => {
    const w = frameEl.contentWindow, d = frameEl.contentDocument;
    if (!d || !d.body) return;
    if (current && current.end) { current.end = false; scroll = d.documentElement.scrollHeight - d.getElementById("foot").offsetHeight - w.innerHeight * .8; }
    w.scrollTo(0, scroll); setTimeout(() => { if (Math.abs(w.scrollY - scroll) > 4) w.scrollTo(0, scroll); w.addEventListener("scroll", () => { scroll = w.scrollY; }, {passive: true}); }, 250);
    if (!trying) prepare(d, path, piece);
  });
  current = {reload: () => frameEl.contentWindow.location.reload(), box};
  core.syncPreview(false, stamp).then(() => { frameEl.src = core.previewAddress(address); });
}
function prepare(d, path, piece) {
  d.head.append(Object.assign(d.createElement("style"), {textContent: `
    [data-e]{cursor:pointer} main [data-e]:hover:not(:has([data-e]:hover)){outline:2px dashed #9a3413;outline-offset:3px}
    .off{opacity:.55;outline:3px dashed #9a3413;outline-offset:-3px} .off::before{content:"Hidden today because of its dates";display:block;grid-column:1/-1;background:#9a3413;color:#fff;padding:.5rem 1rem}`}));
  d.querySelectorAll("section[data-e][hidden]").forEach((s) => { if (s.dataset.from || s.dataset.until) { s.hidden = false; s.classList.add("off"); } });
  d.addEventListener("click", (e) => {
    const t = e.target;
    if (t.closest("[data-set], .menu")) return;   // languages and menu keep working
    e.preventDefault(); e.stopPropagation();
    if (piece) { location.hash = "#piece/" + piece; return; }
    const a = t.closest("a"), to = a && (a.getAttribute("href") || "");
    if (t.closest("#top")) { const p = to && to.split(/[?#]/)[0]; if (p && exists(p)) location.hash = "#page/" + p; return; }
    if (t.closest("#foot")) { location.hash = "#words"; return; }
    const slug = to && /^piece\.html\?p=([\w-]+)/.exec(to);
    if (slug) { location.hash = "#piece/" + slug[1]; return; }
    if (t.closest("#filters, #intro")) { location.hash = "#words"; return; }
    const el = t.closest("main [data-e]");
    if (el) tapped(path, Number(el.dataset.e));
  }, true);
  d.addEventListener("submit", (e) => e.preventDefault(), true);
}

// The text an element belongs to: three elements side by side (one per language), or one element with the languages inside it.
function textOf(el) {
  const box = el.closest("div[lang]") || el.closest("p,h1,h2,h3,h4,figcaption") || (el.closest("a,button,span") && !(el.closest("a,button") || el).querySelector("img") ? el.closest("a,button") || el : null);
  if (!box || box.id) return null;
  if (box.lang) {
    const i = LANGS.indexOf(box.lang); let first = box;
    for (let k = 0; k < i; k++) first = first && first.previousElementSibling;
    const set = [first, first && first.nextElementSibling, first && first.nextElementSibling && first.nextElementSibling.nextElementSibling];
    return set.every((x, k) => x && x.lang === LANGS[k] && x.tagName === box.tagName) ? {box, set, block: box.tagName === "DIV"} : null;
  }
  return {box, set: null, block: false};
}
const inLang = (t, l) => {
  if (t.set) return t.set[LANGS.indexOf(l)].innerHTML;
  const c = t.box.cloneNode(true);
  c.querySelectorAll("[lang]").forEach((x) => { if (x.lang === l) x.replaceWith(...x.childNodes); else x.remove(); });
  return c.innerHTML;
};
const fixed = (section) => !!section.querySelector("#filters,#grid,#piece,#none,#lineup,#gallery,#intro") || /^(filters|grid|piece|none|lineup|gallery|intro|previous)$/.test(section.id);
// What can be done with the list entry and the section around an element.
function around(path, el, done, number) {
  const main = el.closest("main"), out = [], li = el.closest("li");
  let sec = el; while (sec.parentElement !== main) sec = sec.parentElement;
  const all = [...main.querySelectorAll("*")], run = (target, work) => { const n = all.indexOf(target); editPage(path, (m) => work(nth(m, n))); done(); };
  const moves = (target, what) => [
    target.previousElementSibling && button("Move up", () => run(target, (x) => x.previousElementSibling.before(x)), "soft small"),
    target.nextElementSibling && button("Move down", () => run(target, (x) => x.nextElementSibling.after(x)), "soft small")];
  if (li) out.push(h("div", {class: "card"}, h("h3", {}, "This entry"), h("div", {class: "row"},
    button("Make a copy to change", () => { run(li, (x) => { const c = x.cloneNode(true); c.removeAttribute("id"); c.querySelectorAll("[id]").forEach((y) => y.removeAttribute("id")); x.before(c); }); toast("The copy stands just before it. Tap its texts and photo to change them."); }, "soft small"),
    moves(li), li.parentElement.children.length > 1 && button("Remove entry", () => run(li, (x) => x.remove()), "danger small"))));
  if (li && li.matches(".works li")) out.push(h("div", {class: "card"}, h("h3", {}, "Photos"), h("div", {class: "row"},
    pick("Add another photo of this work", true, (files, b) => working(b, async () => { const shots = await folioPhotos(files); addShots(path, shots, (m) => nth(m, all.indexOf(li)), false); done(); }), "soft small"),
    li.parentElement.matches(".bare") && pick("Add photos to this row", true, (files, b) => working(b, async () => { const shots = await folioPhotos(files); addShots(path, shots, (m) => nth(m, all.indexOf(li)), true); done(); }), "soft small"))));
  const date = sec.matches("[data-from],[data-until]") && datesBox([[sec]], "Show this section");
  if (date) out.push(h("div", {class: "card"}, date.box, button("Save dates", () => run(sec, (x) => date.apply([[x]])), "soft small")));
  if (!fixed(sec)) out.push(h("div", {class: "card"}, h("h3", {}, "The whole section"), h("div", {class: "row"}, moves(sec), button("Remove section", async () => { if (await ask("Remove this section?", "Everything in it goes, in all three languages. You can undo this.", "Remove")) run(sec, (x) => x.remove()); }, "danger small"))));
  return out;
}
// Dates between which something is shown. groups: for each dated text, its elements in every language.
function datesBox(groups, title) {
  const rows = groups.map((g) => ({from: g[0].dataset.from, until: g[0].dataset.until, text: title ? "" : g[0].textContent.slice(0, 60) + "…"}))
    .map((r) => ({...r, a: r.from !== undefined && h("input", {type: "date", value: r.from}), b: r.until !== undefined && h("input", {type: "date", value: r.until})}));
  return {box: h("div", {class: "stack wide"}, title && h("h3", {}, title), rows.map((r) => h("div", {class: "stack wide"}, r.text && h("small", {class: "quiet"}, r.text), h("div", {class: "two"}, r.a && field("From", r.a), r.b && field("Until the end of", r.b))))),
    apply: (now) => now.forEach((g, i) => g.forEach((el) => { if (rows[i].a && rows[i].a.value) el.dataset.from = rows[i].a.value; if (rows[i].b && rows[i].b.value) el.dataset.until = rows[i].b.value; }))};
}
const datedIn = (roots) => { const lists = roots.map((r) => [...r.querySelectorAll("[data-from],[data-until]")]); return lists[0].map((x, i) => lists.map((l) => l[i]).filter(Boolean)); };

function tapped(path, n) {
  const {main} = parse(path), el = nth(main, n);
  if (!el) return;
  const img = el.tagName === "IMG" ? el : el.matches("a,figure") && !el.textContent.trim() && el.querySelector("img");
  if (img) return photoSheet(path, [...main.querySelectorAll("*")].indexOf(img));
  const t = el.textContent.trim() ? textOf(el) : null;
  if (t) return textSheet(path, n);
  let close; const acts = around(path, el, () => close());
  if (acts.length) close = sheet("Section", acts);
  else toast("This part fills itself from your pieces.");
}
function textSheet(path, n) {
  const {main} = parse(path), el = nth(main, n), t = textOf(el), all = [...main.querySelectorAll("*")];
  const start = Object.fromEntries(LANGS.map((l) => [l, inLang(t, l)]));
  let single = !t.set && start.en === start.fr && start.en === start.de && !t.box.querySelector("[lang]");
  const one = rich("Text, the same in every language", start.en, t.block, "en");
  const three = {}; LANGS.forEach((l) => { three[l] = rich(NAMES[l], start[l], t.block, l, l !== "en" && (() => three.en.text())); });
  const fields = h("div", {class: "trio"});
  const draw = () => fields.replaceChildren(...(single ? [one.el, button("Write it differently in each language", () => { LANGS.forEach((l) => { three[l].box.innerHTML = one.box.innerHTML; if (one.touched()) three[l].touch(); }); single = false; draw(); }, "soft small")] : LANGS.map((l) => three[l].el)));
  draw();
  const a = t.box.closest("a[href]"), own = a && !a.dataset.subject && !a.dataset.commission, to = own && h("input", {value: a.getAttribute("href")});
  const dated = t.set ? datedIn(t.set) : [], dates = dated.length && datesBox(dated);
  let close;
  const line = t.box.tagName === "P" && t.box.parentElement.tagName !== "DIV" || t.box.matches("li h3");
  const extra = h("div", {class: "row"},
    line && button("Add a line below", () => {
      const last = t.set ? t.set[2] : t.box, k = all.indexOf(last); let at;
      editPage(path, (m) => { nth(m, k).insertAdjacentHTML("afterend", '<p lang="en">New text</p><p lang="fr">Nouveau texte</p><p lang="de">Neuer Text</p>'); at = [...m.querySelectorAll("*")].indexOf(nth(m, k).nextElementSibling); });
      close(); textSheet(path, at);
    }, "soft small"),
    !/^H1$/.test(t.box.tagName) && !t.box.id && button("Remove this text", () => { const ks = (t.set || [t.box]).map((x) => all.indexOf(x)); editPage(path, (m) => ks.map((k) => nth(m, k)).forEach((x) => x.remove())); close(); }, "danger small"));
  close = sheet("Change text", [fields, to && field("This link goes to", to, "A full address, or a page of your site such as work.html"), dates && h("div", {class: "card"}, h("h3", {}, "Sentences shown only on certain dates"), dates.box), extra, ...around(path, el, () => close())], [button("Save", () => {
    const link = to && safeLink(to.value);
    if (to && !link) return toast("The link address is not complete.");
    const v = single ? null : Object.fromEntries(LANGS.map((l) => [l, three[l].touched() ? three[l].get() : start[l]]));
    const neutral = single && (one.touched() ? one.get() : start.en);
    if (single ? !neutral : !v.en) return toast("The text is empty. Use “Remove this text” to take it away.");
    const full = v && filled(v);
    if (v && (!v.fr || !v.de)) toast("A language you left empty shows the English text.");
    const ks = (t.set || [t.box]).map((x) => all.indexOf(x)), ka = own && all.indexOf(a);
    editPage(path, (m) => {
      const now = ks.map((k) => nth(m, k)), link2 = own && nth(m, ka);
      if (own) link2.setAttribute("href", link);
      if (t.set) now.forEach((x, i) => { x.innerHTML = full[LANGS[i]]; });
      else if (single ? one.touched() : LANGS.some((l) => three[l].touched())) now[0].innerHTML = single ? neutral : spans(full);
      if (dates) dates.apply(datedIn(now));
    });
    close();
  })]);
}

const BIG = [1500, 1500];
async function folioPhotos(files) {
  const out = [];
  for (const f of files) { const [big, small] = await photo(f, [BIG, [900, 760]]); const taken = (x) => out.some((o) => o.name === x); let name = freeName("portfolio/", f.name); while (taken(name)) name += "-b"; out.push({name, big, small}); }
  return out;
}
const ratio = (s) => (s.small.w / s.small.h).toFixed(3);
const sumRatios = (li) => li.setAttribute("style", "--r:" + [...li.querySelectorAll(".views a")].reduce((n, a) => n + parseFloat(a.style.getPropertyValue("--r") || 1), 0).toFixed(3));
const shotHtml = (s, alt) => `<a href="photos/portfolio/${s.name}.webp" style="--r:${ratio(s)}"><img src="photos/portfolio/small/${s.name}.webp" width="${s.small.w}" height="${s.small.h}" alt="${esc(alt)}" loading="lazy"></a>`;
function storeShots(c, shots) { shots.forEach((s) => { c.store(`photos/portfolio/${s.name}.webp`, s.big.bytes); c.store(`photos/portfolio/small/${s.name}.webp`, s.small.bytes); }); }
function addShots(path, shots, find, asEntries) {
  const p = parse(path), li = find(p.main), name = (li.querySelector("h3") || {textContent: "Photograph by Gabriel Cordero"}).textContent;
  if (asEntries) li.insertAdjacentHTML("afterend", shots.map((s) => `\n<li style="--r:${ratio(s)}"><div class="views">${shotHtml(s, "Photograph by Gabriel Cordero")}</div></li>`).join(""));
  else { li.querySelector(".views").insertAdjacentHTML("beforeend", shots.map((s) => shotHtml(s, name)).join("")); sumRatios(li); }
  change((c) => { storeShots(c, shots); c.write(path, p.text()); });
}
function photoSheet(path, n) {
  const {main} = parse(path), img = nth(main, n), folio = img.closest(".works .views a");
  const alt = h("input", {value: img.getAttribute("alt") || ""}), now = h("img", {class: "now", src: picture(img.getAttribute("src")), alt: ""});
  let fresh = null, close;
  const choose = pick("Choose another photo", false, ([f], b) => working(b, async () => {
    fresh = folio ? {shot: (await folioPhotos([f]))[0]} : {name: freeName("", f.name), big: (await photo(f, [BIG]))[0]};
    now.src = URL.createObjectURL(new Blob([(fresh.shot ? fresh.shot.small : fresh.big).bytes], {type: "image/webp"}));
  }));
  close = sheet("Change photo", [now, choose, field("Description, in English", alt, "Read aloud to blind visitors, and used by Google."),
    folio && folio.parentElement.children.length > 1 && button("Remove this photo", () => { editPage(path, (m) => { const a = nth(m, n).closest("a"), li = a.closest("li"); a.remove(); sumRatios(li); }); close(); }, "danger small"),
    ...around(path, img, () => close())], [button("Save", () => {
    const p = parse(path), i = nth(p.main, n), a = i.closest("a");
    i.setAttribute("alt", alt.value.trim());
    change((c) => {
      if (fresh && folio) {
        const s = fresh.shot;
        storeShots(c, [s]);
        a.setAttribute("href", `photos/portfolio/${s.name}.webp`); a.setAttribute("style", "--r:" + ratio(s));
        i.setAttribute("src", `photos/portfolio/small/${s.name}.webp`); i.setAttribute("width", s.small.w); i.setAttribute("height", s.small.h);
        sumRatios(i.closest("li"));
      } else if (fresh) {
        const to = `photos/${fresh.name}.webp`, old = i.getAttribute("src");
        c.store(to, fresh.big.bytes);
        if (a && a.getAttribute("href") === old) a.setAttribute("href", to);
        i.setAttribute("src", to);
        if (i.hasAttribute("width")) { i.setAttribute("width", fresh.big.w); i.setAttribute("height", fresh.big.h); }
      }
      c.write(path, p.text());
    });
    close();
  })]);
}
function addSection(path) {
  let close;
  const add = (html, more) => { const p = parse(path); p.main.insertAdjacentHTML("beforeend", html + "\n"); change((c) => { if (more) more(c); c.write(path, p.text()); }); close(); goEnd = true; toast("Added at the bottom of the page. Tap it to change it or move it up."); };
  const t = (en, fr, de) => spans({en, fr, de});
  const text = '<div lang="en"><p>New text</p></div><div lang="fr"><p>Nouveau texte</p></div><div lang="de"><p>Neuer Text</p></div>', head = `<h2>${t("New heading", "Nouveau titre", "Neuer Titel")}</h2>`;
  const one = (label, build) => pick(label, false, ([f], b) => working(b, async () => { const name = freeName("", f.name), [big] = await photo(f, [BIG]); add(build(`<img src="photos/${name}.webp" width="${big.w}" height="${big.h}" alt="Photograph by Gabriel Cordero" loading="lazy">`), (c) => c.store(`photos/${name}.webp`, big.bytes)); }));
  close = sheet("Add to this page", [
    button("Heading and text", () => add(`<section class="added">${head}${text}</section>`), "soft"),
    one("One photo", (img) => `<section class="added"><figure>${img}</figure></section>`),
    one("Text beside a photo", (img) => `<section class="split"><div>${head}${text}</div>${img}</section>`),
    pick("A row of photos", true, (files, b) => working(b, async () => { const shots = await folioPhotos(files); add(`<section class="folio"><ul class="works bare">${shots.map((s) => `\n<li style="--r:${ratio(s)}"><div class="views">${shotHtml(s, "Photograph by Gabriel Cordero")}</div></li>`).join("")}\n</ul></section>`, (c) => storeShots(c, shots)); })),
    button("Button with a link", () => add(`<section class="added"><a class="button" href="contact.html">${t("Contact me", "Contactez-moi", "Kontakt aufnehmen")}</a></section>`), "soft")]);
}
let goEnd = false;

/* ---------- Pieces ---------- */
const thumbOf = (w) => w.photos.length ? picture(`photos/small/${w.photos[0]}.webp`) : "../photos/logo.webp";
function piecesView() {
  const works = getData("works.js", "WORKS");
  const row = (w) => h("li", {}, h("a", {class: "go", href: "#piece/" + w.slug}, h("img", {src: thumbOf(w), alt: "", loading: "lazy"}), h("span", {}, h("b", {}, w.name), h("span", {class: "quiet"}, w.details[0] || "")), h("span", {class: "tag"}, w.sold ? "Sold" : "CHF " + w.price)));
  const sale = works.filter((w) => !w.sold), sold = works.filter((w) => w.sold);
  app.replaceChildren(...frame("Pieces",
    h("div", {class: "row"}, button("Add a piece", () => { location.hash = "#piece/"; }), button("Pots on the first screen", lineupSheet, "soft")),
    h("section", {class: "stack"}, h("h2", {}, `For sale (${sale.length})`), h("ul", {class: "list wide"}, sale.map(row))),
    h("section", {class: "stack"}, h("h2", {}, `Sold (${sold.length})`), h("ul", {class: "list wide"}, sold.map(row)))));
}
function lineupSheet() {
  const line = getData("works.js", "LINEUP"), works = getData("works.js", "WORKS");
  const selects = line.map((x) => { const own = typeof x === "object"; return h("select", {}, own && h("option", {value: "", selected: true}, x.name + " (portfolio)"), works.map((w) => h("option", {value: w.slug, selected: !own && w.slug === x}, w.name + (w.sold ? " (sold)" : "")))); });
  const close = sheet("Pots on the first screen", [h("p", {}, "From left to right; the third stands in the middle. Pots on a light background look best here."), ...selects.map((s, i) => field("Pot " + (i + 1), s))], [button("Save", () => {
    change((c) => c.write("works.js", setData(read("works.js"), "LINEUP", selects.map((s, i) => s.value || line[i])))); close();
  })]);
}
function pieceView(slug) {
  const works = getData("works.js", "WORKS"), old = works.find((w) => w.slug === slug), T = getData("translations.js", "TRANSLATIONS"), cats = getData("translations.js", "CATEGORIES");
  if (slug && !old) { location.hash = "#pieces"; return; }
  const w = old ? structuredClone(old) : {slug: "", tall: 18, estimated: true, glaze: "#d3d2cc", name: "", price: 0, was: null, sold: false, categories: [], details: ["", "Firing: Cone 10 Gas Reduction", "Dimensions: cm x cm", String(new Date().getFullYear())], photos: []};
  const added = new Map();   // new photographs and cut-outs of this form, stored on Save
  const name = h("input", {value: w.name}), price = h("input", {type: "number", min: 0, step: "0.05", inputmode: "decimal", value: w.price}), was = h("input", {type: "number", min: 0, step: "0.05", inputmode: "decimal", value: w.was ?? ""});
  const sold = h("input", {type: "checkbox", checked: w.sold}), tall = h("input", {type: "number", min: 1, step: "0.1", inputmode: "decimal", value: w.tall}), glaze = h("input", {type: "color", value: w.glaze || "#d3d2cc"});
  const boxes = Object.entries(cats).map(([k, v]) => [k, h("input", {type: "checkbox", checked: w.categories.includes(k)}), v.en[0]]);
  const automatic = (s) => /^(Dimensions:|\d{4}$)/.test(s.trim()) || !s.trim();
  const lines = h("div", {class: "stack wide"}), rows = [];
  const addLine = (text) => {
    const tr = T[text.toLowerCase()] || ["", ""], en = h("input", {value: text}), fr = h("input", {value: tr[0], lang: "fr"}), de = h("input", {value: tr[1], lang: "de"});
    const other = h("div", {class: "two"}, field("French", fr), field("German", de));
    const see = () => { other.hidden = automatic(en.value); };
    en.addEventListener("input", see);
    en.addEventListener("change", () => { const known = T[en.value.trim().toLowerCase()]; if (known) [fr.value, de.value] = known; });
    const row = {en, fr, de, card: h("div", {class: "card"}, field("English", en), other, h("div", {class: "row"}, h("a", {href: "#", onclick: (e) => { e.preventDefault(); window.open("https://www.deepl.com/translator#en/fr/" + encodeURIComponent(en.value), "_blank", "noopener"); }}, "Translate with DeepL"), button("Remove line", () => { rows.splice(rows.indexOf(row), 1); row.card.remove(); }, "danger small")))};
    rows.push(row); lines.append(row.card); see();
  };
  w.details.forEach(addLine);
  const shots = h("div", {class: "shots"}), src = (p) => added.has(p) ? URL.createObjectURL(new Blob([added.get(p)], {type: "image/webp"})) : picture(p);
  const cutNote = h("p", {class: "quiet"});
  const drawShots = () => {
    shots.replaceChildren(...w.photos.map((p, i) => h("figure", {}, h("img", {src: src(`photos/small/${p}.webp`), alt: `Photo ${i + 1}`}), h("div", {class: "row"},
      i ? button("Put first", () => { w.photos.splice(i, 1); w.photos.unshift(p); drawShots(); }, "soft small") : h("span", {class: "quiet"}, "Main photo"),
      button("Remove", () => { w.photos.splice(i, 1); drawShots(); }, "danger small")))));
    const first = w.photos[0], cut = first && `photos/cutouts/${first}.webp`;
    cutNote.textContent = !first ? "Add a photo first." : added.has(cut) || exists(cut) ? "The main photo has a cut-out, which stands on the shelf." : "The main photo has no cut-out yet. Until then the whole photograph stands on the shelf.";
  };
  drawShots();
  const nameFor = (i) => { const s = (w.slug || slugOf(name.value) || "piece") + "-"; while (exists(`photos/${s}${i}.webp`) || added.has(`photos/${s}${i}.webp`)) i++; return s + i; };
  const photos = pick("Add photos", true, (files, b) => working(b, async () => {
    for (const f of files) {
      const out = await photo(f, [BIG, [900, 900]]), p = nameFor(w.photos.length + 1);
      added.set(`photos/${p}.webp`, out[0].bytes); added.set(`photos/small/${p}.webp`, out[1].bytes);
      if (!w.photos.length && !old) glaze.value = out.colour;
      w.photos.push(p); drawShots();
    }
  }));
  const cut = pick("Add a cut-out of the main photo", false, ([f], b) => working(b, async () => {
    if (!w.photos.length) throw new Error("Add a photo first.");
    const [small, large] = await cutout(f, [[700, 700], [1000, 1000]]);
    added.set(`photos/cutouts/${w.photos[0]}.webp`, small.bytes); added.set(`photos/cutouts/large/${w.photos[0]}.webp`, large.bytes); drawShots();
  }));
  const save = () => {
    const n = name.value.trim(), p = Number(price.value);
    if (!n) return toast("Give the piece a name.");
    if (!w.photos.length) return toast("Add at least one photo.");
    if (!(p > 0) && !sold.checked) return toast("Give the piece a price.");
    const details = rows.map((r) => r.en.value.trim()).filter(Boolean);
    if (details.some((d) => /^Dimensions:/.test(d) && !/\d/.test(d))) return toast("Fill in the dimensions, or remove that line.");
    const now = {...w, name: n, price: p, was: was.value ? Number(was.value) : null, sold: sold.checked, categories: [...w.categories.filter((k) => boxes.some((b) => b[0] === k && b[1].checked)), ...boxes.filter((b) => b[1].checked && !w.categories.includes(b[0])).map((b) => b[0])], details, tall: Number(tall.value) || 18, glaze: glaze.value};
    if (!old) { let s = slugOf(n) || "piece", k = 2; while (works.some((x) => x.slug === s)) s = `${slugOf(n)}-${k++}`; now.slug = s; }
    if (Number(tall.value) !== w.tall) delete now.estimated;
    let missing = false;
    change((c) => {
      for (const [path, bytes] of added) if (w.photos.some((x) => path.endsWith(`/${x}.webp`))) c.store(path, bytes);
      c.write("works.js", setData(read("works.js"), "WORKS", old ? works.map((x) => x === old ? now : x) : [now, ...works]));
      for (const r of rows) {
        const en = r.en.value.trim(), fr = r.fr.value.trim(), de = r.de.value.trim(), had = T[en.toLowerCase()];
        if (automatic(en)) continue;
        if (!fr || !de) { missing = true; if (!fr && !de) continue; }
        if (!had || had[0] !== (fr || en) || had[1] !== (de || en)) c.write("translations.js", core.setTranslation(read("translations.js"), en, fr || en, de || en));
      }
      if (!old) c.write("sitemap.xml", core.addToSitemap(read("sitemap.xml"), "piece.html?p=" + now.slug));
    });
    toast(missing ? "Saved. A line without French or German shows the English text." : "Saved. Press Publish when you are ready.");
    location.hash = "#page/piece.html?p=" + now.slug;
  };
  const remove = async () => {
    if (!await ask("Delete this piece?", `“${w.name}” disappears from the site. If it was sold, you can mark it as sold instead, and it stays under Previous works.`, "Delete")) return;
    change((c) => {
      const rest = works.filter((x) => x !== old), line = getData("works.js", "LINEUP"), spare = rest.filter((x) => !x.sold && !line.includes(x.slug) && exists(`photos/cutouts/large/${x.photos[0]}.webp`))[0];
      let src = setData(read("works.js"), "WORKS", rest);
      if (line.includes(slug)) src = setData(src, "LINEUP", spare ? line.map((x) => x === slug ? spare.slug : x) : line.filter((x) => x !== slug));
      c.write("works.js", src);
      c.write("sitemap.xml", core.dropFromSitemap(read("sitemap.xml"), "piece.html?p=" + slug));
    });
    location.hash = "#pieces";
  };
  const shift = (by) => { const same = works.filter((x) => x.sold === old.sold), to = same[same.indexOf(old) + by]; if (!to) return toast("It is already at the end."); const list = works.filter((x) => x !== old); list.splice(list.indexOf(to) + (by > 0 ? 1 : 0), 0, old); change((c) => c.write("works.js", setData(read("works.js"), "WORKS", list))); toast(by < 0 ? "Moved earlier." : "Moved later."); pieceView(slug); };
  app.replaceChildren(h("div", {class: "bar"}, h("a", {class: "b soft small", href: "#pieces"}, "Pieces"), h("strong", {}, old ? w.name : "New piece"), old && h("a", {href: "#page/piece.html?p=" + slug}, "See it"), button("Save piece", save, "small")),
    h("main", {class: "view"},
      h("section", {class: "stack"}, field("Name", name, "Names stay in English in every language."), h("div", {class: "two"}, field("Price in CHF", price), field("Earlier, higher price", was, "Shown crossed out. Leave empty for none.")), h("label", {class: "check"}, sold, "Sold")),
      h("section", {class: "stack"}, h("h2", {}, "Photos"), shots, photos, cutNote, cut, h("small", {class: "quiet"}, "On an iPhone: hold your finger on the pot in the Photos app, choose Share, then Save Image, and pick that picture here.")),
      h("section", {class: "stack"}, h("h2", {}, "Details"), lines, button("Add a line", () => addLine(""), "soft")),
      h("section", {class: "stack"}, h("h2", {}, "Categories"), h("div", {class: "checks wide"}, boxes.map(([, i, t]) => h("label", {class: "check"}, i, t)))),
      h("section", {class: "stack"}, h("h2", {}, "On the shelf"), h("div", {class: "two"}, field("Height in cm", tall, "Keeps all pots at one scale."), field("Background of its page", glaze))),
      h("section", {class: "row"}, button("Save piece", save), old && button("Earlier in the list", () => shift(-1), "soft"), old && button("Later in the list", () => shift(1), "soft"), old && button("Delete piece", remove, "danger"))));
  scrollTo(0, 0);
}

/* ---------- Menu, buttons and footer ---------- */
const GROUPS = {
  "Footer and newsletter": {place: "Line above your email", news: "Newsletter heading", newsText: "Newsletter text", yourEmail: "Email field", join: "Sign-up button", joinHow: "Note under the button"},
  "Pages of pieces": {buy: "How to buy, heading", buying: "How to buy, text", ask: "Button for a piece on sale", similar: "Button for a sold piece", sold: "Word for sold", more: "Heading above other pieces", back: "Link back to all work", missing: "When a piece no longer exists", all: "Show all categories", none: "When a category has nothing for sale"},
  "Emails that visitors start": {subject: "Subject about a piece", body: "Text about a piece", commissionSubject: "Subject of a commission", commissionBody: "Text of a commission"},
  "Small buttons": {open: "Open the menu", close: "Close the menu", copy: "Copy the address", copied: "After copying", pause: "Pause", play: "Play", shake: "Move the pots", noshake: "When the phone does not share its movement"},
};
function wordsView() {
  const ui = getData("words.js", "UI"), menu = getData("words.js", "MENU"), cats = getData("translations.js", "CATEGORIES"), email = getData("words.js", "EMAIL");
  const list = h("div", {class: "stack wide"}), items = menu.map((m) => ({href: m.href, w: words("", m)}));
  const drawMenu = () => list.replaceChildren(...items.map((it, i) => h("div", {class: "card wide"}, h("h3", {}, exists(it.href) ? pageName(it.href) : it.href), it.w.box, h("div", {class: "row"},
    i > 0 && button("Move up", () => { [items[i - 1], items[i]] = [items[i], items[i - 1]]; drawMenu(); }, "soft small"), i < items.length - 1 && button("Move down", () => { [items[i + 1], items[i]] = [items[i], items[i + 1]]; drawMenu(); }, "soft small"),
    items.length > 1 && button("Take out of the menu", () => { items.splice(i, 1); drawMenu(); }, "danger small")))),
    ...[pages().filter((p) => !items.some((it) => it.href === p))].filter((l) => l.length).map((l) => { const s = h("select", {"aria-label": "Page to add"}, l.map((p) => h("option", {value: p}, pageName(p)))); return h("div", {class: "row"}, s, button("Add to the menu", () => { const p = s.value; items.push({href: p, w: words("", Object.fromEntries(LANGS.map((x) => [x, titleIn(read(p), x) || "Home"])))}); drawMenu(); }, "soft small")); }));
  drawMenu();
  const mail = h("input", {type: "email", value: email}), fields = {};
  const group = (title, body) => h("details", {class: "card"}, h("summary", {}, h("b", {}, title)), h("div", {class: "stack wide"}, body));
  const groups = Object.entries(GROUPS).map(([title, keys]) => group(title, Object.entries(keys).filter(([k]) => k in ui.en).map(([k, label]) => (fields[k] = words(label, Object.fromEntries(LANGS.map((l) => [l, ui[l][k]])), ui.en[k].length > 50 || ui.en[k].includes("\n"))).box)));
  const catFields = Object.entries(cats).map(([k, v]) => [k, words("Name", Object.fromEntries(LANGS.map((l) => [l, v[l][0]]))), words("Introduction", Object.fromEntries(LANGS.map((l) => [l, v[l][1] || ""])), true), v.en[0]]);
  const save = () => {
    if (!/^[^\s@"<>]+@[^\s@"<>]+\.[a-z]+$/i.test(mail.value.trim())) return toast("This email address is not complete.");
    const to = mail.value.trim(), nextMenu = items.map((it) => ({href: it.href, ...filled(it.w.get())}));
    if (nextMenu.some((m) => !m.en)) return toast("Every menu entry needs an English name.");
    for (const [k, f] of Object.entries(fields)) { const g = f.get(); for (const l of LANGS) { const was = ui[l][k]; if (f.inputs[l].value !== was && g[l] !== was.trim()) ui[l][k] = safeWords(g[l] || g.en || was) + (/\n$/.test(was) ? "\n" : / $/.test(was) ? " " : ""); } }
    const nextCats = structuredClone(cats);
    for (const [k, a, b] of catFields) { const x = a.get(), y = b.get(); for (const l of LANGS) { const intro = safeWords(y[l] || y.en); nextCats[k][l] = [safeWords(x[l] || x.en || cats[k][l][0]), ...(intro ? [intro] : [])]; } }
    change((c) => {
      let src = read("words.js");
      if (to !== email) { src = setData(src, "EMAIL", to); for (const p of core.textFiles().filter((f) => f.endsWith(".html") && read(f).includes(email))) c.write(p, read(p).split(email).join(to)); }
      if (JSON.stringify(nextMenu) !== JSON.stringify(menu)) src = setData(src, "MENU", nextMenu);
      if (JSON.stringify(ui) !== JSON.stringify(getData("words.js", "UI"))) src = setData(src, "UI", ui);
      c.write("words.js", src);
      if (JSON.stringify(nextCats) !== JSON.stringify(cats)) c.write("translations.js", setData(read("translations.js"), "CATEGORIES", nextCats));
    });
    toast(core.draft.size ? "Saved. Press Publish when you are ready." : "Nothing was changed.");
  };
  app.replaceChildren(...frame("Menu, buttons and footer",
    h("section", {class: "stack"}, field("Your email address on the site", mail)),
    h("section", {class: "stack"}, h("h2", {}, "Menu"), list),
    h("section", {class: "stack"}, h("h2", {}, "Words"), groups, group("Categories of pieces", catFields.map(([, a, b, n]) => h("div", {class: "stack wide"}, h("h3", {}, n), a.box, b.box)))),
    h("div", {class: "row"}, button("Save", save))));
  scrollTo(0, 0);
}

/* ---------- The bar at the bottom, and publishing ---------- */
const nameOfFile = (p) => p.startsWith("photos/") ? "photos" : ({"works.js": "pieces", "translations.js": "translations", "words.js": "menu and words", "sitemap.xml": "list for Google"}[p] || (p.endsWith(".html") ? (exists(p) ? pageName(p) + " page" : p.replace(".html", "") + " page (deleted)") : p));
const summary = () => [...new Set([...core.draft.keys()].map(nameOfFile))].filter((n, i, all) => n !== "list for Google" || all.length === 1);
const saveBar = h("div", {class: "save", hidden: true});
document.body.append(saveBar);
function drawBar() {
  const n = core.draft.size;
  saveBar.hidden = !open || (!n && !core.canUndo());
  saveBar.replaceChildren(h("span", {}, n ? "Not published" : "Nothing new"), ...[core.canUndo() && button("Undo", () => { core.undo(); if (/^#(piece\/|words)/.test(location.hash)) show(); }, "soft small"), n && button("Discard", async () => { if (await ask("Discard all changes?", "Everything you have not published goes back to how the website is now.", "Discard")) core.discard(); }, "soft small"), n && button("Publish", publishSheet, "small")].filter(Boolean));
  if (current) current.box.classList.toggle("pending", !saveBar.hidden);
}
function publishSheet() {
  const go = button("Publish now", () => busy(go, async (say) => {
    say("Checking");
    const other = await core.clashes();
    if (other.length) { close(); return clashSheet(other); }
    await core.publish(summary().join(", "), say);
    close(); toast("Published. The website shows it in a minute or two."); show();
  }));
  const close = sheet("Publish these changes?", [h("p", {}, "Visitors will see changes to:"), h("ul", {}, summary().map((s) => h("li", {}, s[0].toUpperCase() + s.slice(1))))], [go]);
}
function clashSheet(paths) {
  const close = sheet("Changed somewhere else too", [h("p", {}, `Since you began, someone also changed: ${[...new Set(paths.map(nameOfFile))].join(", ")}. Both versions cannot be joined by themselves.`)], [
    button("Keep theirs, drop mine", () => { core.dropMine(paths); close(); show(); }, "soft"), button("Use mine instead", () => { core.keepMine(paths); close(); publishSheet(); })]);
}
core.onChange((problem) => {
  if (problem === "unsaved") return toast("This device cannot keep your draft. Publish before you close this page.");
  if (!open) return;
  drawBar();
  const seen = current;
  core.syncPreview(false, stamp).then(() => { if (!seen || current !== seen) return; if (goEnd) { goEnd = false; current.end = true; } current.reload(); });
  const view = location.hash.slice(1).split("/")[0];
  if (view === "" || view === "pieces") show();
});

/* ---------- Which view ---------- */
let wasPieces = false;
function show() {
  if (!open) return;
  document.querySelectorAll("dialog[open]").forEach((d) => d.close());
  current = null;
  const [view, ...rest] = location.hash.slice(1).split("/"), arg = decodeURIComponent(rest.join("/"));
  if (view === "page") pageView(arg); else if (view === "pieces") piecesView(); else if (view === "piece") pieceView(arg); else if (view === "words") wordsView(); else homeView();
  if (view !== "pieces" || !wasPieces) scrollTo(0, 0);
  wasPieces = view === "pieces";
  drawBar();
}
addEventListener("hashchange", show);
if (top !== self) app.textContent = "Open this page on its own.";
else if (navigator.locks) navigator.locks.request("website-editor", {ifAvailable: true}, (got) => { if (!got) { app.replaceChildren(h("main", {class: "gate stack"}, h("h1", {}, "The editor is open in another tab"), h("p", {}, "Use that tab, or close it and reload this page."))); return; } locked(); return new Promise(() => {}); });
else locked();
