(function () {
  var root = document.documentElement;

  function savedTheme() {
    try {
      localStorage.removeItem("aip-theme");
      var saved = localStorage.getItem("aip-theme-v2");
      if (saved === "dark" || saved === "light") return saved;
    } catch (e) {}
    return "light";
  }

  function paint(theme) {
    root.setAttribute("data-theme", theme);
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < buttons.length; i++) {
      var goingDark = theme !== "dark";
      buttons[i].textContent = goingDark ? "Dark mode" : "Light mode";
      buttons[i].setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
  }

  paint(savedTheme());

  function ready() {
    paint(root.getAttribute("data-theme") || "light");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ready);
  } else {
    ready();
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest ? event.target.closest("[data-theme-toggle]") : null;
    if (!button) return;
    event.preventDefault();
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    try { localStorage.setItem("aip-theme-v2", next); } catch (e) {}
    paint(next);
  });
})();
