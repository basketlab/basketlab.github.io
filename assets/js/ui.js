/* BasketLab v1.0 · Utilitas UI bersama: header, footer, ikon SVG, dan notifikasi */
(function (root) {
  "use strict";

  var ICON_PATHS = {
    right: "M4 12H20 M13 5L20 12L13 19",
    left: "M20 12H4 M11 5L4 12L11 19",
    up: "M6 18L18 6 M6 6H18V18",
    play: "M7 4L20 12L7 20Z",
    pause: "M8 5V19M16 5V19",
    prev: "M5 5V19 M19 5L9 12L19 19Z",
    next: "M19 5V19 M5 5L15 12L5 19Z",
    again: "M4 4V10H10 M4 10A8 8 0 1 1 5 17",
    goal: "M12 3A9 9 0 1 1 11.99 3 M12 8A4 4 0 1 1 11.99 8 M12 12L21 3",
    check: "M4 13L9 18L20 6",
    x: "M6 6L18 18 M18 6L6 18",
    alert: "M12 3L21 19H3Z M12 10V14 M12 17H12.01",
    eye: "M2 12C4.5 7 8.5 5 12 5C15.5 5 19.5 7 22 12C19.5 17 15.5 19 12 19C8.5 19 4.5 17 2 12Z M12 9A3 3 0 1 1 11.99 9",
    info: "M12 3A9 9 0 1 1 11.99 3 M12 11V16 M12 8H12.01",
    ball: "M12 3A9 9 0 1 1 11.99 3 M3 12H21 M12 3V21 M6.5 5.5C10.5 9.5 10.5 14.5 6.5 18.5 M17.5 5.5C13.5 9.5 13.5 14.5 17.5 18.5",
    trash: "M4 7H20 M9 7V4H15V7 M6 7L7 20H17L18 7"
  };

  function icon(name, cls) {
    var d = ICON_PATHS[name] || "";
    var fill = name === "play" ? "currentColor" : "none";
    return (
      '<svg class="ico' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" ' +
      'fill="' + fill + '" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="' + d + '"/></svg>'
    );
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function logoSvg() {
    return (
      '<svg viewBox="0 0 50 40" fill="#ff862e" aria-hidden="true">' +
      '<path d="M2 10H26L18 14H6ZM0 19H17V23H4ZM5 28H23V32H10Z"/>' +
      '<circle cx="30" cy="20" r="18"/>' +
      '<g stroke="#101216" stroke-width="2.35" fill="none" transform="rotate(28 30 20)">' +
      '<path d="M30 2V38M12 20H48M19 5Q34 20 19 35M41 5Q26 20 41 35"/>' +
      "</g></svg>"
    );
  }

  function renderHeader(activeKey) {
    var host = document.getElementById("site-header");
    if (!host) return;

    var links = [
      { key: "beranda", label: "Beranda", href: "./index.html" },
      { key: "belajar", label: "Belajar", href: "./index.html#belajar" },
      { key: "kuis", label: "Kuis", href: "./kuis.html" },
      { key: "tentang", label: "Tentang", href: "./tentang.html" }
    ];

    var navHtml = links
      .map(function (item) {
        var isCurrent = item.key === activeKey;
        return (
          '<a href="' + item.href + '"' +
          (isCurrent ? ' class="on" aria-current="page"' : "") +
          ">" + item.label + "</a>"
        );
      })
      .join("");

    host.className = "site-header";
    host.innerHTML =
      '<a class="skip-link" href="#main">Loncat ke isi utama</a>' +
      '<div class="wrap nav-bar">' +
      '<a href="./index.html" class="logo" aria-label="BasketLab — Beranda">' +
      logoSvg() +
      "<span>Basket<em>Lab</em></span></a>" +
      '<nav class="main-nav" aria-label="Menu utama">' + navHtml + "</nav>" +
      '<div class="header-progress" id="header-progress" aria-live="polite"></div>' +
      "</div>";

    updateHeaderProgress();
    renderStorageNotice();
  }

  function updateHeaderProgress() {
    var el = document.getElementById("header-progress");
    if (!el || !root.BasketLab.Progress) return;
    var count = root.BasketLab.Progress.getCompletedCount();
    var bars = "";
    for (var i = 0; i < 3; i++) {
      bars += '<i class="' + (i < count ? "done" : "") + '"></i>';
    }
    el.innerHTML =
      '<span class="meter" aria-hidden="true">' + bars + "</span>" +
      "<span><b>" + count + "/3</b> materi</span>";
  }

  function renderStorageNotice() {
    var host = document.getElementById("storage-notice");
    if (!host || !root.BasketLab.Progress) return;
    var notice = root.BasketLab.Progress.getStorageNotice();
    if (!notice) {
      host.innerHTML = "";
      host.hidden = true;
      return;
    }
    host.hidden = false;
    host.className = "notice-banner";
    host.setAttribute("role", "status");
    host.innerHTML =
      '<div class="wrap">' +
      icon("alert") +
      "<span>" + escapeHtml(notice) + "</span>" +
      "</div>";
  }

  function renderFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;
    host.className = "site-footer";
    host.innerHTML =
      '<div class="wrap footer-bar">' +
      "<span>BasketLab &nbsp; / &nbsp; Oleh Firman Rizki Hidayattuloh — STKIP Pasundan Cimahi</span>" +
      '<a href="./tentang.html">Tentang, sumber &amp; hapus progres</a>' +
      "</div>";
  }

  function renderShell(activeKey) {
    renderHeader(activeKey);
    renderFooter();
  }

  root.BasketLab = root.BasketLab || {};
  root.BasketLab.UI = {
    icon: icon,
    escapeHtml: escapeHtml,
    renderShell: renderShell,
    updateHeaderProgress: updateHeaderProgress,
    renderStorageNotice: renderStorageNotice
  };
})(window);

