(function () {
  var root = document.getElementById("letter-styles");
  if (!root) return;
  var FONTS = { round: "YZY Round", sharp: "YZY Sharp", edged: "YZY Edged" };

  function paintColumn(col) {
    var face = '"' + FONTS[col.dataset.cut] + '", monospace';
    col.querySelectorAll(".lletter, .lfollow").forEach(function (node) {
      node.style.fontFamily = face;
    });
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
