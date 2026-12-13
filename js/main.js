// TMNT Portfolio - shared script (loaded on every page).
// Marks the menu link of the current page, so visitors can see where they are.

(function () {
  "use strict";

  var current = window.location.pathname.split("/").pop() || "index.html";

  var links = document.querySelectorAll("nav a[href]");
  links.forEach(function (link) {
    var target = link.getAttribute("href");
    if (target === current) {
      link.setAttribute("aria-current", "page");
    }
  });
})();
