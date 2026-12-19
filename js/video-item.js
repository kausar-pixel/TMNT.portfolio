// TMNT Portfolio - page of one video.
// The video is chosen by the address: video-item.html?video=1
// The texts come from js/video-data.js.
// The player is the browser player: play, pause, volume, full screen.

(function () {
  "use strict";

  var works = window.VIDEO_WORKS || [];

  var page = document.getElementById("item-page");
  var notFound = document.getElementById("not-found");
  var video = document.getElementById("video");
  var btnPrev = document.getElementById("btn-prev");
  var btnNext = document.getElementById("btn-next");
  var arrows = document.getElementById("item-arrows");
  var status = document.getElementById("video-status");
  var HINT = "Use the player buttons to play, pause or watch in full screen.";

  var params = new URLSearchParams(window.location.search);
  var current = parseInt(params.get("video"), 10) - 1;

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

  // Sources and credits: plain text, links become clickable.
  function setCredits(text) {
    var block = document.getElementById("credits-block");
    var el = document.getElementById("info-credits");
    el.textContent = "";

    if (!text || String(text).trim() === "") {
      block.hidden = true;
      return;
    }

    block.hidden = false;
    String(text).split(/(https?:\/\/[^\s]+)/g).forEach(function (part) {
      if (/^https?:\/\//.test(part)) {
        var url = part.replace(/[.,;)]+$/, "");
        var tail = part.slice(url.length);

        var link = document.createElement("a");
        link.className = "text-link";
        link.href = url;
        link.textContent = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        el.appendChild(link);

        if (tail) {
          el.appendChild(document.createTextNode(tail));
        }
      } else if (part) {
        el.appendChild(document.createTextNode(part));
      }
    });
  }

  function showVideo(index) {
    var work = works[index];
    current = index;

    document.title = "TMNT Portfolio | " + work.title;
    document.getElementById("item-title").textContent = work.title;

    status.textContent = HINT;
    video.pause();
    video.src = work.file + "#t=0.1";
    video.setAttribute("aria-label", "Video: " + work.title);
    video.load();

    setText("info-author", work.author);
    setText("info-tools", work.tools);
    setText("info-concept", work.concept);
    setText("info-work", work.work);
    setCredits(work.credits);

    if (window.history && window.history.replaceState) {
      window.history.replaceState(window.history.state, "", "?video=" + (index + 1));
    }
  }

  function step(direction) {
    showVideo((current + direction + works.length) % works.length);
  }

  video.addEventListener("error", function () {
    status.textContent =
      "This video file could not be loaded. Check the file name and that it is an MP4 (H.264).";
  });

  btnPrev.addEventListener("click", function () {
    step(-1);
  });

  btnNext.addEventListener("click", function () {
    step(1);
  });

  if (works.length < 2) {
    arrows.hidden = true;
  }

  showVideo(current);
})();
