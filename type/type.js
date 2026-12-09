(function () {
  var MIN = 100;
  var MAX = 800;
  var TRACK = 127.8937;
  var marks = { yeezy: "YEEZY", yzy: "Y Z Y", yy: "Y   Y" };
  var mark = "yeezy";
  var kerning = 400;
  var weight = 400;
  var auto = { kerning: true, weight: true };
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
    var scale = Math.min(size.width / 1728, size.height / 1117);
    var view = document.querySelector(".viewport");
    view.style.left = size.left + "px";
    view.style.top = size.top + "px";
    view.style.width = size.width + "px";
    view.style.height = size.height + "px";
    board.style.transform = "scale(" + scale + ")";
    board.style.left = ((size.width - 1728 * scale) / 2) + "px";
    board.style.top = ((size.height - 1117 * scale) / 2) + "px";
  }

  function clamp(value) {
    return Math.max(MIN, Math.min(MAX, value));
  }

  function paint() {
    var spacing = (kerning / 400) * TRACK;
    specimen.textContent = marks[mark];
    specimen.style.fontVariationSettings = '"wght" ' + weight;
    specimen.style.letterSpacing = spacing + "px";
    specimen.style.marginRight = (-spacing) + "px";
    kerningTrack.querySelector(".thumb").style.left = ((kerning - MIN) / (MAX - MIN) * 100) + "%";
    weightTrack.querySelector(".thumb").style.left = ((weight - MIN) / (MAX - MIN) * 100) + "%";
    kerningTrack.setAttribute("aria-valuenow", String(Math.round(kerning)));
    weightTrack.setAttribute("aria-valuenow", String(Math.round(weight)));
    document.getElementById("kerning-value").textContent = String(Math.round(kerning));
    document.getElementById("weight-value").textContent = String(Math.round(weight));
  }

  function fromPointer(track, event) {
    var rect = track.getBoundingClientRect();
    var ratio = rect.width ? (event.clientX - rect.left) / rect.width : 0;
    return clamp(MIN + Math.max(0, Math.min(1, ratio)) * (MAX - MIN));
  }

  function drag(track, key, event) {
    auto[key] = false;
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
      auto[key] = false;
      var next = (key === "kerning" ? kerning : weight) + (event.key === "ArrowRight" ? step : -step);
      if (key === "kerning") kerning = clamp(next);
      else weight = clamp(next);
      paint();
    });
  }

  document.querySelectorAll(".pills button").forEach(function (button) {
    button.addEventListener("click", function () {
      mark = button.dataset.mark;
      document.querySelectorAll(".pills button").forEach(function (item) {
        item.classList.toggle("is-on", item === button);
      });
      paint();
    });
  });

  document.querySelectorAll(".theme").forEach(function (button) {
    button.addEventListener("click", function () {
      var theme = button.dataset.theme;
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

  var started = performance.now();
  var lastFrame = 0;
  function tick(now) {
    lastFrame = now;
    var t = (now - started) / 1000;
    if (auto.weight) weight = clamp(450 + Math.sin(t * Math.PI * 2 / 5.2) * 350);
    if (auto.kerning) kerning = clamp(400 + Math.sin(t * Math.PI * 2 / 7.4 + 1.2) * 280);
    if (auto.weight || auto.kerning) paint();
  }
  function loop(now) {
    tick(now);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  setInterval(function () {
    if (performance.now() - lastFrame > 80) tick(performance.now());
  }, 50);
})();
