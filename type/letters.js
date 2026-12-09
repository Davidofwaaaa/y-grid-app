(function () {
  var root = document.getElementById("letter-styles");
  if (!root) return;
  var FONTS = { round: "YZY Round", sharp: "YZY Sharp", edged: "YZY Edged" };
  var MIN = 100;
  var MAX = 800;
  var COPY = "Several items available for purchase from March 14 to 16, 2025, including a heavyweight crewneck sweatshirt (CS-01), several collaborations with Harlow Ceramics (HC-01), and tees reading \u201cSunday Market\u201d SM-01 and SM-02).";

  root.querySelectorAll(".copy").forEach(function (node) { node.textContent = COPY; });

  function family(cut) { return '"' + FONTS[cut] + '", monospace'; }

  function applyWeight(node, weight) {
    var extra = Math.max(0, (weight - 400) / 220);
    var slim = weight < 400 ? 0.78 + ((weight - 100) / 300) * 0.22 : 1;
    node.style.webkitTextStroke = extra ? extra + "px currentColor" : "0px transparent";
    node.style.transform = slim === 1 ? "" : "scaleX(" + slim + ")";
  }

  function paintColumn(col) {
    var cut = col.dataset.cut;
    var weight = Number(col.dataset.weight || 400);
    var face = family(cut);
    col.querySelectorAll(".lletter, .lfollow").forEach(function (node) {
      node.style.fontFamily = face;
    });
    col.querySelectorAll(".lfollow").forEach(function (node) { applyWeight(node, weight); });
    var letter = col.querySelector(".lletter");
    applyWeight(letter, weight);
    draw(col);
    placeCaret(col);
  }

  function draw(col) {
    var canvas = col.querySelector(".lbuild");
    var ctx = canvas.getContext("2d");
    var w = canvas.width;
    var h = canvas.height;
    var ch = (col.querySelector(".lletter").textContent || "Y").trim().slice(-1).toUpperCase() || "Y";
    var weight = Number(col.dataset.weight || 400);
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.font = "400px " + family(col.dataset.cut);
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.lineJoin = "round";
    ctx.fillStyle = "#e6e6e6";
    ctx.strokeStyle = "#e6e6e6";
    var x = w / 2;
    var y = 470;
    var grow = Math.max(0, (weight - 400) / 400) * 36;
    var slim = weight < 400 ? 0.72 + ((weight - 100) / 300) * 0.28 : 1;
    ctx.translate(x, y);
    ctx.scale(slim, slim);
    ctx.translate(-x, -y);
    if (grow) {
      ctx.lineWidth = grow;
      ctx.strokeText(ch, x, y);
    }
    ctx.fillText(ch, x, y);
    ctx.restore();
    if (!root.classList.contains("is-build")) return;
    var img = ctx.getImageData(0, 0, w, h).data;
    var rows = new Array(h);
    var cols = new Array(w);
    var top = h, bottom = 0, left = w, right = 0;
    for (var yy = 0; yy < h; yy++) {
      var count = 0;
      for (var xx = 0; xx < w; xx += 2) {
        if (img[((yy * w + xx) * 4) + 3] > 24) {
          count++;
          if (xx < left) left = xx;
          if (xx > right) right = xx;
          if (yy < top) top = yy;
          if (yy > bottom) bottom = yy;
        }
      }
      rows[yy] = count;
    }
    for (var xx2 = 0; xx2 < w; xx2++) {
      var count2 = 0;
      for (var yy2 = 0; yy2 < h; yy2 += 2) {
        if (img[((yy2 * w + xx2) * 4) + 3] > 24) count2++;
      }
      cols[xx2] = count2;
    }
    if (right <= left) return;
    ctx.strokeStyle = "#c6c6c6";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#9a9a9a";
    ctx.font = "11px 'YZY Mono UI', monospace";
    function hline(py) {
      ctx.beginPath();
      ctx.moveTo(Math.max(8, left - 28), py + 0.5);
      ctx.lineTo(Math.min(w - 8, right + 28), py + 0.5);
      ctx.stroke();
    }
    function vline(px) {
      ctx.beginPath();
      ctx.moveTo(px + 0.5, Math.max(8, top - 18));
      ctx.lineTo(px + 0.5, Math.min(h - 8, bottom + 18));
      ctx.stroke();
    }
    hline(top);
    hline(bottom);
    vline(left);
    vline(right);
    peaks(rows, top, bottom, 3).forEach(hline);
    peaks(cols, left, right, 3).forEach(vline);
    var round = col.dataset.cut === "round";
    [[left, top], [right, top], [left, bottom], [right, bottom]].forEach(function (pt) {
      if (round) {
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], 7, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillText("90", pt[0] + 10, pt[1] - 6);
      } else {
        ctx.strokeRect(pt[0] - 6, pt[1] - 6, 12, 12);
      }
    });
  }

  function peaks(series, start, end, limit) {
    var found = [];
    for (var i = start + 4; i < end - 4; i++) {
      var delta = Math.abs((series[i + 3] || 0) - (series[i - 3] || 0));
      if (delta > 8) found.push({ i: i, delta: delta });
    }
    found.sort(function (a, b) { return b.delta - a.delta; });
    var picked = [];
    found.forEach(function (item) {
      if (picked.length >= limit) return;
      if (picked.every(function (n) { return Math.abs(n - item.i) > 28; })) picked.push(item.i);
    });
    return picked;
  }

  function placeCaret(col) {
    var letter = col.querySelector(".lletter");
    var caret = col.querySelector(".lcaret");
    var range = document.createRange();
    range.selectNodeContents(letter);
    range.collapse(false);
    var rects = range.getClientRects();
    var box = letter.getBoundingClientRect();
    var scale = box.width / letter.offsetWidth || 1;
    var left = letter.offsetWidth * 0.62;
    var top = letter.offsetHeight * 0.18;
    if (rects.length) {
      left = (rects[0].right - box.left) / scale;
      top = (rects[0].top - box.top) / scale;
    }
    caret.style.left = (left + 8) + "px";
    caret.style.top = top + "px";
  }

  root.querySelectorAll(".lcol").forEach(function (col) {
    col.dataset.weight = "400";
    var cuts = col.querySelector(".lcuts");
    ["round", "sharp", "edged"].forEach(function (cut) {
      var button = document.createElement("button");
      button.type = "button";
      button.dataset.cut = cut;
      button.textContent = { round: "Rounded", sharp: "Sharp", edged: "Edged" }[cut];
      if (cut === col.dataset.cut) button.className = "is-on";
      cuts.appendChild(button);
    });
    cuts.addEventListener("click", function (event) {
      var button = event.target.closest("button");
      if (!button) return;
      col.dataset.cut = button.dataset.cut;
      cuts.querySelectorAll("button").forEach(function (item) {
        item.classList.toggle("is-on", item === button);
      });
      paintColumn(col);
    });
    var line = col.querySelector(".lweight .line");
    var thumb = line.querySelector("i");
    var num = col.querySelector(".num");
    function setWeight(value) {
      col.dataset.weight = String(Math.round(value));
      thumb.style.left = ((value - MIN) / (MAX - MIN) * 100) + "%";
      num.textContent = String(Math.round(value));
      paintColumn(col);
    }
    function fromEvent(event) {
      var rect = line.getBoundingClientRect();
      var ratio = rect.width ? (event.clientX - rect.left) / rect.width : 0;
      setWeight(Math.max(MIN, Math.min(MAX, MIN + Math.max(0, Math.min(1, ratio)) * (MAX - MIN))));
    }
    line.addEventListener("pointerdown", function (event) {
      line.setPointerCapture(event.pointerId);
      fromEvent(event);
    });
    line.addEventListener("pointermove", function (event) {
      if (line.hasPointerCapture(event.pointerId)) fromEvent(event);
    });
    setWeight(400);
    var letter = col.querySelector(".lletter");
    letter.addEventListener("input", function () {
      var next = letter.textContent.replace(/\s/g, "").slice(-1).toUpperCase();
      letter.textContent = next || col.dataset.letter;
      placeCaret(col);
      draw(col);
    });
    letter.addEventListener("focus", function () { placeCaret(col); });
    letter.addEventListener("keyup", function () { placeCaret(col); });
  });

  root.querySelectorAll(".modes button").forEach(function (button) {
    button.addEventListener("click", function () {
      var build = button.dataset.mode === "construction";
      root.classList.toggle("is-build", build);
      root.querySelectorAll(".modes button").forEach(function (item) {
        item.classList.toggle("is-on", item === button);
      });
      root.querySelectorAll(".lletter").forEach(function (letter) {
        letter.contentEditable = build ? "false" : "true";
        if (build) letter.blur();
      });
      root.querySelectorAll(".lcol").forEach(draw);
    });
  });

  document.fonts.ready.then(function () {
    root.querySelectorAll(".lcol").forEach(paintColumn);
  });
})();
