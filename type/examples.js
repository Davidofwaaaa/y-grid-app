(function () {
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

  document.querySelectorAll(".pills button").forEach(function (button) {
    button.addEventListener("click", function () {
      document.querySelectorAll(".pills button").forEach(function (item) {
        item.classList.toggle("is-on", item === button);
      });
    });
  });

  var wrap = document.getElementById("wrap");
  var sheet = document.getElementById("sheet");
  function fit() {
    var width = window.visualViewport ? window.visualViewport.width : window.innerWidth;
    var scale = Math.min(1, width / 1728);
    sheet.style.transform = "scale(" + scale + ")";
    wrap.style.width = (1728 * scale) + "px";
    wrap.style.height = (12251.66 * scale) + "px";
  }
  window.addEventListener("resize", fit);
  fit();
})();
