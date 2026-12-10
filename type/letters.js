(function () {
  var root = document.getElementById("letter-styles");
  if (!root) return;
  var FONTS = { round: "YZY Round", sharp: "YZY Sharp", edged: "YZY Edged" };

  function letterOf(col) {
    var mob = col.querySelector(".glyph.mob");
    return (mob || col.querySelector(".glyph")).textContent;
  }
  function diagramFor(col) {
    var cut = col.dataset.cut;
    var letter = letterOf(col);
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
  function tick(file, x, y, w, h) {
    var img = document.createElement("img");
    img.src = "assets/construction/strokes/" + file;
    img.alt = "";
    img.style.width = w + "px";
    img.style.height = h + "px";
    img.style.left = x + "px";
    img.style.top = y + "px";
    return img;
  }
  var marks = {
    round: function (box) {
      [[6.69, 29.86, 172.78], [59, 29.86, 172.78], [83.35, 29.86, 172.78], [135.28, 29.86, 172.78]].forEach(function (v) { box.appendChild(line("v", v[0], v[1], v[2])); });
      [[-21, 35.68, 184.43], [-21, 57.52, 184.43], [-21, 173.04, 184.43], [-21, 194.88, 183.46]].forEach(function (v) { box.appendChild(line("h", v[0], v[1], v[2])); });
      box.appendChild(dot(6.69, 35.68, 4.37));
      box.appendChild(dot(27.05, 35.68, 7.28));
      box.appendChild(dot(107.65, 35.68, 7.28));
      box.appendChild(dot(130.91, 35.68, 4.37));
      box.appendChild(dot(59.11, 188.08, 6.8));
      box.appendChild(dot(76.56, 188.08, 6.8));
    },
    sharp: function (box) {
      [[13.1, 29.95, 172.78], [16.5, 29.95, 172.78], [127.65, 29.95, 170.84], [128.13, 35.77, 165.02]].forEach(function (v) { box.appendChild(line("v", v[0], v[1], v[2])); });
      [[-20.87, 35.77, 184.43], [-20.87, 57.61, 184.43], [-20.87, 173.13, 184.43], [-20.87, 194.97, 183.46]].forEach(function (v) { box.appendChild(line("h", v[0], v[1], v[2])); });
      [[16.5, 35.77], [120.85, 35.77], [16.5, 50.82], [121.34, 173.13], [13.1, 188.17], [121.34, 188.17]].forEach(function (v) { box.appendChild(square(v[0], v[1])); });
    },
    edged: function (box) {
      [[7, 29.86, 172.78], [58.6, 29.86, 172.78], [83.84, 29.86, 172.78], [136.25, 29.86, 172.78]].forEach(function (v) { box.appendChild(line("v", v[0], v[1], v[2])); });
      [[-21, 35.68, 184.43], [-21, 194.88, 184.43]].forEach(function (v) { box.appendChild(line("h", v[0], v[1], v[2])); });
      box.appendChild(tick("line49.svg", 4, 29.72, 8.74, 15.75));
      box.appendChild(tick("line52.svg", 129.94, 29.72, 8.74, 15.75));
      box.appendChild(tick("line50.svg", 24.43, 31.8, 15.78, 9.46));
      box.appendChild(tick("line51.svg", 101.79, 31.8, 15.78, 9.46));
      box.appendChild(tick("line53.svg", 53.74, 186.63, 12.76, 12.76));
      box.appendChild(tick("line54.svg", 76.07, 186.71, 12.93, 12.6));
    }
  };
  root.querySelectorAll(".lcol").forEach(paintColumn);

  root.querySelectorAll(".modes button").forEach(function (button) {
    button.addEventListener("click", function () {
      var build = button.dataset.mode === "construction";
      root.classList.toggle("is-build", build);
      root.querySelectorAll(".modes button").forEach(function (item) {
        item.classList.toggle("is-on", item === button);
      });
    });
  });
})();
