// TMNT Portfolio - page of one image.
// The image is chosen by the address: image-item.html?img=1
// The texts come from js/image-data.js.
//
// Clicking the picture opens it in full screen (no texts, no background).
// The browser Back button, the X button, the Esc key and a click on the
// dark area all close the full-screen view and return to this page.

(function () {
  "use strict";

  var works = window.IMAGE_WORKS || [];

  var page = document.getElementById("item-page");
  var notFound = document.getElementById("not-found");
  var photo = document.getElementById("photo");
  var photoBtn = document.getElementById("photo-btn");
  var btnPrev = document.getElementById("btn-prev");
  var btnNext = document.getElementById("btn-next");
  var arrows = document.getElementById("item-arrows");
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var closeBtn = document.getElementById("lightbox-close");

  var params = new URLSearchParams(window.location.search);
  var current = parseInt(params.get("img"), 10) - 1;

  if (isNaN(current) || current < 0 || current >= works.length) {
    page.hidden = true;
    notFound.hidden = false;
    return;
  }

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

  function isLightboxOpen() {
    return !lightbox.hidden;
  }

  function showImage(index) {
    var work = works[index];
    current = index;

    var altText = work.alt || work.title;

    document.title = "TMNT Portfolio | " + work.title;
    document.getElementById("item-title").textContent = work.title;

    photo.src = work.file;
    photo.alt = altText;
    lightboxImg.src = work.file;
    lightboxImg.alt = altText;

    setText("info-author", work.author);
    setText("info-tools", work.tools);
    setText("info-concept", work.concept);
    setText("info-work", work.work);

    if (window.history && window.history.replaceState) {
      window.history.replaceState(
        window.history.state,
        "",
        "?img=" + (index + 1) + (isLightboxOpen() ? "#full" : "")
      );
    }
  }

  function step(direction) {
    var next = (current + direction + works.length) % works.length;
    showImage(next);
  }

  function openLightbox() {
    lightbox.hidden = false;
    document.body.classList.add("no-scroll");
    window.history.pushState(
      { lightbox: true },
      "",
      "?img=" + (current + 1) + "#full"
    );
    closeBtn.focus();
  }

  function hideLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove("no-scroll");
    if (!(window.history.state && window.history.state.lightbox)) {
      window.history.replaceState(window.history.state, "", "?img=" + (current + 1));
    }
    photoBtn.focus();
  }

  function closeLightbox() {
    if (!isLightboxOpen()) {
      return;
    }
    if (window.history.state && window.history.state.lightbox) {
      window.history.back();
    } else {
      hideLightbox();
    }
  }

  photoBtn.addEventListener("click", openLightbox);
  closeBtn.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  btnPrev.addEventListener("click", function () {
    step(-1);
  });

  btnNext.addEventListener("click", function () {
    step(1);
  });

  // Browser Back button
  window.addEventListener("popstate", function () {
    if (isLightboxOpen() && !(window.history.state && window.history.state.lightbox)) {
      hideLightbox();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowLeft" && works.length > 1) {
      step(-1);
    } else if (event.key === "ArrowRight" && works.length > 1) {
      step(1);
    } else if (event.key === "Tab" && isLightboxOpen()) {
      // keep the focus on the close button while the picture is open
      event.preventDefault();
      closeBtn.focus();
    }
  });

  if (works.length < 2) {
    arrows.hidden = true;
  }

  showImage(current);
})();
