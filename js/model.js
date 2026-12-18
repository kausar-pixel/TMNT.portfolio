// TMNT Portfolio - 3D models gallery page.
// Shows 9 tiles of different sizes. A tile with a work opens its own page
// (model-item.html). The works are written in js/model-data.js.

(function () {
  "use strict";

  var TOTAL_SLOTS = 9;
  var works = window.MODEL_WORKS || [];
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
    link.href = "model-item.html?model=" + (index + 1);
    link.setAttribute("aria-label", "View 3D model: " + work.title);

    if (work.preview) {
      var img = document.createElement("img");
      img.src = work.preview;
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      link.appendChild(img);
    } else {
      link.classList.add("no-preview");
    }

    var badge = document.createElement("span");
    badge.className = "tile-badge";
    badge.setAttribute("aria-hidden", "true");
    badge.textContent = "3D";

    var label = document.createElement("span");
    label.className = "tile-label";
    label.textContent = work.title;

    link.appendChild(badge);
    link.appendChild(label);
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
