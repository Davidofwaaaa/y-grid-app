(function () {
  var COPY = "Several items available for purchase from March 14 to 16, 2025, including a heavyweight crewneck sweatshirt (CS-01), several collaborations with Harlow Ceramics (HC-01), and tees reading \u201cSunday Market\u201d SM-01 and SM-02).";
  var MIN = 100;
  var MAX = 800;
  document.querySelectorAll(".copy").forEach(function (node) { node.textContent = COPY; });

  var groups = {
    "A–M": "ABCDEFGHIJKLM",
    "N–Z": "NOPQRSTUVWXYZ",
    Figures: "0123456789",
    Punctuation: ".,:;·…-/’”“„¶",
    Operators: "+−=",
    Currency: "$€¥"
  };
  var overview = document.getElementById("overview");
  function cells(chars) {
    var row = document.createElement("div");
    row.className = "row";
    chars.split("").forEach(function (ch) {
      var cell = document.createElement("div");
      cell.className = "cell";
      var glyph = document.createElement("b");
      glyph.textContent = ch === " " ? "" : ch;
      var code = document.createElement("span");
      var hex = ch.codePointAt(0).toString(16).toUpperCase();
      code.textContent = "U+" + ("0000" + hex).slice(-4);
      cell.appendChild(glyph);
      cell.appendChild(code);
      row.appendChild(cell);
    });
    return row;
  }
  [
    ["Uppercase", "ABCDEFGHIJKLM"],
    ["", "NOPQRSTUVWXYZ"],
    ["Figures", "0123456789"],
    ["Punctuation", ".,:;·…-/’”“„¶"],
    ["Operators", "+−="],
    ["Currency", "$€¥"],
    ["Unicode", "K;·"]
  ].forEach(function (item) {
    var block = document.createElement("div");
    block.style.marginBottom = "28px";
    if (item[0]) {
      var label = document.createElement("p");
      label.className = "glyph-label";
      label.textContent = item[0];
      block.appendChild(label);
    }
    block.appendChild(cells(item[1]));
    overview.appendChild(block);
  });

  document.querySelectorAll(".cuts").forEach(function (group) {
    ["round", "sharp", "edged"].forEach(function (cut) {
      var button = document.createElement("button");
      button.type = "button";
      button.dataset.cut = cut;
      button.textContent = { round: "Rounded", sharp: "Sharp", edged: "Edged" }[cut];
      if (cut === "round") button.className = "is-on";
      group.appendChild(button);
    });
    group.addEventListener("click", function (event) {
      var button = event.target.closest("button");
      if (!button) return;
      var section = document.getElementById(group.dataset.for);
      if (group.dataset.for === "editor") section = document.getElementById("editor");
      section.dataset.cut = button.dataset.cut;
      if (group.dataset.for === "editor") section.dataset.cut = button.dataset.cut;
      group.querySelectorAll("button").forEach(function (item) {
        item.classList.toggle("is-on", item === button);
      });
    });
  });

  document.getElementById("editor").dataset.cut = "round";
  ["YZY Round", "YZY Sharp", "YZY Edged"].forEach(function (name) {
    document.fonts.load('80px "' + name + '"');
  });

  function bindSlider(slider) {
    var line = slider.querySelector(".line");
    var thumb = line.querySelector("i");
    var num = slider.querySelector(".num");
    var value = 400;
    var target = document.getElementById(slider.dataset.for);
    function paint() {
      thumb.style.left = ((value - MIN) / (MAX - MIN) * 100) + "%";
      num.textContent = String(Math.round(value));
      var extra = Math.round((value - 400) * 0.12 * 100) / 100;
      if (slider.dataset.for === "editor") {
        target.style.letterSpacing = extra + "px";
        placeCaret();
      } else {
        target.querySelectorAll(".sample").forEach(function (node) {
          var base = parseFloat(node.dataset.base || node.style.letterSpacing || "0");
          if (!node.dataset.base) node.dataset.base = String(base);
          node.style.letterSpacing = (base + extra) + "px";
        });
      }
    }
    function setFrom(event) {
      var rect = line.getBoundingClientRect();
      var ratio = rect.width ? (event.clientX - rect.left) / rect.width : 0;
      value = Math.max(MIN, Math.min(MAX, MIN + Math.max(0, Math.min(1, ratio)) * (MAX - MIN)));
      paint();
    }
    line.addEventListener("pointerdown", function (event) {
      line.setPointerCapture(event.pointerId);
      setFrom(event);
    });
    line.addEventListener("pointermove", function (event) {
      if (line.hasPointerCapture(event.pointerId)) setFrom(event);
    });
    paint();
  }
  document.querySelectorAll(".space").forEach(bindSlider);

  var editor = document.getElementById("editor");
  var caret = document.getElementById("caret");
  function placeCaret() {
    var sel = window.getSelection();
    var box = editor.getBoundingClientRect();
    var scale = box.width / editor.offsetWidth || 1;
    var left = editor.offsetWidth;
    var top = 0;
    if (sel && sel.rangeCount && editor.contains(sel.anchorNode)) {
      var range = sel.getRangeAt(0).cloneRange();
      range.collapse(false);
      var rects = range.getClientRects();
      if (rects.length) {
        left = (rects[0].left - box.left) / scale;
        top = (rects[0].top - box.top) / scale;
      }
    }
    caret.style.left = (editor.offsetLeft + left) + "px";
    caret.style.top = (editor.offsetTop + top - 16) + "px";
  }
  editor.addEventListener("keyup", placeCaret);
  editor.addEventListener("mouseup", placeCaret);
  editor.addEventListener("input", placeCaret);
  editor.addEventListener("focus", placeCaret);
  document.addEventListener("selectionchange", function () {
    if (document.activeElement === editor) placeCaret();
  });

  document.querySelectorAll(".theme").forEach(function (button) {
    button.addEventListener("click", function () {
      document.documentElement.setAttribute("data-theme", button.dataset.theme);
      try { localStorage.setItem("yzy-type-theme", button.dataset.theme); } catch (err) {}
    });
  });
  try {
    var saved = localStorage.getItem("yzy-type-theme");
    if (saved === "dark" || saved === "light") document.documentElement.setAttribute("data-theme", saved);
  } catch (err) {}

  var wrap = document.getElementById("wrap");
  var sheet = document.getElementById("sheet");
  function fit() {
    var scale = Math.min(1, window.innerWidth / 1728);
    sheet.style.transform = "scale(" + scale + ")";
    wrap.style.width = (1728 * scale) + "px";
    wrap.style.height = (8210 * scale) + "px";
  }
  window.addEventListener("resize", fit);
  fit();
})();
