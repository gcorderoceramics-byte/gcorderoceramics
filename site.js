const EMAIL = "Gcorderoceramics@gmail.com";
const UI = {
  en: {portfolio: "Portfolio", open: "Menu", close: "Close", buy: "How to buy", buying: "Write to me about the piece and we arrange payment and delivery together by email. I ship anywhere in the world, and shipping is invoiced separately.", more: "Other pieces", place: "Based in La Chaux-de-Fonds, working in Suisse romande and New York City",
       skip: "Skip to content", work: "Work", commissions: "Commissions", about: "About", cv: "Exhibitions and CV", contact: "Contact", language: "Language", menu: "Main menu",
       all: "All", none: "No pieces from this group are for sale at the moment.", sold: "Sold", ask: "Ask about this piece", similar: "Commission a piece", back: "Back to all work", missing: "This piece is no longer on the site.", photo: "photograph",
       news: "News from the studio", newsText: "New pieces, firings and exhibitions, sent to you by email. You can leave the list at any time.", yourEmail: "Your email address", join: "Sign up", joinHow: "Your email app opens with the message ready. Press send and I will add you to the list.", joinSubject: "Please add me to your email list", joinBody: "Hello Gabriel,\n\nPlease send me news about your work and exhibitions at this address:\n",
       dims: "Dimensions", subject: "About: ", body: "Hello Gabriel,\n\nI am interested in this piece:\n", copy: "Copy the address", copied: "Address copied", pause: "Pause", play: "Play", shake: "Move the pots with your phone", noshake: "Your phone is not sharing its movement. Close the browser completely, open this page again, tap here and choose Allow.", commissionSubject: "Commission", commissionBody: "Hello Gabriel,\n\nMy idea:\n\nRough size:\n\nDate, if there is one:\n\nBudget, if I have one in mind:\n\nMeeting in person or by video:\n"},
  fr: {portfolio: "Portfolio", open: "Menu", close: "Fermer", buy: "Comment acheter", buying: "Écrivez-moi au sujet de la pièce et nous conviendrons ensemble, par e-mail, du paiement et de la livraison. J’expédie dans le monde entier ; l’expédition fait l’objet d’une facture séparée.", more: "Autres pièces", place: "Basé à La Chaux-de-Fonds, actif en Suisse romande et à New York",
       skip: "Aller au contenu", work: "Pièces", commissions: "Commandes", about: "À propos", cv: "Expositions et CV", contact: "Contact", language: "Langue", menu: "Menu principal",
       all: "Toutes", none: "Aucune pièce de ce groupe n’est en vente pour le moment.", sold: "Vendu", ask: "Se renseigner sur cette pièce", similar: "Commander une pièce", back: "Retour aux pièces", missing: "Cette pièce n’est plus sur le site.", photo: "photographie",
       news: "Des nouvelles de l’atelier", newsText: "Nouvelles pièces, cuissons et expositions, envoyées par e-mail. Vous pouvez quitter la liste à tout moment.", yourEmail: "Votre adresse e-mail", join: "S’inscrire", joinHow: "Votre messagerie s’ouvre avec le message déjà écrit. Envoyez-le et je vous ajouterai à la liste.", joinSubject: "Inscription à votre liste d’envoi", joinBody: "Bonjour Gabriel,\n\nMerci de m’envoyer des nouvelles de votre travail et de vos expositions à cette adresse :\n",
       dims: "Dimensions", subject: "À propos de : ", body: "Bonjour Gabriel,\n\nCette pièce m’intéresse :\n", copy: "Copier l’adresse", copied: "Adresse copiée", pause: "Pause", play: "Lecture", shake: "Bouger les pièces avec le téléphone", noshake: "Votre téléphone ne transmet pas ses mouvements. Fermez complètement le navigateur, rouvrez cette page, touchez ici et choisissez Autoriser.", commissionSubject: "Commande", commissionBody: "Bonjour Gabriel,\n\nMon idée :\n\nTaille approximative :\n\nDate souhaitée, le cas échéant :\n\nBudget éventuel :\n\nEntretien en personne ou en visioconférence :\n"},
  de: {portfolio: "Portfolio", open: "Menü", close: "Zu", buy: "So kaufen Sie", buying: "Schreiben Sie mir zu diesem Stück; Zahlung und Lieferung vereinbaren wir gemeinsam per E-Mail. Ich versende weltweit, der Versand wird separat verrechnet.", more: "Weitere Stücke", place: "Zuhause in La Chaux-de-Fonds, tätig in der Westschweiz und in New York",
       skip: "Zum Inhalt", work: "Arbeiten", commissions: "Aufträge", about: "Zur Person", cv: "Ausstellungen und CV", contact: "Kontakt", language: "Sprache", menu: "Hauptmenü",
       all: "Alle", none: "Aus dieser Gruppe steht zurzeit kein Stück zum Verkauf.", sold: "Verkauft", ask: "Zu diesem Stück anfragen", similar: "Ein Stück in Auftrag geben", back: "Zurück zu allen Arbeiten", missing: "Dieses Stück ist nicht mehr auf der Website.", photo: "Fotografie",
       news: "Neues aus dem Atelier", newsText: "Neue Stücke, Brände und Ausstellungen, per E-Mail an Sie. Sie können sich jederzeit abmelden.", yourEmail: "Ihre E-Mail-Adresse", join: "Anmelden", joinHow: "Ihr E-Mail-Programm öffnet sich mit der fertigen Nachricht. Senden Sie sie ab, und ich nehme Sie in die Liste auf.", joinSubject: "Anmeldung zu Ihrer E-Mail-Liste", joinBody: "Guten Tag Gabriel\n\nBitte senden Sie mir Neuigkeiten zu Ihrer Arbeit und Ihren Ausstellungen an diese Adresse:\n",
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

const ABOUT = ["statement.html", "cv.html"];   // these belong to "About" in the menu
const page = () => location.pathname.split("/").pop() || "index.html";
const query = () => new URLSearchParams(location.search);
function drawFrame() {
  const here = page(), top = $("#top"), open = top.classList.contains("open");
  const links = [["work.html", "work"], ["portfolio.html", "portfolio"], ["commissions.html", "commissions"], ["about.html", "about"], ["contact.html", "contact"]]
    .map(([href, k]) => `<a href="${href}"${here === href ? ' aria-current="page"' : href === "about.html" && ABOUT.includes(here) ? ' aria-current="true"' : ""}>${t(k)}</a>`).join("");
  top.innerHTML = `<a class="skip" href="#main">${t("skip")}</a>
    <a class="brand" href="index.html"><img src="photos/logo.webp" alt="" width="44" height="44">Gabriel Cordero</a>
    <nav id="nav" aria-label="${t("menu")}">${links}</nav>
    <div class="langs" role="group" aria-label="${t("language")}">${[["en", "English"], ["fr", "Français"], ["de", "Deutsch"]].map(([l, n]) => `<button type="button" data-set="${l}" aria-label="${n}" aria-pressed="${l === lang()}">${l.toUpperCase()}</button>`).join("")}</div>
    <button class="menu" type="button" aria-controls="nav" aria-expanded="${open}">${t(open ? "close" : "open")}</button>`;
  const typed = $("#join-email") ? $("#join-email").value : "";
  $("#foot").innerHTML = `<form id="join" class="join"><div><h2>${t("news")}</h2><p>${t("newsText")}</p></div>
    <div><label for="join-email">${t("yourEmail")}</label><div class="field"><input id="join-email" name="email" type="email" autocomplete="email" required aria-describedby="join-how"><button class="button" type="submit">${t("join")}</button></div><p id="join-how">${t("joinHow")}</p></div></form>
    <div><p>${t("place")}</p><a class="big" href="mailto:${EMAIL}">${EMAIL}</a></div><nav aria-label="Gabriel Cordero Ceramics">${links}</nav>`;
  $("#join-email").value = typed;
}

// A pot at its true size beside the others. A new piece without a cut-out falls back to its ordinary photograph.
// Behind it lies a little of the photograph's own background, fading out softly.
const glow = (p) => GLOWS[p] ? `<img class="glow" src="photos/cutouts/glow/${p}.webp" alt="" draggable="false" style="left:${GLOWS[p][0]}%;top:${GLOWS[p][1]}%;width:${GLOWS[p][2]}%;height:${GLOWS[p][3]}%">` : "";
const pot = (w, folder, alt, lazy) => `<span class="pot" style="--tall:${w.tall || 18};--up:${GLOWS[w.photos[0]] ? -GLOWS[w.photos[0]][1] / 100 : 0}">${glow(w.photos[0])}<img class="body" src="photos/cutouts/${folder}${w.photos[0]}.webp" onerror="this.onerror=null;this.src='photos/small/${w.photos[0]}.webp'" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ""}></span>`;
const onShelf = (list, h, eager) => list.map((w, i) => `<li><a href="piece.html?p=${w.slug}">${pot(w, "", w.name, i >= eager)}<span class="tag"><${h}>${esc(w.name)}</${h}><span class="price">${priceOf(w)}</span></span></a></li>`).join("");

// One shelf for pots photographed on a light background, then one on a dark wall for those photographed on black.
const isDark = (w) => !!(GLOWS[w.photos[0]] || [])[4];
const walls = (list, h, eager) => [false, true].map((dark) => {
  const some = list.filter((w) => isDark(w) === dark);
  return some.length ? `<ul class="shelf${dark ? " night melt" : ""}">${onShelf(some, h, eager)}</ul>` : "";
}).join("");

function drawEntrance() {
  const list = LINEUP.map((slug) => WORKS.find((w) => w.slug === slug)).filter(Boolean);
  const one = (w, extra) => `<a class="${extra ? "extra" : ""}" href="piece.html?p=${w.slug}">${pot(w, "large/", w.name)}</a>`;
  $("#lineup").innerHTML = `<div>${list.slice(0, 2).map((w, i) => one(w, !i)).join("")}</div>${one(list[2])}<div>${list.slice(3).map((w, i) => one(w, i > 0)).join("")}</div>`;
}

const FILTERS = ["anagama-wood-fired-pieces", "gas-fired-pieces", "drinking-wares", "jars", "small-vessels", "large-vessels", "sculptural"];
function drawWork() {
  const chosen = query().get("c");
  const c = CATEGORIES[chosen] ? chosen : null;
  const used = FILTERS.filter((k) => WORKS.some((w) => w.categories.includes(k)));
  $("#filters").innerHTML = [[null, t("all")], ...used.map((k) => [k, CATEGORIES[k][lang()][0]])]
    .map(([k, n]) => `<a href="work.html${k ? "?c=" + k : ""}"${k === c ? ' aria-current="page"' : ""}>${n}</a>`).join("");
  $("#intro").innerHTML = c ? `<p>${CATEGORIES[c][lang()][1] || DEFAULT_INTRO[lang()]}</p>` : "";
  const list = WORKS.filter((w) => !c || w.categories.includes(c));
  const now = list.filter((w) => !w.sold), sold = list.filter((w) => w.sold);
  $("#grid").innerHTML = walls(now, "h2", 10);
  $("#grid").hidden = !now.length;
  $("#none").hidden = !!now.length;
  $("#none").textContent = t("none");
  // Sold pieces move here by themselves as soon as works.js says "sold": true.
  $("#previous").hidden = !sold.length;
  $("#sold").innerHTML = walls(sold, "h3", now.length ? 0 : 10);
}

function drawPiece() {
  const w = WORKS.find((x) => x.slug === query().get("p"));
  if (!w) { $("#piece").innerHTML = `<div class="page-head"><h1>${t("missing")}</h1><p><a href="work.html">${t("back")}</a></p></div>`; return; }
  const name = w.name;
  document.title = `${name} | Gabriel Cordero Ceramics`;
  const link = SITE + "piece.html?p=" + w.slug, glaze = w.glaze || "#d3d2cc";
  const light = parseInt(glaze.slice(1, 3), 16) * 0.3 + parseInt(glaze.slice(3, 5), 16) * 0.59 + parseInt(glaze.slice(5, 7), 16) * 0.11 > 128;
  document.body.classList.add("glazed");
  document.body.style.setProperty("--glaze", glaze);
  document.body.style.setProperty("--on", light ? "#1d1512" : "#f8f8f6");
  const near = WORKS.filter((x) => x !== w && !x.sold && x.name !== w.name && isDark(x) === isDark(w)), kin = near.filter((x) => x.categories[0] === w.categories[0]);
  const more = [...kin, ...near.filter((x) => !kin.includes(x))].slice(0, 4);
  $("#piece").innerHTML = `<div class="plinth"><figure>${pot(w, "large/", name)}</figure>
    <div class="facts"><a class="back" href="work.html">${t("back")}</a><h1>${esc(name)}</h1><p class="price">${priceOf(w)}</p><ul>${w.details.map((d) => `<li>${esc(tr(d))}</li>`).join("")}</ul>
    ${w.sold ? `<a class="button" href="commissions.html">${t("similar")}</a>` : `<a class="button" href="${esc(mail(t("subject") + name, t("body") + name + "\n" + link + "\n"))}">${t("ask")}</a>`}</div></div>
    <div class="photos melt">${w.photos.map((p, i) => `<a href="photos/${p}.webp"><img src="photos/${p}.webp" alt="${esc(name)}, ${t("photo")} ${i + 1}" loading="lazy"></a>`).join("")}</div>
    ${w.sold ? "" : `<section class="buying"><h2>${t("buy")}</h2><p>${t("buying")}</p></section>`}
    <section class="related${isDark(w) ? " night melt" : ""}"><h2>${t("more")}</h2>${walls(more, "h3", 0)}</section>`;
}

function drawGallery() {
  const box = $("#gallery");
  if (!box.children.length) box.innerHTML = GALLERY.filter((p) => CUTOUTS[p]).map((p) => `<a data-photo="${p}"><img src="photos/cutouts/${p}.webp" alt="" loading="lazy" draggable="false"></a>`).join("");
  box.querySelectorAll("a").forEach((a) => {
    const p = a.dataset.photo, owners = WORKS.filter((x) => x.photos.includes(p)), sale = owners.filter((x) => !x.sold);
    const w = sale.find((x) => x.photos[0] === p) || sale[0] || owners[0];
    a.href = sale.length ? "piece.html?p=" + w.slug : "photos/" + p + ".webp";   // the listing while a piece is for sale, otherwise the photograph
    a.firstChild.alt = w ? w.name : "Gabriel Cordero Ceramics, " + t("photo");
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
  const q = query(), name = page().replace("index.html", "");
  const address = (l) => { const u = new URL(name, SITE); ["p", "c"].forEach((k) => { if (q.get(k)) u.searchParams.set(k, q.get(k)); }); if (l) u.searchParams.set("lang", l); return u.href; };
  setHead('link[rel="canonical"]', "link", {rel: "canonical", href: address(["en", "fr", "de"].includes(q.get("lang")) ? q.get("lang") : "")});
  ["en", "fr", "de"].forEach((l) => setHead(`link[hreflang="${l}"]`, "link", {rel: "alternate", hreflang: l, href: address(l)}));
  setHead('link[hreflang="x-default"]', "link", {rel: "alternate", hreflang: "x-default", href: address("")});
  if (!$("#piece")) return;
  const w = WORKS.find((x) => x.slug === q.get("p"));
  if (!w) { setHead('meta[name="robots"]', "meta", {name: "robots", content: "noindex"}); return; }
  const details = w.details.map(tr).map((d) => d.replace(/[.\s]+$/, "")).join(". ") + ".";
  const text = `${w.name}, Gabriel Cordero. ${details}`;
  setHead('meta[name="description"]', "meta", {name: "description", content: text});
  setHead('meta[property="og:description"]', "meta", {property: "og:description", content: text});
  setHead('meta[property="og:title"]', "meta", {property: "og:title", content: document.title});
  setHead('meta[property="og:image"]', "meta", {property: "og:image", content: SITE + "photos/" + w.photos[0] + ".webp"});
  setHead('script[type="application/ld+json"]', "script", {type: "application/ld+json"});
  document.head.querySelector('script[type="application/ld+json"]').textContent = JSON.stringify({
    "@context": "https://schema.org", "@type": "Product", name: w.name, description: details,
    image: w.photos.map((p) => SITE + "photos/" + p + ".webp"), brand: {"@type": "Brand", name: "Gabriel Cordero Ceramics"},
    // Sold pieces show no price on the page, so none is given here either.
    offers: w.sold ? undefined : {"@type": "Offer", url: address(""), priceCurrency: "CHF", price: w.price, availability: "https://schema.org/InStock"}});
}

const englishTitle = document.title;
function draw() {
  root.lang = lang();
  document.title = document.body.dataset["title" + {en: "En", fr: "Fr", de: "De"}[lang()]] || englishTitle;
  drawFrame();
  if ($("#lineup")) drawEntrance();
  if ($("#grid")) drawWork();
  if ($("#piece")) drawPiece();
  if ($("#gallery")) drawGallery();
  drawHead();
  document.querySelectorAll("[data-subject]").forEach((a) => { a.href = mail(a.dataset.subject.split("|")[["en", "fr", "de"].indexOf(lang())]); });
  document.querySelectorAll("[data-commission]").forEach((a) => { a.href = mail(`${t("commissionSubject")}: ${a.dataset.commission.split("|")[["en", "fr", "de"].indexOf(lang())]}`, t("commissionBody")); });
  if ($("#copy")) $("#copy").textContent = t("copy");
  if ($("#shake")) $("#shake").textContent = t($("#shake").dataset.say || "shake");
  drawHolds();
}

const calm = matchMedia("(prefers-reduced-motion: reduce)");

// Going from the grid to a piece and back, its photograph travels between the two pages.
const pieceIn = (url) => new URL(url, location.href).searchParams.get("p");
const thumb = (slug) => slug && $(`.shelf a[href$="p=${CSS.escape(slug)}"] .body`);
addEventListener("pageswap", (e) => {
  const img = e.viewTransition && e.activation && e.activation.entry.url && thumb(pieceIn(e.activation.entry.url));
  if (img) img.style.viewTransitionName = "piece";
});
addEventListener("pagereveal", async (e) => {
  document.querySelectorAll(".shelf .body").forEach((i) => { i.style.viewTransitionName = ""; });
  if (!e.viewTransition) return;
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
  [["#flyers", "#flyers .hold"]].forEach(([box, hold]) => { if ($(box)) $(hold).textContent = t($(box).classList.contains("held") ? "play" : "pause"); });
}

// The exhibition announcement (index.html) and dated sentences (about.html) are shown only between their dates, Swiss time.
function announce() {
  const today = new Intl.DateTimeFormat("en-CA", {timeZone: "Europe/Zurich", year: "numeric", month: "2-digit", day: "2-digit"}).format(new Date());
  document.querySelectorAll("[data-from], [data-until]").forEach((el) => { el.hidden = today < (el.dataset.from || "") || today > (el.dataset.until || "9999"); });
  const show = $("#show");
  if (show && !show.hidden) takeTurns($("#flyers"), [...$("#flyers").querySelectorAll("a")], $("#flyers .hold"), 6000);
}

// Signing up for news: the visitor's own email app sends the request, so no address passes through anyone else.
document.addEventListener("submit", (e) => {
  if (e.target.id !== "join") return;
  e.preventDefault();
  location.href = mail(t("joinSubject"), t("joinBody") + $("#join-email").value.trim() + "\n");
});

// The menu goes out of the way going down the page and returns going up.
let before = 0;
addEventListener("scroll", () => {
  const y = Math.max(0, scrollY), top = $("#top");
  if (Math.abs(y - before) < 6 && y > 90) return;
  top.classList.toggle("along", y > 90);
  top.classList.toggle("aside", y > 220 && y > before);
  before = y;
}, {passive: true});

document.addEventListener("click", async (e) => {
  const menu = e.target.closest(".menu");
  if (menu) { $("#top").classList.toggle("open"); drawFrame(); $(".menu").focus(); }
  const button = e.target.closest("[data-set]");
  if (button) {
    root.dataset.lang = button.dataset.set;
    try { localStorage.setItem("lang", button.dataset.set); } catch (err) {}
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) { url.searchParams.set("lang", button.dataset.set); history.replaceState(null, "", url); }
    const change = () => { draw(); $(`[data-set=${button.dataset.set}]`).focus({preventScroll: true}); };
    if (document.startViewTransition && !calm.matches) document.startViewTransition(change); else change();
  }
  if (e.target.id === "copy") {
    try { await navigator.clipboard.writeText(EMAIL); e.target.textContent = t("copied"); }
    catch (err) { getSelection().selectAllChildren($(".email")); }
  }
});
draw();
announce();
startGallery();
