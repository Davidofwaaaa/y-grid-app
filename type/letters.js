(function () {
  var root = document.getElementById("letter-styles");
  if (!root) return;
  var FONTS = { round: "YZY Round", sharp: "YZY Sharp", edged: "YZY Edged" };

  function letterOf(col) {
    var mob = col.querySelector(".glyph.mob");
    return (mob || col.querySelector(".glyph")).textContent;
  }
  function diagramFor(col) {
    var letter = letterOf(col);
    if (root.classList.contains("is-v2")) return letter === "Y" ? "v2" : "";
    var cut = col.dataset.cut;
    if (letter === "Y" && (cut === "round" || cut === "edged")) return cut;
    if (letter === "Z" && cut === "sharp") return "sharp";
    return "";
  }
  function paintColumn(col) {
    var face = '"' + FONTS[col.dataset.cut] + '", monospace';
    col.querySelectorAll(".glyph").forEach(function (node) {
      node.style.fontFamily = face;
    });
    var box = col.querySelector(".mbuild");
    if (!box || !marks) return;
    var mark = diagramFor(col);
    if (box.dataset.shown === mark) return;
    box.dataset.shown = mark;
    box.replaceChildren();
    if (marks[mark]) marks[mark](box);
  }

  root.querySelectorAll(".lcol").forEach(function (col) {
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
    paintColumn(col);
  });

  function axis(x, y, size) {
    var mark = document.createElement("i");
    mark.className = "axis";
    mark.style.left = x + "px";
    mark.style.top = y + "px";
    mark.style.height = size + "px";
    return mark;
  }
  function joint(x, y, size) {
    var mark = document.createElement("i");
    mark.className = "joint";
    mark.style.left = x + "px";
    mark.style.top = y + "px";
    mark.style.width = size + "px";
    mark.style.height = size + "px";
    return mark;
  }
  function line(className, x, y, size) {
    var mark = document.createElement("i");
    mark.className = className;
    mark.style.left = x + "px";
    mark.style.top = y + "px";
    if (className === "v") mark.style.height = size + "px";
    else mark.style.width = size + "px";
    return mark;
  }
  function dot(x, y, size) {
    var mark = document.createElement("i");
    mark.className = "c";
    mark.style.left = x + "px";
    mark.style.top = y + "px";
    mark.style.width = size + "px";
    mark.style.height = size + "px";
    return mark;
  }
  function square(x, y) {
    var mark = document.createElement("i");
    mark.className = "sq";
    mark.style.left = x + "px";
    mark.style.top = y + "px";
    return mark;
  }
  function diag(x1, y1, x2, y2) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "diag");
    var minX = Math.min(x1, x2);
    var minY = Math.min(y1, y2);
    var w = Math.abs(x2 - x1);
    var h = Math.abs(y2 - y1);
    svg.setAttribute("viewBox", (minX - 1) + " " + (minY - 1) + " " + (w + 2) + " " + (h + 2));
    svg.style.left = (minX - 1) + "px";
    svg.style.top = (minY - 1) + "px";
    svg.style.width = (w + 2) + "px";
    svg.style.height = (h + 2) + "px";
    var stroke = document.createElementNS("http://www.w3.org/2000/svg", "line");
    stroke.setAttribute("x1", x1);
    stroke.setAttribute("y1", y1);
    stroke.setAttribute("x2", x2);
    stroke.setAttribute("y2", y2);
    svg.appendChild(stroke);
    return svg;
  }
  var marks = {
    round: function (box) {
      [[6.04, 29.63, 172.78], [58.81, 29.63, 172.78], [83.38, 29.63, 172.78], [135.78, 29.63, 172.78]].forEach(function (v) { box.appendChild(line("v", v[0], v[1], v[2])); });
      [[-21.83, 35.52, 186.07], [-21.83, 57.36, 186.07], [-21.83, 172.87, 186.07], [-21.83, 194.71, 185.09]].forEach(function (v) { box.appendChild(line("h", v[0], v[1], v[2])); });
      [[6.1, 35.44, 4.41], [26.64, 35.43, 7.34], [107.96, 35.43, 7.34], [131.43, 35.44, 4.41], [58.99, 187.82, 6.86], [76.59, 187.82, 6.86]].forEach(function (v) { box.appendChild(dot(v[0], v[1], v[2])); });
    },
    sharp: function (box) {
      [[13.04, 29.61, 172.8], [16.44, 29.61, 11.65], [16.44, 29.61, 172.8], [127.6, 29.61, 170.86], [128.09, 35.43, 165.04]].forEach(function (v) { box.appendChild(line("v", v[0], v[1], v[2])); });
      [[-20.88, 35.49, 184.46], [-20.88, 57.34, 184.46], [-20.88, 172.86, 184.46], [-20.88, 194.71, 183.49]].forEach(function (v) { box.appendChild(line("h", v[0], v[1], v[2])); });
      [[16.5, 35.43], [120.87, 35.43], [16.5, 50.48], [121.35, 172.8], [13.1, 187.85], [121.35, 187.85]].forEach(function (v) { box.appendChild(square(v[0], v[1])); });
    },
    edged: function (box) {
      [[6.94, 29.63, 172.78], [58.53, 29.63, 172.78], [83.77, 29.63, 172.78], [136.19, 29.63, 172.78]].forEach(function (v) { box.appendChild(line("v", v[0], v[1], v[2])); });
      [[-21, 35.52, 184.43], [-21, 194.71, 184.43]].forEach(function (v) { box.appendChild(line("h", v[0], v[1], v[2])); });
      [[4, 45.13, 12.73, 29.6], [138.67, 45.13, 129.94, 29.6], [39.91, 41.04, 24.74, 31.57], [102.09, 41.04, 117.26, 31.57], [66.34, 199.16, 53.9, 186.4], [76.23, 199.07, 88.83, 186.48]].forEach(function (v) { box.appendChild(diag(v[0], v[1], v[2], v[3])); });
    },
    v2: function (box) {
      box.appendChild(axis(71.31, 17.9, 176.87));
      box.appendChild(joint(53.2, 89.02, 36));
    }
  };
  root.querySelectorAll(".lcol").forEach(paintColumn);

  root.querySelectorAll(".modes button").forEach(function (button) {
    button.addEventListener("click", function () {
      root.classList.toggle("is-build", button.dataset.mode === "construction");
      root.classList.toggle("is-v2", button.dataset.mode === "v2");
      root.querySelectorAll(".modes button").forEach(function (item) {
        item.classList.toggle("is-on", item === button);
      });
      root.querySelectorAll(".lcol").forEach(paintColumn);
    });
  });
})();
