// The HTML files always use the project's existing relative navigation.
// For the standalone design review only, preview.html adds ?preview=1
// and those same links open the team's live pages in a new tab.
(function () {
  if (new URLSearchParams(location.search).get("preview") !== "1") return;
  var live = "https://kausar-pixel.github.io/TMNT.portfolio/";
  document.querySelectorAll("a.route").forEach(function (a) {
    a.href = new URL(a.getAttribute("href"), live).href;
    a.target = "_blank";
    a.rel = "noopener";
  });
})();
