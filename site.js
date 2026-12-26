const EMAIL = "Gcorderoceramics@gmail.com";
const UI = {
  en: {skip: "Skip to content", work: "Work", commissions: "Commissions", about: "About", cv: "Exhibitions and CV", contact: "Contact", language: "Language", menu: "Main menu",
       all: "All", none: "No pieces from this group are for sale at the moment.", sold: "Sold", ask: "Ask about this piece", similar: "Commission a piece", back: "Back to all work", missing: "This piece is no longer on the site.", photo: "photograph",
       dims: "Dimensions", subject: "About: ", body: "Hello Gabriel,\n\nI am interested in this piece:\n", copy: "Copy the address", copied: "Address copied", pause: "Pause", play: "Play", shake: "Move the pots with your phone", noshake: "Your phone is not sharing its movement. Close the browser completely, open this page again, tap here and choose Allow.", commissionSubject: "Commission", commissionBody: "Hello Gabriel,\n\nMy idea:\n\nRough size:\n\nDate, if there is one:\n\nBudget, if I have one in mind:\n\nMeeting in person or by video:\n"},
  fr: {skip: "Aller au contenu", work: "Pièces", commissions: "Commandes", about: "À propos", cv: "Expositions et CV", contact: "Contact", language: "Langue", menu: "Menu principal",
       all: "Toutes", none: "Aucune pièce de ce groupe n’est en vente pour le moment.", sold: "Vendu", ask: "Se renseigner sur cette pièce", similar: "Commander une pièce", back: "Retour aux pièces", missing: "Cette pièce n’est plus sur le site.", photo: "photographie",
       dims: "Dimensions", subject: "À propos de : ", body: "Bonjour Gabriel,\n\nCette pièce m’intéresse :\n", copy: "Copier l’adresse", copied: "Adresse copiée", pause: "Pause", play: "Lecture", shake: "Bouger les pièces avec le téléphone", noshake: "Votre téléphone ne transmet pas ses mouvements. Fermez complètement le navigateur, rouvrez cette page, touchez ici et choisissez Autoriser.", commissionSubject: "Commande", commissionBody: "Bonjour Gabriel,\n\nMon idée :\n\nTaille approximative :\n\nDate souhaitée, le cas échéant :\n\nBudget éventuel :\n\nEntretien en personne ou en visioconférence :\n"},
  de: {skip: "Zum Inhalt", work: "Arbeiten", commissions: "Aufträge", about: "Zur Person", cv: "Ausstellungen und CV", contact: "Kontakt", language: "Sprache", menu: "Hauptmenü",
       all: "Alle", none: "Aus dieser Gruppe steht zurzeit kein Stück zum Verkauf.", sold: "Verkauft", ask: "Zu diesem Stück anfragen", similar: "Ein Stück in Auftrag geben", back: "Zurück zu allen Arbeiten", missing: "Dieses Stück ist nicht mehr auf der Website.", photo: "Fotografie",
       dims: "Masse", subject: "Anfrage: ", body: "Guten Tag Gabriel\n\nIch interessiere mich für dieses Stück:\n", copy: "Adresse kopieren", copied: "Adresse kopiert", pause: "Pause", play: "Abspielen", shake: "Töpfe mit dem Handy bewegen", noshake: "Ihr Handy gibt seine Bewegung nicht weiter. Schliessen Sie den Browser ganz, öffnen Sie diese Seite erneut, tippen Sie hier und wählen Sie Erlauben.", commissionSubject: "Auftrag", commissionBody: "Guten Tag Gabriel\n\nMeine Idee:\n\nUngefähre Grösse:\n\nWunschtermin, falls vorhanden:\n\nBudget, falls bekannt:\n\nGespräch persönlich oder per Video:\n"},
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

const ABOUT = ["portfolio.html", "statement.html"];   // these belong to "About" in the menu
function drawFrame() {
  const here = location.pathname.split("/").pop() || "index.html";
  const links = [["work.html", "work"], ["commissions.html", "commissions"], ["about.html", "about"], ["cv.html", "cv"], ["contact.html", "contact"]];
  $("#top").innerHTML = `<a class="skip" href="#main">${t("skip")}</a>
    <a class="brand" href="index.html"><img src="photos/logo.webp" alt="" width="52" height="52">Gabriel Cordero</a>
    <nav aria-label="${t("menu")}">${links.map(([href, k]) => `<a href="${href}"${here === href ? ' aria-current="page"' : href === "about.html" && ABOUT.includes(here) ? ' aria-current="true"' : ""}>${t(k)}</a>`).join("")}</nav>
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
  const list = WORKS.filter((w) => !c || w.categories.includes(c));
  const now = list.filter((w) => !w.sold), sold = list.filter((w) => w.sold);
  const items = (group, h, eager) => group.map((w, i) => `<li><a href="piece.html?p=${w.slug}"><span class="shot">${w.photos.slice(0, 2).map((p, n) => `<img src="photos/thumbs/${p}.webp" onerror="this.onerror=null;this.src='photos/small/${p}.webp'" alt="${n ? "" : esc(tr(w.name))}"${i >= eager || n ? ' loading="lazy"' : ""}>`).join("")}</span><${h}>${esc(tr(w.name))}</${h}><span class="price">${priceOf(w)}</span></a></li>`).join("");
  $("#grid").innerHTML = items(now, "h2", 8);
  $("#grid").hidden = !now.length;
  $("#none").hidden = !!now.length;
  $("#none").textContent = t("none");
  // Sold pieces move here by themselves as soon as works.js says "sold": true.
  $("#previous").hidden = !sold.length;
  $("#sold").innerHTML = items(sold, "h3", now.length ? 0 : 8);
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
  const box = $("#gallery");
  if (!box.children.length) box.innerHTML = GALLERY.filter((p) => CUTOUTS[p]).map((p) => `<a data-photo="${p}"><img src="photos/cutouts/${p}.webp" alt="" loading="lazy" draggable="false"></a>`).join("");
  [...box.children].forEach((a) => {
    const p = a.dataset.photo, owners = WORKS.filter((x) => x.photos.includes(p)), sale = owners.filter((x) => !x.sold);
    const w = sale.find((x) => x.photos[0] === p) || sale[0] || owners[0];
    a.href = sale.length ? "piece.html?p=" + w.slug : "photos/" + p + ".webp";   // the listing while a piece is for sale, otherwise the photograph
    a.firstChild.alt = w ? tr(w.name) : "Gabriel Cordero Ceramics, " + t("photo");
  });
}
function startGallery() {
  const box = $("#gallery");
  if (!box || !window.Matter) return;
  box.classList.add("jar");
  startJar(box, calm, $("#shake"));
}

// What Google and shared links read about the page being shown.
const SITE = "https://gcorderoceramics.ch/";
function setHead(selector, tag, set) {
  let el = document.head.querySelector(selector);
  if (!el) { el = document.createElement(tag); document.head.append(el); }
  Object.entries(set).forEach(([k, v]) => el.setAttribute(k, v));
}
function drawHead() {
  const q = new URLSearchParams(location.search), name = location.pathname.split("/").pop().replace("index.html", "");
  const address = (l) => { const u = new URL(name, SITE); ["p", "c"].forEach((k) => { if (q.get(k)) u.searchParams.set(k, q.get(k)); }); if (l) u.searchParams.set("lang", l); return u.href; };
  setHead('link[rel="canonical"]', "link", {rel: "canonical", href: address(["en", "fr", "de"].includes(q.get("lang")) ? q.get("lang") : "")});
  ["en", "fr", "de"].forEach((l) => setHead(`link[hreflang="${l}"]`, "link", {rel: "alternate", hreflang: l, href: address(l)}));
  setHead('link[hreflang="x-default"]', "link", {rel: "alternate", hreflang: "x-default", href: address("")});
  if (!$("#piece")) return;
  const w = WORKS.find((x) => x.slug === q.get("p"));
  if (!w) { setHead('meta[name="robots"]', "meta", {name: "robots", content: "noindex"}); return; }
  const details = w.details.map(tr).map((d) => d.replace(/[.\s]+$/, "")).join(". ") + ".";
  const text = `${tr(w.name)}, Gabriel Cordero. ${details}`;
  setHead('meta[name="description"]', "meta", {name: "description", content: text});
  setHead('meta[property="og:description"]', "meta", {property: "og:description", content: text});
  setHead('meta[property="og:title"]', "meta", {property: "og:title", content: document.title});
  setHead('meta[property="og:image"]', "meta", {property: "og:image", content: SITE + "photos/" + w.photos[0] + ".webp"});
  setHead('script[type="application/ld+json"]', "script", {type: "application/ld+json"});
  document.head.querySelector('script[type="application/ld+json"]').textContent = JSON.stringify({
    "@context": "https://schema.org", "@type": "Product", name: tr(w.name), description: details,
    image: w.photos.map((p) => SITE + "photos/" + p + ".webp"), brand: {"@type": "Brand", name: "Gabriel Cordero Ceramics"},
    // Sold pieces show no price on the page, so none is given here either.
    offers: w.sold ? undefined : {"@type": "Offer", url: address(""), priceCurrency: "CHF", price: w.price, availability: "https://schema.org/InStock"}});
}

const englishTitle = document.title;
function draw() {
  root.lang = lang();
  document.title = document.body.dataset["title" + {en: "En", fr: "Fr", de: "De"}[lang()]] || englishTitle;
  drawFrame();
  if ($("#grid")) drawWork();
  if ($("#piece")) drawPiece();
  if ($("#gallery")) drawGallery();
  drawHead();
  document.querySelectorAll("[data-commission]").forEach((a) => { a.href = mail(`${t("commissionSubject")}: ${a.dataset.commission.split("|")[["en", "fr", "de"].indexOf(lang())]}`, t("commissionBody")); });
  if ($("#copy")) $("#copy").textContent = t("copy");
  if ($("#shake")) $("#shake").textContent = t($("#shake").dataset.say || "shake");
  drawHolds();
  watch();
}

// Movement: parts of the page fade in as they arrive on screen and out as they leave.
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const FADES = ".show > div, .kiln > div, .section > h2, .page-head > *, .previous > h2, .grid li, .split > *, .pair img, .cv h2, .cv li, .offers > section, .steps li, .notes > section, .photos a:not(:first-child), .facts, .folio > h2, .works li";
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
const thumb = (slug) => slug && $(`.grid a[href$="p=${CSS.escape(slug)}"] img`);
addEventListener("pageswap", (e) => {
  const img = e.viewTransition && e.activation && e.activation.entry.url && thumb(pieceIn(e.activation.entry.url));
  if (img) img.style.viewTransitionName = "piece";
});
addEventListener("pagereveal", async (e) => {
  document.querySelectorAll(".grid img").forEach((i) => { i.style.viewTransitionName = ""; });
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

// Pictures that take turns, until the visitor pauses them.
function takeTurns(box, slides, hold, every) {
  if (!box || calm.matches) return;
  let now = 0;
  hold.hidden = false;
  setInterval(() => {
    if (box.classList.contains("held") || document.hidden) return;
    const next = (now + 1) % slides.length, img = slides[next].querySelector("img") || slides[next];
    if (!img.complete || !img.naturalWidth) return;
    slides[now].classList.remove("on");
    slides[now = next].classList.add("on");
  }, every);
  hold.addEventListener("click", () => { box.classList.toggle("held"); drawHolds(); });
}
function drawHolds() {
  [["#stage", "#hold"], ["#flyers", "#flyers .hold"]].forEach(([box, hold]) => { if ($(box)) $(hold).textContent = t($(box).classList.contains("held") ? "play" : "pause"); });
}

// The exhibition announcement (index.html) and dated sentences (about.html) are shown only between their dates, Swiss time.
function announce() {
  const today = new Intl.DateTimeFormat("en-CA", {timeZone: "Europe/Zurich", year: "numeric", month: "2-digit", day: "2-digit"}).format(new Date());
  document.querySelectorAll("[data-from], [data-until]").forEach((el) => { el.hidden = today < (el.dataset.from || "") || today > (el.dataset.until || "9999"); });
  const show = $("#show");
  if (show && !show.hidden) takeTurns($("#flyers"), [...$("#flyers").querySelectorAll("a")], $("#flyers .hold"), 6000);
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
if ($("#stage")) takeTurns($("#stage"), [...$("#stage").children], $("#hold"), 5500);
announce();
startGallery();
