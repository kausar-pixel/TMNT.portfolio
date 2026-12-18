// TMNT Portfolio - single audio track page.
// The track is chosen by the address: audio-track.html?track=1
// The texts come from js/audio-data.js.

(function () {
  "use strict";

  var tracks = window.AUDIO_TRACKS || [];

  var page = document.getElementById("track-page");
  var notFound = document.getElementById("not-found");
  var card = document.getElementById("player-card");
  var audio = document.getElementById("audio");
  var seek = document.getElementById("seek");
  var btnPlay = document.getElementById("btn-play");
  var btnPrev = document.getElementById("btn-prev");
  var btnNext = document.getElementById("btn-next");
  var timeCurrent = document.getElementById("time-current");
  var timeTotal = document.getElementById("time-total");
  var status = document.getElementById("player-status");

  var params = new URLSearchParams(window.location.search);
  var current = parseInt(params.get("track"), 10) - 1;

  if (isNaN(current) || current < 0 || current >= tracks.length) {
    page.hidden = true;
    notFound.hidden = false;
    return;
  }

  function formatTime(seconds) {
    if (!isFinite(seconds)) {
      return "0:00";
    }
    var m = Math.floor(seconds / 60);
    var s = Math.floor(seconds % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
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

  function setPlaying(isPlaying) {
    card.classList.toggle("is-playing", isPlaying);
    btnPlay.setAttribute("aria-label", isPlaying ? "Pause" : "Play");
  }

  function loadTrack(index, autoplay) {
    var track = tracks[index];
    current = index;

    document.title = "TMNT Portfolio | " + track.title;
    document.getElementById("player-title").textContent = track.title;
    document.getElementById("player-number").textContent =
      (index + 1 < 10 ? "0" : "") + (index + 1);

    setText("info-author", track.author);
    setText("info-tools", track.tools);
    setText("info-concept", track.concept);
    setText("info-work", track.work);

    status.textContent = "";
    seek.disabled = true;
    seek.value = 0;
    timeCurrent.textContent = "0:00";
    timeTotal.textContent = "0:00";

    audio.src = track.file;
    audio.load();

    btnPrev.disabled = index === 0;
    btnNext.disabled = index === tracks.length - 1;

    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", "?track=" + (index + 1));
    }

    if (autoplay) {
      var promise = audio.play();
      if (promise && promise.catch) {
        promise.catch(function () {
          setPlaying(false);
        });
      }
    } else {
      setPlaying(false);
    }
  }

  btnPlay.addEventListener("click", function () {
    if (audio.paused) {
      var promise = audio.play();
      if (promise && promise.catch) {
        promise.catch(function () {
          status.textContent = "The audio could not be played.";
        });
      }
    } else {
      audio.pause();
    }
  });

  btnPrev.addEventListener("click", function () {
    if (current > 0) {
      loadTrack(current - 1, !audio.paused);
    }
  });

  btnNext.addEventListener("click", function () {
    if (current < tracks.length - 1) {
      loadTrack(current + 1, !audio.paused);
    }
  });

  seek.addEventListener("input", function () {
    audio.currentTime = parseFloat(seek.value);
  });

  audio.addEventListener("play", function () {
    setPlaying(true);
  });

  audio.addEventListener("pause", function () {
    setPlaying(false);
  });

  audio.addEventListener("ended", function () {
    setPlaying(false);
    audio.currentTime = 0;
  });

  audio.addEventListener("loadedmetadata", function () {
    seek.max = audio.duration;
    seek.disabled = false;
    timeTotal.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("timeupdate", function () {
    seek.value = audio.currentTime;
    timeCurrent.textContent = formatTime(audio.currentTime);
  });

  audio.addEventListener("error", function () {
    status.textContent = "The audio file could not be loaded.";
    seek.disabled = true;
  });

  loadTrack(current, false);
})();
