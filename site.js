const EMAIL = "Gcorderoceramics@gmail.com";
const UI = {
  en: {skip: "Skip to content", work: "Work", commissions: "Commissions", about: "About", cv: "Exhibitions and CV", contact: "Contact", language: "Language", menu: "Main menu",
       all: "All", sold: "Sold", ask: "Ask about this piece", similar: "Commission a piece", back: "Back to all work", missing: "This piece is no longer on the site.", photo: "photograph",
       dims: "Dimensions", subject: "About: ", body: "Hello Gabriel,\n\nI am interested in this piece:\n", copy: "Copy the address", copied: "Address copied", pause: "Pause", play: "Play", commissionSubject: "Commission"},
  fr: {skip: "Aller au contenu", work: "Pièces", commissions: "Commandes", about: "À propos", cv: "Expositions et CV", contact: "Contact", language: "Langue", menu: "Menu principal",
       all: "Toutes", sold: "Vendu", ask: "Se renseigner sur cette pièce", similar: "Commander une pièce", back: "Retour aux pièces", missing: "Cette pièce n’est plus sur le site.", photo: "photographie",
       dims: "Dimensions", subject: "À propos de : ", body: "Bonjour Gabriel,\n\nCette pièce m’intéresse :\n", copy: "Copier l’adresse", copied: "Adresse copiée", pause: "Pause", play: "Lecture", commissionSubject: "Commande"},
  de: {skip: "Zum Inhalt", work: "Arbeiten", commissions: "Aufträge", about: "Zur Person", cv: "Ausstellungen und CV", contact: "Kontakt", language: "Sprache", menu: "Hauptmenü",
       all: "Alle", sold: "Verkauft", ask: "Zu diesem Stück anfragen", similar: "Ein Stück in Auftrag geben", back: "Zurück zu allen Arbeiten", missing: "Dieses Stück ist nicht mehr auf der Website.", photo: "Fotografie",
       dims: "Masse", subject: "Anfrage: ", body: "Guten Tag Gabriel\n\nIch interessiere mich für dieses Stück:\n", copy: "Adresse kopieren", copied: "Adresse kopiert", pause: "Pause", play: "Abspielen", commissionSubject: "Auftrag"},
};
const root = document.documentElement;
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const lang = () => root.dataset.lang;
const t = (key) => UI[lang()][key];
const mail = (subject, body = "") => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}${body && "&body=" + encodeURIComponent(body)}`;

// Translates one text from works.js.
function tr(text) {
  if (lang() === "en") return text;
  const found = TRANSLATIONS[text.toLowerCase()];
  if (found) return found[lang() === "fr" ? 0 : 1];
  if (text.startsWith("Dimensions:")) {
    const colon = lang() === "fr" ? " :" : ":";
    return (t("dims") + colon + text.slice(11)).replace(/(\d)\.(\d)/g, "$1,$2");
  }
  return text;
}
const money = (n) => "CHF " + n.toLocaleString("de-CH", {minimumFractionDigits: n % 1 ? 2 : 0});
const priceOf = (w) => (w.sold ? t("sold") : (w.was ? `<s>${money(w.was)}</s>` : "") + money(w.price));

function drawFrame() {
  const here = location.pathname.split("/").pop() || "index.html";
  const links = [["work.html", "work"], ["commissions.html", "commissions"], ["about.html", "about"], ["cv.html", "cv"], ["contact.html", "contact"]];
  $("#top").innerHTML = `<a class="skip" href="#main">${t("skip")}</a>
    <a class="brand" href="index.html"><img src="photos/logo.webp" alt="" width="52" height="52">Gabriel Cordero</a>
    <nav aria-label="${t("menu")}">${links.map(([href, k]) => `<a href="${href}"${here === href ? ' aria-current="page"' : ""}>${t(k)}</a>`).join("")}</nav>
    <div class="langs" role="group" aria-label="${t("language")}">${[["en", "English"], ["fr", "Français"], ["de", "Deutsch"]].map(([l, n]) => `<button type="button" data-set="${l}" aria-label="${n}" aria-pressed="${l === lang()}">${l.toUpperCase()}</button>`).join("")}</div>`;
  $("#foot").innerHTML = `<span>Gabriel Cordero Ceramics</span><a href="mailto:${EMAIL}">${EMAIL}</a>`;
}

function drawWork() {
  const chosen = new URLSearchParams(location.search).get("c");
  const c = CATEGORIES[chosen] ? chosen : null;
  const used = Object.keys(CATEGORIES).filter((k) => WORKS.some((w) => w.categories.includes(k)));
  $("#filters").innerHTML = [[null, t("all")], ...used.map((k) => [k, CATEGORIES[k][lang()][0]])]
    .map(([k, n]) => `<a href="work.html${k ? "?c=" + k : ""}"${k === c ? ' aria-current="page"' : ""}>${n}</a>`).join("");
  $("#intro").innerHTML = c ? `<p>${CATEGORIES[c][lang()][1] || DEFAULT_INTRO[lang()]}</p>` : "";
  const list = WORKS.filter((w) => !c || w.categories.includes(c)).sort((a, b) => a.sold - b.sold);
  $("#grid").innerHTML = list.map((w, i) => `<li><a href="piece.html?p=${w.slug}"><span class="shot">${w.photos.slice(0, 2).map((p, n) => `<img src="photos/small/${p}.webp" alt=""${i > 7 || n ? ' loading="lazy"' : ""}>`).join("")}</span><h2>${esc(tr(w.name))}</h2><span class="price">${priceOf(w)}</span></a></li>`).join("");
}

function drawPiece() {
  const w = WORKS.find((x) => x.slug === new URLSearchParams(location.search).get("p"));
  $("#back").textContent = t("back");
  if (!w) { $("#piece").innerHTML = `<h1>${t("missing")}</h1>`; return; }
  const name = tr(w.name);
  document.title = `${name} | Gabriel Cordero Ceramics`;
  const link = location.href.split("?")[0] + "?p=" + w.slug;
  $("#piece").innerHTML = `<div class="photos">${w.photos.map((p, i) => `<a href="photos/${p}.webp"><img src="photos/${p}.webp" alt="${esc(name)}, ${t("photo")} ${i + 1}"${i ? ' loading="lazy"' : ""}></a>`).join("")}</div>
    <div class="facts"><h1>${esc(name)}</h1><p class="price">${priceOf(w)}</p><ul>${w.details.map((d) => `<li>${esc(tr(d))}</li>`).join("")}</ul>
    ${w.sold ? `<a class="button" href="commissions.html">${t("similar")}</a>` : `<a class="button" href="${esc(mail(t("subject") + name, t("body") + name + "\n" + link + "\n"))}">${t("ask")}</a>`}</div>`;
}

function drawGallery() {
  $("#gallery").innerHTML = GALLERY.map((p) => {
    const w = WORKS.find((x) => x.photos.includes(p));
    const name = w ? tr(w.name) : "Gabriel Cordero Ceramics, " + t("photo");
    return `<a href="${w ? "piece.html?p=" + w.slug : "photos/" + p + ".webp"}"><span><img src="photos/small/${p}.webp" alt="${esc(name)}"></span></a>`;
  }).join("");
  arrangeGallery();
}

// The gallery is laid out in columns here, so that photographs can trade places while the visitor scrolls.
let columns = [];
function arrangeGallery() {
  const box = $("#gallery"), tiles = [...box.children];
  box.classList.remove("ready");
  const n = Math.max(2, Math.min(4, Math.floor(box.clientWidth / 250)));
  const heights = Array(n).fill(0);
  columns = Array.from({length: n}, () => []);
  tiles.forEach((tile) => {
    const c = heights.indexOf(Math.min(...heights));
    columns[c].push(tile);
    heights[c] += shape(tile);
  });
  placeGallery();
  tiles.forEach((tile) => { const img = tile.querySelector("img"); if (!img.complete) img.onload = placeGallery; });
  requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add("ready")));
}
const shape = (tile) => { const i = tile.querySelector("img"); return i.naturalWidth ? i.naturalHeight / i.naturalWidth : 4 / 3; };
function placeGallery() {
  const box = $("#gallery"), gap = 12, w = (box.clientWidth - gap * (columns.length - 1)) / columns.length;
  let tallest = 0;
  columns.forEach((column, c) => {
    let y = 0;
    column.forEach((tile) => {
      tile.style.width = w + "px";
      tile.style.transform = `translate(${c * (w + gap)}px, ${y}px)`;
      tile.style.setProperty("--from", c === 0 ? "0%" : c === columns.length - 1 ? "100%" : "50%");
      tile.dataset.y = y;
      y += w * shape(tile) + gap;
    });
    tallest = Math.max(tallest, y);
  });
  box.style.height = tallest + "px";
}
// Swaps a few of the photographs that are on screen with ones in other columns.
function shuffleGallery() {
  const top = $("#gallery").getBoundingClientRect().top;
  const seen = columns.flatMap((column, c) => column.map((tile, i) => ({c, i, y: top + +tile.dataset.y})))
    .filter((s) => s.y > -200 && s.y < innerHeight - 60).sort(() => Math.random() - 0.5);
  for (let swaps = 0; swaps < 2 && seen.length > 1; swaps++) {
    const a = seen.pop(), k = seen.findIndex((s) => s.c !== a.c);
    if (k < 0) break;
    const b = seen.splice(k, 1)[0];
    [columns[a.c][a.i], columns[b.c][b.i]] = [columns[b.c][b.i], columns[a.c][a.i]];
  }
  placeGallery();
}
function startGallery() {
  if (!$("#gallery")) return;
  let width = innerWidth, last = scrollY, time = 0;
  addEventListener("resize", () => { if (innerWidth !== width) { width = innerWidth; arrangeGallery(); } });
  if (calm.matches) return;
  addEventListener("scroll", () => {
    const b = $("#gallery").getBoundingClientRect();
    if (b.top > innerHeight * 0.6 || b.bottom < innerHeight * 0.3) { last = scrollY; return; }
    if (Math.abs(scrollY - last) < 220 || performance.now() - time < 700) return;
    last = scrollY; time = performance.now();
    shuffleGallery();
  }, {passive: true});
}

const englishTitle = document.title;
function draw() {
  root.lang = lang();
  document.title = document.body.dataset["title" + {en: "En", fr: "Fr", de: "De"}[lang()]] || englishTitle;
  drawFrame();
  if ($("#grid")) drawWork();
  if ($("#piece")) drawPiece();
  if ($("#gallery")) drawGallery();
  document.querySelectorAll("[data-commission]").forEach((a) => { a.href = mail(`${t("commissionSubject")}: ${a.dataset.commission.split("|")[["en", "fr", "de"].indexOf(lang())]}`); });
  if ($("#copy")) $("#copy").textContent = t("copy");
  if ($("#hold")) $("#hold").textContent = t($("#stage").classList.contains("held") ? "play" : "pause");
  watch();
}

// Movement: parts of the page fade in as they arrive on screen and out as they leave.
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const FADES = ".kiln > div, .section > h2, .gallery span, .page-head > *, .grid li, .split > *, .pair img, .cv h2, .cv li, .offers > section, .photos a:not(:first-child), .facts";
const watcher = new IntersectionObserver((entries) => {
  let n = 0;
  entries.sort((a, b) => a.boundingClientRect.left - b.boundingClientRect.left).forEach((e) => {
    const c = e.target.classList;
    if (e.isIntersecting) e.target.style.setProperty("--wait", Math.min(n++, 6) * 0.08 + "s");
    else { e.target.style.setProperty("--wait", "0s"); c.toggle("above", e.boundingClientRect.top < 0); }
    c.toggle("in", e.isIntersecting);
  });
}, {rootMargin: "-5% 0px -5% 0px"});
function watch() {
  if (calm.matches) return;
  document.querySelectorAll(FADES).forEach((el) => { if (!el.classList.contains("fade")) { el.classList.add("fade"); watcher.observe(el); } });
}
// Shows what is on screen at once, for when the whole page is already cross-fading.
function showNow() {
  root.classList.add("now");
  document.querySelectorAll(".fade").forEach((el) => {
    const b = el.getBoundingClientRect();
    if (b.top < innerHeight && b.bottom > 0) el.classList.add("in");
  });
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("now")));
}

// Going from the grid to a piece and back, its photograph travels between the two pages.
const pieceIn = (url) => new URL(url, location.href).searchParams.get("p");
const thumb = (slug) => slug && $(`#grid a[href$="p=${CSS.escape(slug)}"] img`);
addEventListener("pageswap", (e) => {
  const img = e.viewTransition && e.activation && e.activation.entry.url && thumb(pieceIn(e.activation.entry.url));
  if (img) img.style.viewTransitionName = "piece";
});
addEventListener("pagereveal", async (e) => {
  document.querySelectorAll("#grid img").forEach((i) => { i.style.viewTransitionName = ""; });
  if (!e.viewTransition) return;
  showNow();
  const from = window.navigation && navigation.activation && navigation.activation.from;
  const img = from && from.url && thumb(pieceIn(from.url));
  if (img) {
    img.style.viewTransitionName = "piece";
    await e.viewTransition.finished.catch(() => {});
    img.style.viewTransitionName = "";
  }
});

