/* Améliorations progressives : le site reste complet sans JavaScript. */
(function () {
  "use strict";

  // Année du pied de page
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  // Poids réel de la page, mesuré par le navigateur (taille compressée des fichiers)
  var weight = document.querySelector("[data-weight]");
  if (!weight || !window.performance || !performance.getEntriesByType) return;
  window.addEventListener("load", function () {
    setTimeout(function () {
      var entries = performance.getEntriesByType("navigation")
        .concat(performance.getEntriesByType("resource"));
      var bytes = 0;
      entries.forEach(function (e) { bytes += e.encodedBodySize || 0; });
      if (bytes > 0) {
        weight.innerHTML = Math.round(bytes / 1024) + "<small>&nbsp;Ko</small>";
      }
    }, 0);
  });
})();
