(function () {
  "use strict";

  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var media = window.matchMedia("(prefers-color-scheme: dark)");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    var isDark = theme === "dark";
    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  }

  // sync button state with the theme the <head> script already set
  applyTheme(root.getAttribute("data-theme") || "light");

  toggle.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // follow the OS setting until the user picks a theme manually
  media.addEventListener("change", function (e) {
    var saved = null;
    try { saved = localStorage.getItem("theme"); } catch (err) {}
    if (!saved) applyTheme(e.matches ? "dark" : "light");
  });

  // Announcements: keep the "unread" badge in sync
  var boxes = document.querySelectorAll(".read-box");
  var badge = document.getElementById("unread-count");
  function updateUnread() {
    var unread = 0;
    boxes.forEach(function (b) { if (!b.checked) unread++; });
    badge.textContent = unread === 0 ? "All read" : unread + " unread";
  }
  boxes.forEach(function (b) { b.addEventListener("change", updateUnread); });
  updateUnread();
})();
