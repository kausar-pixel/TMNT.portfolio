// TMNT Portfolio - Image gallery page.
// Shows 9 tiles of different sizes. A tile with a work opens its own page
// (image-item.html). The works are written in js/image-data.js.

(function () {
  "use strict";

  var TOTAL_SLOTS = 9;
  var works = window.IMAGE_WORKS || [];
  var list = document.getElementById("gallery");

  if (!list) {
    return;
  }

  function addWork(work, index) {
    var item = document.createElement("li");
    item.className = "gallery-item";
    item.style.setProperty("--i", index);

    var link = document.createElement("a");
    link.className = "gallery-tile";
    link.href = "image-item.html?img=" + (index + 1);
    link.setAttribute("aria-label", "Open: " + work.title);

    var img = document.createElement("img");
    img.src = work.file;
    img.alt = work.alt || work.title;
    img.loading = "lazy";
    img.decoding = "async";

    link.appendChild(img);
    item.appendChild(link);
    list.appendChild(item);
  }

  function addPlaceholder(index) {
    var item = document.createElement("li");
    item.className = "gallery-item";
    item.style.setProperty("--i", index);

    var box = document.createElement("div");
    box.className = "gallery-tile is-placeholder";

    var text = document.createElement("span");
    text.textContent = "Coming soon";

    box.appendChild(text);
    item.appendChild(box);
    list.appendChild(item);
  }

  for (var i = 0; i < TOTAL_SLOTS; i++) {
    if (i < works.length) {
      addWork(works[i], i);
    } else {
      addPlaceholder(i);
    }
  }
})();