// The photographs at the top of the home page take turns, until the visitor pauses them.
function startStage() {
  const stage = $("#stage"), hold = $("#hold");
  if (!stage || calm.matches) return;
  const slides = [...stage.children];
  let now = 0;
  hold.hidden = false;
  setInterval(() => {
    if (stage.classList.contains("held") || document.hidden) return;
    const next = (now + 1) % slides.length;
    if (!slides[next].complete || !slides[next].naturalWidth) return;
    slides[now].classList.remove("on");
    slides[now = next].classList.add("on");
  }, 5500);
  hold.addEventListener("click", () => { hold.textContent = t(stage.classList.toggle("held") ? "play" : "pause"); });
}

document.addEventListener("click", async (e) => {
  const button = e.target.closest("[data-set]");
  if (button) {
    root.dataset.lang = button.dataset.set;
    try { localStorage.setItem("lang", button.dataset.set); } catch (err) {}
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) { url.searchParams.set("lang", button.dataset.set); history.replaceState(null, "", url); }
    const change = () => { draw(); showNow(); $(`[data-set=${button.dataset.set}]`).focus({preventScroll: true}); };
    if (document.startViewTransition && !calm.matches) document.startViewTransition(change); else change();
  }
  if (e.target.id === "copy") {
    try { await navigator.clipboard.writeText(EMAIL); e.target.textContent = t("copied"); }
    catch (err) { getSelection().selectAllChildren($(".email")); }
  }
});
draw();
startStage();
startGallery();
