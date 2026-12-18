// TMNT Portfolio - page of one 3D model.
// The model is chosen by the address: model-item.html?model=1
// The texts come from js/model-data.js.
// The viewer is <model-viewer>: drag to rotate, scroll or pinch to zoom.

(function () {
  "use strict";

  var works = window.MODEL_WORKS || [];

  var page = document.getElementById("item-page");
  var notFound = document.getElementById("not-found");
  var frame = document.getElementById("model-frame");
  var status = document.getElementById("model-status");
  var btnPrev = document.getElementById("btn-prev");
  var btnNext = document.getElementById("btn-next");
  var arrows = document.getElementById("item-arrows");

  var HINT = "Drag to rotate. Scroll or pinch to zoom.";
  var BACKUP_LIBRARY =
    "https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js";

  var params = new URLSearchParams(window.location.search);
  var current = parseInt(params.get("model"), 10) - 1;

  if (isNaN(current) || current < 0 || current >= works.length) {
    page.hidden = true;
    notFound.hidden = false;
    return;
  }

  var viewer = document.createElement("model-viewer");
  viewer.setAttribute("camera-controls", "");
  viewer.setAttribute("touch-action", "pan-y");
  viewer.setAttribute("shadow-intensity", "1");
  viewer.setAttribute("environment-image", "neutral");
  viewer.setAttribute("exposure", "1");
  viewer.setAttribute("interaction-prompt", "auto");
  frame.appendChild(viewer);

  viewer.addEventListener("error", function () {
    status.textContent = "The 3D model could not be loaded.";
  });

  function setText(id, text) {
    var el = document.getElementById(id);
    if (text && String(text).trim() !== "") {
      el.textContent = text;
      el.classList.remove("is-empty");
    } else {
      el.textContent = "Text will be added soon.";
      el.classList.add("is-empty");
    }
  }

  function showModel(index) {
    var work = works[index];
    current = index;

    document.title = "TMNT Portfolio | " + work.title;
    document.getElementById("item-title").textContent = work.title;

    status.textContent = HINT;
    viewer.setAttribute("alt", work.alt || work.title);
    if (work.preview) {
      viewer.setAttribute("poster", work.preview);
    } else {
      viewer.removeAttribute("poster");
    }
    viewer.setAttribute("src", work.file);

    setText("info-author", work.author);
    setText("info-tools", work.tools);
    setText("info-concept", work.concept);
    setText("info-work", work.work);

    if (window.history && window.history.replaceState) {
      window.history.replaceState(window.history.state, "", "?model=" + (index + 1));
    }
  }

  function step(direction) {
    showModel((current + direction + works.length) % works.length);
  }

  btnPrev.addEventListener("click", function () {
    step(-1);
  });

  btnNext.addEventListener("click", function () {
    step(1);
  });

  if (works.length < 2) {
    arrows.hidden = true;
  }

  // If the library file in the project is missing, load it from the internet.
  function checkLibrary() {
    if (!window.customElements.get("model-viewer")) {
      var script = document.createElement("script");
      script.type = "module";
      script.src = BACKUP_LIBRARY;
      document.head.appendChild(script);
    }
  }

  if (document.readyState === "complete") {
    checkLibrary();
  } else {
    window.addEventListener("load", checkLibrary);
  }

  showModel(current);
})();
