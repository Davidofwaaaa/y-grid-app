(function () {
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
    if (width <= 760) {
      sheet.style.transform = "none";
      wrap.style.width = "100%";
      wrap.style.height = "auto";
      return;
    }
    var scale = Math.min(1, width / 1728);
    sheet.style.transform = "scale(" + scale + ")";
    wrap.style.width = (1728 * scale) + "px";
    wrap.style.height = (12251.66 * scale) + "px";
  }
  window.addEventListener("resize", fit);
  fit();
})();
