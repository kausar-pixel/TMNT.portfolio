// TMNT Portfolio - Audio page.
// To add a track: upload the .mp3 to assets/audio/ and copy one block below.

(function () {
  "use strict";

  // ---------------------------------------------------------
  // TRACK LIST. Add every audio work here, one block per track.
  // Example (remove the // at the start of each line to use it):
  //
  // {
  //   file: "assets/audio/audio-01.mp3",
  //   title: "Title of the work",
  //   concept: "What the work communicates or demonstrates.",
  //   tools: "Software and main techniques used.",
  //   work: "What exactly was created, edited or improved.",
  //   author: "Student name and responsibilities"
  // },
  // ---------------------------------------------------------
  var TRACKS = [

  ];

  var list = document.getElementById("track-list");
  var emptyMessage = document.getElementById("empty-message");

  if (!list) {
    return;
  }

  if (TRACKS.length === 0) {
    emptyMessage.hidden = false;
    return;
  }

  function addRow(dl, label, text) {
    var dt = document.createElement("dt");
    dt.textContent = label;
    var dd = document.createElement("dd");
    dd.textContent = text;
    dl.appendChild(dt);
    dl.appendChild(dd);
  }

  TRACKS.forEach(function (track, index) {
    var id = "track-" + (index + 1);

    var item = document.createElement("li");
    item.className = "track-card";
    item.style.setProperty("--i", index);

    var button = document.createElement("button");
    button.type = "button";
    button.className = "track-btn";
    button.id = id + "-btn";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", id + "-panel");
    button.textContent = track.title;

    var panel = document.createElement("div");
    panel.className = "track-panel";
    panel.id = id + "-panel";
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-labelledby", id + "-btn");

    var inner = document.createElement("div");
    inner.className = "track-panel-inner";

    var audio = document.createElement("audio");
    audio.controls = true;
    audio.preload = "none";
    audio.src = track.file;
    audio.setAttribute("aria-label", "Audio player: " + track.title);

    var details = document.createElement("dl");
    details.className = "track-details";
    addRow(details, "Concept", track.concept);
    addRow(details, "Tools and techniques", track.tools);
    addRow(details, "Work performed", track.work);
    addRow(details, "Author", track.author);

    inner.appendChild(audio);
    inner.appendChild(details);
    panel.appendChild(inner);
    item.appendChild(button);
    item.appendChild(panel);
    list.appendChild(item);

    button.addEventListener("click", function () {
      var open = item.classList.toggle("is-open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
      if (!open) {
        audio.pause();
      }
    });
  });

  // Only one track plays at a time.
  document.addEventListener("play", function (event) {
    var players = list.querySelectorAll("audio");
    players.forEach(function (player) {
      if (player !== event.target) {
        player.pause();
      }
    });
  }, true);
})();
