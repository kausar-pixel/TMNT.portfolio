// TMNT Portfolio - Audio list page.
// Shows 9 plaques. A plaque with a work opens its own page (audio-track.html).
// The works themselves are written in js/audio-data.js.

(function () {
  "use strict";

  var TOTAL_SLOTS = 9;
  var tracks = window.AUDIO_TRACKS || [];
  var list = document.getElementById("track-list");

  if (!list) {
    return;
  }

  function addTrack(track, index) {
    var item = document.createElement("li");
    item.className = "track-card";
    item.style.setProperty("--i", index);

    var link = document.createElement("a");
    link.className = "track-btn";
    link.href = "audio-track.html?track=" + (index + 1);
    link.textContent = track.title;

    item.appendChild(link);
    list.appendChild(item);
  }

  function addPlaceholder(index) {
    var item = document.createElement("li");
    item.className = "track-card";
    item.style.setProperty("--i", index);

    var button = document.createElement("button");
    button.type = "button";
    button.className = "track-btn";
    button.disabled = true;
    button.textContent = "Coming soon";

    item.appendChild(button);
    list.appendChild(item);
  }

  for (var i = 0; i < TOTAL_SLOTS; i++) {
    if (i < tracks.length) {
      addTrack(tracks[i], i);
    } else {
      addPlaceholder(i);
    }
  }
})();
