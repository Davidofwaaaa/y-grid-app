(function () {
  var COPY = "Several items available for purchase from March 14 to 16, 2025, including a heavyweight crewneck sweatshirt (CS-01), several collaborations with Harlow Ceramics (HC-01), and tees reading \u201cSunday Market\u201d SM-01 and SM-02).";
  var MIN = 100;
  var MAX = 800;
  document.querySelectorAll(".copy").forEach(function (node) { node.textContent = COPY; });

  var overview = document.getElementById("overview");
  function glyphGroup(spec) {
    var block = document.createElement("div");
    block.style.position = "absolute";
    block.style.left = spec.left + "px";
    block.style.top = spec.top + "px";
    var label = document.createElement("p");
    label.className = "glyph-label";
    label.textContent = spec.label;
    block.appendChild(label);
    var chars = Array.from(spec.chars);
    chars.forEach(function (ch, index) {
      var cell = document.createElement("div");
      cell.className = "cell";
      cell.style.position = "absolute";
      cell.style.left = ((index % spec.cols) * 85.84) + "px";
      cell.style.top = (32.19 + Math.floor(index / spec.cols) * 83.25) + "px";
      var glyph = document.createElement("b");
      if (ch === " ") {
        glyph.textContent = "SPACE";
        glyph.className = "is-space";
      } else {
        glyph.textContent = ch;
      }
      var code = document.createElement("span");
      var hex = ch.codePointAt(0).toString(16).toUpperCase();
      code.textContent = "U+" + ("0000" + hex).slice(-4);
      cell.appendChild(glyph);
      cell.appendChild(code);
      block.appendChild(cell);
    });
    overview.appendChild(block);
  }
  [
    { label: "Uppercase", top: 6600.75, left: 310.18, cols: 13, chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" },
    { label: "Figures", top: 6852.31, left: 310.18, cols: 13, chars: "0123456789" },
    { label: "Punctuation", top: 7025.16, left: 310.18, cols: 13, chars: ".,:;·…-/’”“„¶" },
    { label: "Operators", top: 7189.08, left: 310.18, cols: 13, chars: "+−=" },
    { label: "Currency", top: 7189.08, left: 653.55, cols: 13, chars: "$€¥" },
    { label: "Spacing", top: 7189.08, left: 996.92, cols: 13, chars: " " },
    { label: "Unicode equivalents", top: 7189.08, left: 1168.61, cols: 13, chars: "K;·" }
  ].forEach(glyphGroup);
  [
    ["male-code", "BX-01\nHD-03\nLS-03\nPT-04\nPT-05\nSH-01\nSK-01\nSP-06\nTS-03\nTT-06\nWB-01"],
    ["male-item", "Boxer shorts\nHoodie\nLong-sleeve\nTrousers\nTrousers\nShorts\nSocks\nSweatpants\nT-shirt\nTank top\nWindbreaker"],
    ["female-code", "BD-03\nBD-04\nBD-10\nBR-09\nHB-01\nHL-03\nKP-01\nKS-01\nLG-01\nLG-04\nLG-13\nLG-14\nSH-06\nTS-04\nTT-02\nTT-04\nWJ-02"],
    ["female-item", "Bodysuit\nBodysuit\nBodysuit\nBra\nHandbag\nHeels\nMowalola Kitty Panty\nMowalola Kitty Short\nLeggings\nLeggings\nLeggings\nLeggings\nShorts\nT-shirt\nTank top\nTank top\nJacket"],
    ["shared-code", "800S\nAB-01\nBP-01\nBP-02\nSG-03\nYS-01\nYS-02"],
    ["shared-item", "Sneakers\nAlpha Boots\nBackpack\nBackpack\nSunglasses\nSlides\nSlides"]
  ].forEach(function (row) {
    document.getElementById(row[0]).textContent = row[1];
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
        if (caret) placeCaret();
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
    var range = document.createRange();
    if (sel && sel.rangeCount && editor.contains(sel.anchorNode)) {
      range = sel.getRangeAt(0).cloneRange();
      range.collapse(false);
    } else {
      range.selectNodeContents(editor);
      range.collapse(false);
    }
    var rects = range.getClientRects();
    var left = editor.offsetWidth;
    var top = 0;
    var height = editor.offsetHeight || 90;
    if (rects.length) {
      left = (rects[0].left - box.left) / scale;
      top = (rects[0].top - box.top) / scale;
      height = rects[0].height / scale;
    }
    caret.style.left = (editor.offsetLeft + left + 6) + "px";
    caret.style.top = (editor.offsetTop + top + height / 2 - caret.offsetHeight / 2) + "px";
  }
  var limit = "JUNE 8, 1977".length;
  function editorText() {
    return (editor.textContent || "").replace(/\n/g, "");
  }
  function selectedCount() {
    var sel = window.getSelection();
    if (!sel || !sel.rangeCount || !editor.contains(sel.anchorNode)) return 0;
    return sel.toString().replace(/\n/g, "").length;
  }
  function putCaretAtEnd() {
    var range = document.createRange();
    range.selectNodeContents(editor);
    range.collapse(false);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }
  editor.addEventListener("beforeinput", function (event) {
    if (event.inputType === "insertParagraph" || event.inputType === "insertLineBreak") {
      event.preventDefault();
      return;
    }
    if (event.inputType.indexOf("insert") !== 0) return;
    var room = limit - (editorText().length - selectedCount());
    if (room <= 0) event.preventDefault();
  });
  editor.addEventListener("input", function () {
    var text = editorText();
    if (text.length > limit || text !== editor.textContent) {
      editor.textContent = text.slice(0, limit);
      putCaretAtEnd();
    }
    placeCaret();
  });
  editor.addEventListener("keyup", placeCaret);
  editor.addEventListener("mouseup", placeCaret);
  editor.addEventListener("focus", placeCaret);
  document.addEventListener("selectionchange", function () {
    if (document.activeElement === editor) placeCaret();
  });
  placeCaret();
  window.addEventListener("load", placeCaret);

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

  var wrap = document.getElementById("wrap");
  var sheet = document.getElementById("sheet");
  function fit() {
    var width = window.visualViewport ? window.visualViewport.width : window.innerWidth;
    var diagram = document.getElementById("diagram");
    if (width <= 760) {
      sheet.style.transform = "none";
      wrap.style.width = "100%";
      wrap.style.height = "auto";
      if (diagram) {
        var diagramScale = Math.max(0.2, (width - 24) / 1296);
        diagram.style.transform = "scale(" + diagramScale + ")";
        diagram.style.transformOrigin = "top left";
        diagram.style.marginBottom = (980 * (diagramScale - 1)) + "px";
      }
      placeCaret();
      return;
    }
    if (diagram) {
      diagram.style.transform = "";
      diagram.style.marginBottom = "";
    }
    var scale = Math.min(1, width / 1728);
    sheet.style.transform = "scale(" + scale + ")";
    wrap.style.width = (1728 * scale) + "px";
    wrap.style.height = (11782 * scale) + "px";
    placeCaret();
  }
  window.addEventListener("resize", fit);
  fit();
})();
