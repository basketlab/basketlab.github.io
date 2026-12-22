/* BasketLab v1.0 · Pengendali halaman Beranda */
(function (root) {
  "use strict";

  var UI = root.BasketLab.UI;
  var Progress = root.BasketLab.Progress;
  var MATERI = root.BasketLab.MATERI;
  var TUJUAN_BELAJAR = root.BasketLab.TUJUAN_BELAJAR;
  var getMateri = root.BasketLab.getMateri;

  UI.renderShell("beranda");

  var main = document.getElementById("main");
  var completedCount = Progress.getCompletedCount();
  var lastModId = Progress.getLastModule();
  var lastMod = lastModId ? getMateri(lastModId) : null;
  var quizRes = Progress.getQuizResult();

  function renderStatusPills(id) {
    var st = Progress.getModuleStatuses(id);
    var pills = [];
    if (st.completed) {
      pills.push('<span class="pill pill--ok">' + UI.icon("check") + "Materi dipelajari</span>");
    }
    if (st.practiceStatus === "tercapai") {
      pills.push('<span class="pill pill--ok">' + UI.icon("goal") + "Target latihan tercapai</span>");
    } else if (st.practiceStatus === "mencoba") {
      pills.push('<span class="pill pill--accent">' + UI.icon("ball") + "Sudah mencoba</span>");
    } else if (st.practiceStatus === "pengamatan") {
      pills.push('<span class="pill pill--info">' + UI.icon("eye") + "Latihan pengamatan</span>");
    }
    if (pills.length === 0) {
      pills.push('<span class="pill">Belum dipelajari</span>');
    }
    return pills.join("");
  }

  var resumeHtml = "";
  if (lastMod) {
    var quizNote = quizRes
      ? " · Skor kuis terakhir: " + quizRes.score + " dari 100 (" + quizRes.correct + "/10 benar)"
      : "";
    resumeHtml =
      '<div class="panel resume-strip" role="region" aria-label="Lanjutkan belajar">' +
      "<div>" +
      "<p>Terakhir dibuka: <strong>" + UI.escapeHtml(lastMod.nama) + " (" + UI.escapeHtml(lastMod.subjudul) + ")</strong></p>" +
      "<small>" + completedCount + " dari 3 materi dipelajari" + UI.escapeHtml(quizNote) + "</small>" +
      "</div>" +
      '<a class="cta" href="./modul.html?teknik=' + encodeURIComponent(lastMod.id) + '">' +
      "Lanjutkan belajar " + UI.icon("right") +
      "</a>" +
      "</div>";
  }

  var cardsHtml = MATERI.map(function (m) {
    var st = Progress.getModuleStatuses(m.id);
    var goLabel = st.completed ? "Pelajari lagi" : "Buka materi";
    return (
      '<a class="card" href="./modul.html?teknik=' + encodeURIComponent(m.id) + '">' +
      '<span class="num">' + UI.escapeHtml(m.nomor) + "</span>" +
      m.cardSvg +
      "<h3>" + UI.escapeHtml(m.nama) + "</h3>" +
      '<p class="card-sub">' + UI.escapeHtml(m.subjudul) + "</p>" +
      '<p class="card-desc">' + UI.escapeHtml(m.deskripsi) + "</p>" +
      '<div class="card-meta">' +
      '<div class="equip-line">' + UI.icon("info") + "<span>" + UI.escapeHtml(m.alat) + "</span></div>" +
      '<div class="status-row">' + renderStatusPills(m.id) + "</div>" +
      "</div>" +
      '<div class="card-go-wrap">' +
      '<div class="card-go"><span>' + goLabel + "</span>" + UI.icon("up") + "</div>" +
      "</div>" +
      "</a>"
    );
  }).join("");

  var goalsHtml = TUJUAN_BELAJAR.map(function (g) {
    return (
      "<li>" +
      '<span class="goal-code">' + UI.escapeHtml(g.kode) + "</span>" +
      "<div><strong>" + UI.escapeHtml(g.judul) + "</strong>" +
      "<span>" + UI.escapeHtml(g.detail) + "</span></div>" +
      "</li>"
    );
  }).join("");

  var heroCtaHtml =
    '<a class="cta" href="#belajar">Mulai belajar ' + UI.icon("right") + "</a>" +
    '<a class="link" href="#tujuan">' + UI.icon("goal") + " Tujuan belajar</a>";

  main.innerHTML =
    '<section class="hero" aria-label="Pengantar BasketLab">' +
    '<div class="wrap">' +
    '<div class="hero-copy">' +
    '<div class="kicker">Panduan pemula</div>' +
    "<h1>Belajar basket<br><em>dari nol.</em></h1>" +
    '<p class="hero-lead">Media belajar bola basket dasar lewat animasi interaktif, latihan mandiri, dan kuis singkat.</p>' +
    '<p class="hero-steps">Pilih teknik. Amati gerakan. Coba saat siap.</p>' +
    '<div class="hero-actions">' + heroCtaHtml + "</div>" +
    "</div>" +
    "<picture>" +
    '<source srcset="./assets/img/atlet.webp" type="image/webp">' +
    '<img class="hero-pic" src="./assets/img/atlet.png" width="1536" height="1024" alt="" decoding="async">' +
    "</picture>" +
    "</div>" +
    "</section>" +
    '<section class="wrap" id="belajar" aria-labelledby="judul-pilih-teknik">' +
    resumeHtml +
    '<div class="sec-head">' +
    "<div>" +
    '<h2 id="judul-pilih-teknik">Pilih teknik</h2>' +
    '<p class="progress-summary"><strong>' + completedCount + " dari 3 materi dipelajari</strong>" +
    (quizRes ? " · Skor kuis terakhir: <strong>" + quizRes.score + "/100</strong>" : "") +
    "</p>" +
    "</div>" +
    '<a href="./kuis.html" class="link">Coba kuis ' + UI.icon("right") + "</a>" +
    "</div>" +
    '<div class="card-grid">' + cardsHtml + "</div>" +
    '<details class="panel goals-panel" id="tujuan" open>' +
    "<summary>Tujuan belajar (T1–T4)</summary>" +
    '<p class="sec-sub">Target latihan BasketLab ini bisa disesuaikan dengan kemampuan dan fasilitasmu.</p>' +
    '<ul class="goals-list">' + goalsHtml + "</ul>" +
    "</details>" +
    "</section>";

  function syncNavFromHash() {
    var hash = root.location.hash;
    if (hash === "#tujuan") {
      var details = document.getElementById("tujuan");
      if (details) details.open = true;
    }
    var links = document.querySelectorAll(".main-nav a");
    links.forEach(function (a) {
      var isBelajar = hash === "#belajar" && a.getAttribute("href") === "./index.html#belajar";
      var isBeranda = hash !== "#belajar" && a.getAttribute("href") === "./index.html";
      if (isBelajar || isBeranda) {
        a.classList.add("on");
        a.setAttribute("aria-current", "page");
      } else {
        a.classList.remove("on");
        a.removeAttribute("aria-current");
      }
    });
  }

  root.addEventListener("hashchange", syncNavFromHash);
  syncNavFromHash();
})(window);

