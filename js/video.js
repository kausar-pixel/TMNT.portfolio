// TMNT Portfolio - Video gallery page.
// Shows 9 tiles of different sizes. A tile with a work opens its own page
// (video-item.html). The works are written in js/video-data.js.

(function () {
  "use strict";

  var TOTAL_SLOTS = 9;
  var works = window.VIDEO_WORKS || [];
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
    link.href = "video-item.html?video=" + (index + 1);
    link.setAttribute("aria-label", "Watch: " + work.title);

    // The first frame of the video is used as the preview (muted, not playing).
    var video = document.createElement("video");
    video.src = work.file + "#t=0.1";
    video.muted = true;
    video.preload = "metadata";
    video.setAttribute("playsinline", "");
    video.setAttribute("aria-hidden", "true");
    video.tabIndex = -1;

    var play = document.createElement("span");
    play.className = "tile-play";
    play.setAttribute("aria-hidden", "true");

    var label = document.createElement("span");
    label.className = "tile-label";
    label.textContent = work.title;

    link.appendChild(video);
    link.appendChild(play);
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
