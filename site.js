const EMAIL = "Gcorderoceramics@gmail.com";
const UI = {
  en: {skip: "Skip to content", work: "Work", commissions: "Commissions", about: "About", cv: "Exhibitions and CV", contact: "Contact", language: "Language", menu: "Main menu",
       all: "All", sold: "Sold", ask: "Ask about this piece", similar: "Commission a piece", back: "Back to all work", missing: "This piece is no longer on the site.", photo: "photograph",
       dims: "Dimensions", subject: "About: ", body: "Hello Gabriel,\n\nI am interested in this piece:\n", copy: "Copy the address", copied: "Address copied", commissionSubject: "Commission"},
  fr: {skip: "Aller au contenu", work: "Pièces", commissions: "Commandes", about: "À propos", cv: "Expositions et CV", contact: "Contact", language: "Langue", menu: "Menu principal",
       all: "Toutes", sold: "Vendu", ask: "Se renseigner sur cette pièce", similar: "Commander une pièce", back: "Retour aux pièces", missing: "Cette pièce n’est plus sur le site.", photo: "photographie",
       dims: "Dimensions", subject: "À propos de : ", body: "Bonjour Gabriel,\n\nCette pièce m’intéresse :\n", copy: "Copier l’adresse", copied: "Adresse copiée", commissionSubject: "Commande"},
  de: {skip: "Zum Inhalt", work: "Arbeiten", commissions: "Aufträge", about: "Zur Person", cv: "Ausstellungen und CV", contact: "Kontakt", language: "Sprache", menu: "Hauptmenü",
       all: "Alle", sold: "Verkauft", ask: "Zu diesem Stück anfragen", similar: "Ein Stück in Auftrag geben", back: "Zurück zu allen Arbeiten", missing: "Dieses Stück ist nicht mehr auf der Website.", photo: "Fotografie",
       dims: "Masse", subject: "Anfrage: ", body: "Guten Tag Gabriel\n\nIch interessiere mich für dieses Stück:\n", copy: "Adresse kopieren", copied: "Adresse kopiert", commissionSubject: "Auftrag"},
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
  $("#grid").innerHTML = list.map((w, i) => `<li><a href="piece.html?p=${w.slug}"><img src="photos/small/${w.photos[0]}.webp" alt=""${i > 7 ? ' loading="lazy"' : ""}><h2>${esc(tr(w.name))}</h2><span class="price">${priceOf(w)}</span></a></li>`).join("");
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
    return `<a href="${w ? "piece.html?p=" + w.slug : "photos/" + p + ".webp"}"><img src="photos/small/${p}.webp" alt="${esc(name)}" loading="lazy"></a>`;
  }).join("");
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
}

document.addEventListener("click", async (e) => {
  const button = e.target.closest("[data-set]");
  if (button) {
    root.dataset.lang = button.dataset.set;
    try { localStorage.setItem("lang", button.dataset.set); } catch (err) {}
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) { url.searchParams.set("lang", button.dataset.set); history.replaceState(null, "", url); }
    draw();
    $(`[data-set=${button.dataset.set}]`).focus();
  }
  if (e.target.id === "copy") {
    try { await navigator.clipboard.writeText(EMAIL); e.target.textContent = t("copied"); }
    catch (err) { getSelection().selectAllChildren($(".email")); }
  }
});
draw();
