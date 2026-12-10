(function () {
  var MIN = 100;
  var MAX = 800;
  var TRACK = 127.8937;
  var marks = { yeezy: "YEEZY", yzy: "Y Z Y", yy: "Y   Y" };
  var mark = "yeezy";
  var kerning = 400;
  var weight = 400;
  var board = document.getElementById("board");
  var specimen = document.getElementById("specimen");
  var kerningTrack = document.getElementById("kerning");
  var weightTrack = document.getElementById("weight");

  function viewSize() {
    var vv = window.visualViewport;
    if (!vv) return { width: window.innerWidth, height: window.innerHeight, left: 0, top: 0 };
    return { width: vv.width, height: vv.height, left: vv.offsetLeft, top: vv.offsetTop };
  }

  function fit() {
    var size = viewSize();
    var view = document.querySelector(".viewport");
    view.style.left = size.left + "px";
    view.style.top = size.top + "px";
    view.style.width = size.width + "px";
    view.style.height = size.height + "px";
    paint();
  }

  function clamp(value) {
    return Math.max(MIN, Math.min(MAX, value));
  }

  function words() {
    return [].slice.call(specimen.querySelectorAll(".word"));
  }

  function styleWord(word, spacing, size) {
    word.style.fontWeight = weight;
    word.style.fontSize = size + "px";
    word.style.fontVariationSettings = '"wght" ' + weight;
    word.style.letterSpacing = spacing + "px";
    word.style.marginRight = (-spacing) + "px";
    if (narrow()) word.style.lineHeight = (size * (59.275 / 57.158)) + "px";
  }

  function narrow() {
    var width = window.visualViewport ? window.visualViewport.width : window.innerWidth;
    return width <= 760;
  }

  function fitType() {
    if (narrow()) {
      var shown = specimen.querySelector(".word.is-on");
      var text = shown ? shown.textContent || "" : "";
      var gaps = Math.max(1, text.length - 1);
      var base = 57.158;
      words().forEach(function (word) { styleWord(word, 0, base); });
      var natural = shown ? shown.offsetWidth : base;
      var target = Math.max(1, board.clientWidth - 28);
      var share = natural < target
        ? (target - natural) / target
        : 0;
      var gapShare = Math.min(0.82, Math.max(0, (kerning / 400) * share));
      if (natural >= target) gapShare = Math.min(0.82, Math.max(0, (kerning / 400 - 1) / (kerning / 400)));
      var glyphWidth = target * (1 - gapShare);
      var size = natural ? base * glyphWidth / natural : base;
      var spacing = (target - glyphWidth) / gaps;
      words().forEach(function (word) { styleWord(word, spacing, size); });
      return;
    }
    var spacing = (kerning / 400) * TRACK;
    var size = 137.564;
    words().forEach(function (word) { styleWord(word, spacing, size); });
    var shownDesk = specimen.querySelector(".word.is-on");
    var available = board.clientWidth - 48;
    if (shownDesk && shownDesk.offsetWidth > available && shownDesk.offsetWidth > 0) {
      var scale = available / shownDesk.offsetWidth;
      words().forEach(function (word) { styleWord(word, spacing * scale, size * scale); });
    }
  }

  function paint() {
    fitType();
    var kernRatio = (kerning - MIN) / (MAX - MIN);
    var weightRatio = (weight - MIN) / (MAX - MIN);
    kerningTrack.querySelector(".thumb").style.left = (kernRatio * 100) + "%";
    weightTrack.querySelector(".thumb").style.left = (weightRatio * 100) + "%";
    kerningTrack.style.setProperty("--fill", (kernRatio * 100) + "%");
    weightTrack.style.setProperty("--fill", (weightRatio * 100) + "%");
    kerningTrack.setAttribute("aria-valuenow", String(Math.round(kerning)));
    weightTrack.setAttribute("aria-valuenow", String(Math.round(weight)));
    document.getElementById("kerning-value").textContent = String(Math.round(kerning));
    document.getElementById("weight-value").textContent = String(Math.round(weight));
  }

  function fromPointer(track, event) {
    var rect = track.getBoundingClientRect();
    var ratio = rect.width ? (event.clientX - rect.left) / rect.width : 0;
    ratio = Math.max(0, Math.min(1, ratio));
    return clamp(MIN + ratio * (MAX - MIN));
  }

  function drag(track, key, event) {
    if (key === "kerning") kerning = fromPointer(track, event);
    else weight = fromPointer(track, event);
    paint();
  }

  function bind(track, key) {
    function down(event) {
      if (event.button != null && event.button !== 0) return;
      track.setPointerCapture(event.pointerId);
      drag(track, key, event);
    }
    track.addEventListener("pointerdown", down);
    track.addEventListener("pointermove", function (event) {
      if (!track.hasPointerCapture(event.pointerId)) return;
      drag(track, key, event);
    });
    track.addEventListener("keydown", function (event) {
      var step = event.shiftKey ? 50 : 10;
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      var next = (key === "kerning" ? kerning : weight) + (event.key === "ArrowRight" ? step : -step);
      if (key === "kerning") kerning = clamp(next);
      else weight = clamp(next);
      paint();
    });
  }

  document.querySelectorAll(".pills button").forEach(function (button) {
    button.addEventListener("click", function () {
      if (button.dataset.mark === mark) return;
      mark = button.dataset.mark;
      document.querySelectorAll(".pills button").forEach(function (item) {
        item.classList.toggle("is-on", item === button);
      });
      var shown = specimen.querySelector(".word.is-on");
      var next = specimen.querySelector(".word:not(.is-on)");
      next.textContent = marks[mark];
      styleWord(next, parseFloat(shown.style.letterSpacing), parseFloat(shown.style.fontSize));
      next.classList.add("is-on");
      shown.classList.remove("is-on");
    });
  });

  document.querySelectorAll(".theme").forEach(function (button) {
    button.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      var theme = button.classList.contains("is-dark") ? (current === "light" ? "dark" : "light") : "light";
      document.documentElement.classList.toggle("theme-fade", current === "light" && theme === "dark");
      document.documentElement.setAttribute("data-theme", theme);
      try { localStorage.setItem("yzy-type-theme", theme); } catch (err) {}
    });
  });

  try {
    var saved = localStorage.getItem("yzy-type-theme");
    if (saved === "dark" || saved === "light") document.documentElement.setAttribute("data-theme", saved);
  } catch (err) {}

  bind(kerningTrack, "kerning");
  bind(weightTrack, "weight");
  paint();
  fit();
  window.addEventListener("resize", fit);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", fit);
    window.visualViewport.addEventListener("scroll", fit);
  }
})();
