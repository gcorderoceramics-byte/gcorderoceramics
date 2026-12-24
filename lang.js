// Chooses the language before the page is drawn: ?lang=fr in the address, then the last choice, then the browser's.
(function () {
  var ok = ["en", "fr", "de"], l = new URLSearchParams(location.search).get("lang"), saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  if (ok.indexOf(l) < 0) l = saved;
  if (ok.indexOf(l) < 0) l = (navigator.languages || [navigator.language || "en"]).map(function (x) { return x.slice(0, 2); }).find(function (x) { return ok.indexOf(x) >= 0; });
  document.documentElement.dataset.lang = document.documentElement.lang = l || "en";
})();
