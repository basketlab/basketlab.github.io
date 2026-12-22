/* BasketLab v1.0 · Pengendali halaman Modul Teknik */
(function (root) {
  "use strict";

  var UI = root.BasketLab.UI;
  var Progress = root.BasketLab.Progress;
  var MATERI = root.BasketLab.MATERI;
  var KESELAMATAN_RINGKAS = root.BasketLab.KESELAMATAN_RINGKAS;
  var KESELAMATAN_UMUM = root.BasketLab.KESELAMATAN_UMUM;
  var getMateri = root.BasketLab.getMateri;
  var Player = root.BasketLab.Player;

  UI.renderShell("belajar");

  var main = document.getElementById("main");
  var params = new URLSearchParams(root.location.search);
  var techId = params.get("teknik");
  var mod = techId ? getMateri(techId) : null;

  function renderInvalidFallback() {
    document.title = "Pilih Teknik · BasketLab";
    var items = MATERI.map(function (m) {
      return (
        '<a class="card" href="./modul.html?teknik=' + encodeURIComponent(m.id) + '">' +
        '<span class="num">' + UI.escapeHtml(m.nomor) + "</span>" +
        m.cardSvg +
        "<h3>" + UI.escapeHtml(m.nama) + "</h3>" +
        '<p class="card-sub">' + UI.escapeHtml(m.subjudul) + "</p>" +
        '<div class="card-go-wrap"><div class="card-go"><span>Buka materi</span>' + UI.icon("up") + "</div></div>" +
        "</a>"
      );
    }).join("");

    main.innerHTML =
      '<a class="back" href="./index.html#belajar">' + UI.icon("left") + " Kembali ke Beranda</a>" +
      '<div class="mod-head">' +
      '<div class="kicker">Teknik tidak ditemukan</div>' +
      "<h1>Pilih salah satu teknik</h1>" +
      "<p class=\"mod-goal\">Tautan modul yang dibuka tidak memiliki kode teknik yang valid. Silakan pilih salah satu dari tiga materi di bawah ini.</p>" +
      "</div>" +
      '<div class="card-grid" style="margin-top:24px">' + items + "</div>";
  }

  if (!mod) {
    renderInvalidFallback();
    return;
  }

  document.title = mod.nama + " · BasketLab";
  Progress.setLastModule(mod.id);

  var currentIndex = MATERI.findIndex(function (m) { return m.id === mod.id; });
  var nextMod = currentIndex >= 0 && currentIndex < MATERI.length - 1 ? MATERI[currentIndex + 1] : null;
  var savedPractice = Progress.getPractice(mod.id) || {
    mode: "perlahan",
    count: null,
    checks: [false, false, false],
    status: null,
    reflectionPhase: null
  };
  var activeMode = savedPractice.mode || "perlahan";

  function buildStatusBadgesHtml() {
    var st = Progress.getModuleStatuses(mod.id);
    var out = [];
    if (st.completed) {
      out.push('<span class="pill pill--ok">' + UI.icon("check") + "Materi dipelajari</span>");
    }
    if (st.practiceStatus === "tercapai") {
      out.push('<span class="pill pill--ok">' + UI.icon("goal") + "Target tercapai</span>");
    } else if (st.practiceStatus === "mencoba") {
      out.push('<span class="pill pill--accent">' + UI.icon("ball") + "Sudah mencoba</span>");
    } else if (st.practiceStatus === "pengamatan") {
      out.push('<span class="pill pill--info">' + UI.icon("eye") + "Latihan pengamatan</span>");
    }
    return out.join("");
  }

  var phaseButtonsHtml = mod.fase.map(function (f, i) {
    return (
      '<button type="button" class="step-btn" data-phase="' + i + '" aria-pressed="' + (i === 0 ? "true" : "false") + '">' +
      '<span class="step-num">' + (i + 1) + "</span>" +
      "<span>" +
      '<span class="step-title">' + UI.escapeHtml(f.nama) + "</span>" +
      '<span class="step-detail">' + UI.escapeHtml(f.deskripsi) + " " + UI.escapeHtml(f.petunjuk) + "</span>" +
      "</span>" +
      "</button>"
    );
  }).join("");

  var allPhasesListHtml = mod.fase.map(function (f) {
    return (
      "<li><strong>" + UI.escapeHtml(f.nama) + ".</strong> " +
      UI.escapeHtml(f.deskripsi) + " <em>“" + UI.escapeHtml(f.petunjuk) + "”</em></li>"
    );
  }).join("");

  var safetyListHtml = KESELAMATAN_UMUM.map(function (item) {
    return "<li>" + UI.escapeHtml(item) + "</li>";
  }).join("");

  var reflectBtnsHtml = mod.fase.map(function (f, i) {
    var pressed = savedPractice.reflectionPhase === i;
    return (
      '<button type="button" class="reflect-btn" data-reflect="' + i + '" aria-pressed="' + String(pressed) + '">' +
      "Fase " + (i + 1) + ": " + UI.escapeHtml(f.nama) +
      "</button>"
    );
  }).join("");

  main.innerHTML =
    '<a class="back" href="./index.html#belajar">' + UI.icon("left") + " Semua teknik</a>" +
    '<div class="mod-head">' +
    '<div class="kicker">Teknik ' + UI.escapeHtml(mod.nomor) + " / 03</div>" +
    "<h1>" + UI.escapeHtml(mod.nama) + "</h1>" +
    '<p class="mod-term">' + UI.escapeHtml(mod.istilah) + "</p>" +
    '<p class="mod-goal">' + UI.escapeHtml(mod.target) + "</p>" +
    '<div class="mod-statuses" id="mod-statuses" aria-live="polite">' + buildStatusBadgesHtml() + "</div>" +
    "</div>" +
    '<section class="lesson" aria-label="Demonstrasi gerakan dan fase">' +
    '<div class="stage panel" id="stage-panel" tabindex="-1">' +
    '<div class="court">' +
    '<div id="scene" style="width:100%"></div>' +
    '<div class="stage-badge" id="stage-badge"></div>' +
    "</div>" +
    '<div class="active-cue">' +
    '<span class="active-cue-label" id="cue-label"></span>' +
    '<p class="active-cue-text" id="cue-text"></p>' +
    "</div>" +
    '<div class="controls" role="group" aria-label="Kontrol pemutar gerakan">' +
    '<button type="button" id="ctrl-prev" class="ctrl" aria-label="Fase sebelumnya">' + UI.icon("prev") + "</button>" +
    '<button type="button" id="ctrl-play" class="ctrl primary" aria-label="Putar animasi" aria-pressed="false"></button>' +
    '<button type="button" id="ctrl-next" class="ctrl" aria-label="Fase berikutnya">' + UI.icon("next") + "</button>" +
    '<button type="button" id="ctrl-again" class="ctrl" aria-label="Ulangi gerakan dari awal">' + UI.icon("again") + "</button>" +
    '<button type="button" id="ctrl-speed" class="ctrl speed" aria-pressed="false" aria-label="Kecepatan normal 1 kali. Tekan untuk melambatkan.">1×</button>' +
    "</div>" +
    '<div class="sr-only" id="player-announce" aria-live="polite"></div>' +
    "</div>" +
    '<div class="phases panel">' +
    "<h2>Fase gerakan</h2>" +
    "<p>Pilih fase untuk menghentikan gambar dan membaca petunjuknya.</p>" +
    phaseButtonsHtml +
    '<details class="all-phases-details">' +
    "<summary>Ringkasan teks semua fase</summary>" +
    "<ol>" + allPhasesListHtml + "</ol>" +
    "</details>" +
    "</div>" +
    "</section>" +
    '<section class="block panel" aria-labelledby="judul-kesalahan">' +
    '<h2 id="judul-kesalahan">Kesalahan umum &amp; perbaikan</h2>' +
    '<div class="mistake-grid">' +
    '<div class="callout callout--warn">' +
    '<span class="callout-label">' + UI.icon("alert") + " Yang sering terjadi</span>" +
    "<p>" + UI.escapeHtml(mod.kesalahan) + "</p>" +
    "</div>" +
    '<div class="callout callout--ok">' +
    '<span class="callout-label">' + UI.icon("check") + " Cara memperbaiki</span>" +
    "<p>" + UI.escapeHtml(mod.perbaikan) + "</p>" +
    "</div>" +
    "</div>" +
    '<p class="ref-note">Rujukan teknik: <a class="inline-link" href="' + UI.escapeHtml(mod.rujukan.url) + '" target="_blank" rel="noopener noreferrer">' +
    UI.escapeHtml(mod.rujukan.label) + "</a></p>" +
    "</section>" +
    '<section class="block panel" id="coba-sendiri" aria-labelledby="judul-coba">' +
    '<div class="sec-head" style="margin-top:0;margin-bottom:10px">' +
    '<h2 id="judul-coba">Coba sendiri</h2>' +
    '<span class="pill">Alat: ' + UI.escapeHtml(mod.alat) + "</span>" +
    "</div>" +
    '<div class="safety-box">' +
    '<p class="safety-summary"><strong>Sebelum mulai:</strong> ' + UI.escapeHtml(KESELAMATAN_RINGKAS) + "</p>" +
    '<details class="safety-details">' +
    "<summary>Cek keselamatan lengkap</summary>" +
    "<ul>" + safetyListHtml + "</ul>" +
    "</details>" +
    "</div>" +
    "<p>Pilih cara belajar yang sesuai kondisimu sekarang. Kamu bisa langsung ke kuis tanpa harus praktik.</p>" +
    '<div class="mode-tabs" role="group" aria-label="Pilih mode latihan">' +
    '<button type="button" class="btn-secondary" data-mode="amati" aria-pressed="' + String(activeMode === "amati") + '">Amati saja</button>' +
    '<button type="button" class="btn-secondary" data-mode="perlahan" aria-pressed="' + String(activeMode === "perlahan") + '">Coba perlahan</button>' +
    '<button type="button" class="btn-secondary" data-mode="target" aria-pressed="' + String(activeMode === "target") + '">Coba target</button>' +
    "</div>" +
    '<div id="practice-host"></div>' +
    '<div id="practice-feedback" aria-live="polite"></div>' +
    "</section>" +
    '<section class="block panel" aria-labelledby="judul-refleksi">' +
    '<h2 id="judul-refleksi">Refleksi singkat</h2>' +
    "<p>Bagian mana yang ingin kamu ulangi? Pilih fase untuk langsung memutar ulang posisinya.</p>" +
    '<div class="reflect-grid" id="reflect-grid">' + reflectBtnsHtml + "</div>" +
    '<div id="reflect-status" class="sr-only" aria-live="polite"></div>' +
    "</section>" +
    '<div class="mod-bottom-actions">' +
    '<button type="button" id="btn-complete"></button>' +
    '<div class="row">' +
    (nextMod
      ? '<a class="btn-secondary" href="./modul.html?teknik=' + encodeURIComponent(nextMod.id) + '">Teknik berikutnya: ' + UI.escapeHtml(nextMod.nama) + " " + UI.icon("right") + "</a>"
      : "") +
    '<a class="link" href="./kuis.html">Ke kuis ' + UI.icon("right") + "</a>" +
    "</div>" +
    "</div>";

  // Inisialisasi pemutar animasi
  var player = Player.createPlayer({
    techId: mod.id,
    phases: mod.fase,
    sceneEl: document.getElementById("scene"),
    badgeEl: document.getElementById("stage-badge"),
    cueLabelEl: document.getElementById("cue-label"),
    cueTextEl: document.getElementById("cue-text"),
    announceEl: document.getElementById("player-announce"),
    prevBtn: document.getElementById("ctrl-prev"),
    playBtn: document.getElementById("ctrl-play"),
    nextBtn: document.getElementById("ctrl-next"),
    againBtn: document.getElementById("ctrl-again"),
    speedBtn: document.getElementById("ctrl-speed"),
    stepBtns: Array.prototype.slice.call(document.querySelectorAll(".step-btn"))
  });

  // Expose untuk inspeksi/verifikasi terotomasi
  root.BasketLab.activePlayer = player;

  function refreshStatuses() {
    var host = document.getElementById("mod-statuses");
    if (host) host.innerHTML = buildStatusBadgesHtml();
    UI.updateHeaderProgress();
    UI.renderStorageNotice();
  }

  function showPracticeFeedback(kind, iconName, text) {
    var box = document.getElementById("practice-feedback");
    if (!box) return;
    box.innerHTML =
      '<div class="feedback-box feedback-box--' + kind + '" role="status">' +
      UI.icon(iconName) +
      "<p>" + UI.escapeHtml(text) + "</p>" +
      "</div>";
  }

  function renderSavedSummary() {
    var latest = Progress.getPractice(mod.id);
    if (!latest || !latest.status) {
      document.getElementById("practice-feedback").innerHTML = "";
      return;
    }
    if (latest.status === "pengamatan") {
      showPracticeFeedback(
        "info",
        "eye",
        "Status tercatat: Latihan pengamatan. Kamu sudah mengamati gerak tanpa alat (status target latihan tidak diaktifkan)."
      );
    } else if (latest.status === "tercapai") {
      showPracticeFeedback(
        "ok",
        "goal",
        "Status tercatat: Target latihan tercapai (laporan mandiri " + latest.count + " dari 5, ketiga indikator dicentang)."
      );
    } else {
      var modeLabel = latest.mode === "perlahan" ? "Coba perlahan" : "Coba target";
      showPracticeFeedback(
        "warn",
        "ball",
        "Status tercatat: Sudah mencoba (" + modeLabel + ", hasil " + latest.count + " dari 5). Kamu bisa mengulang lagi kapan saja."
      );
    }
  }

  function renderPracticeMode(mode) {
    activeMode = mode;
    document.querySelectorAll(".mode-tabs [data-mode]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-mode") === mode));
    });

    var host = document.getElementById("practice-host");
    var latest = Progress.getPractice(mod.id);
    var prefillCount = latest && typeof latest.count === "number" ? String(latest.count) : "";
    var prefillChecks = latest && Array.isArray(latest.checks) ? latest.checks : [false, false, false];

    if (mode === "amati") {
      host.innerHTML =
        '<div class="practice-panel">' +
        "<h3>Mode: Amati saja</h3>" +
        "<p>" + UI.escapeHtml(mod.latihan.amati) + "</p>" +
        '<p class="field-help" style="margin-top:8px">Mode pengamatan tidak mewajibkan angka dan tidak mengaktifkan status target praktik.</p>' +
        '<div class="row" style="margin-top:14px">' +
        '<button type="button" class="cta" id="btn-save-observe">Simpan latihan pengamatan</button>' +
        "</div>" +
        "</div>";

      document.getElementById("btn-save-observe").addEventListener("click", function () {
        Progress.savePractice(mod.id, {
          mode: "amati",
          count: null,
          checks: [false, false, false],
          status: "pengamatan"
        });
        refreshStatuses();
        renderSavedSummary();
      });
      return;
    }

    var isTarget = mode === "target";
    var checksHtml = mod.latihan.cek.map(function (label, idx) {
      return (
        '<label class="check-item">' +
        '<input type="checkbox" name="cek-' + idx + '" value="1"' + (prefillChecks[idx] ? " checked" : "") + ">" +
        "<span>" + UI.escapeHtml(label) + "</span>" +
        "</label>"
      );
    }).join("");

    var quickNumsHtml = [0, 1, 2, 3, 4, 5].map(function (n) {
      return (
        '<button type="button" class="quick-num" data-num="' + n + '" aria-pressed="' + String(prefillCount === String(n)) + '">' +
        n +
        "</button>"
      );
    }).join("");

    host.innerHTML =
      '<div class="practice-panel">' +
      "<h3>Mode: " + (isTarget ? "Coba target" : "Coba perlahan") + "</h3>" +
      "<p>" + UI.escapeHtml(isTarget ? mod.latihan.target : mod.latihan.perlahan) + "</p>" +
      '<form class="practice-form" id="practice-form" novalidate>' +
      "<div>" +
      '<label class="field-label" for="practice-count">' + UI.escapeHtml(mod.latihan.inputLabel) + "</label>" +
      '<span class="field-help">' + UI.escapeHtml(mod.latihan.inputHelp) + " " +
      (isTarget ? UI.escapeHtml(mod.latihan.targetRuleText) : "Latihan santai ini tidak dihitung sebagai target 5 percobaan penuh.") +
      "</span>" +
      '<div class="count-row">' +
      '<input class="num-input" id="practice-count" name="count" type="text" inputmode="numeric" autocomplete="off" value="' + UI.escapeHtml(prefillCount) + '" placeholder="0–5">' +
      '<div class="quick-nums" role="group" aria-label="Pilih angka cepat">' + quickNumsHtml + "</div>" +
      "</div>" +
      "</div>" +
      '<fieldset class="check-list">' +
      "<legend>Tanda cek mandiri</legend>" +
      checksHtml +
      "</fieldset>" +
      '<div class="row">' +
      '<button type="submit" class="cta">Simpan hasil latihan</button>' +
      "</div>" +
      "</form>" +
      "</div>";

    var form = document.getElementById("practice-form");
    var input = document.getElementById("practice-count");
    var quickBtns = Array.prototype.slice.call(form.querySelectorAll(".quick-num"));

    function syncQuickBtns(val) {
      quickBtns.forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-num") === val));
      });
    }

    quickBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var val = btn.getAttribute("data-num");
        input.value = val;
        input.setAttribute("aria-invalid", "false");
        syncQuickBtns(val);
      });
    });

    input.addEventListener("input", function () {
      syncQuickBtns(input.value.trim());
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var raw = input.value.trim();

      // Validasi ketat: wajib diisi dan harus bilangan bulat 0..5
      if (raw === "" || !/^\d+$/.test(raw)) {
        input.setAttribute("aria-invalid", "true");
        showPracticeFeedback("err", "alert", "Masukkan bilangan bulat dari 0 sampai 5 sebelum menyimpan hasil latihan.");
        input.focus();
        return;
      }

      var count = Number(raw);
      if (!Number.isInteger(count) || count < 0 || count > 5) {
        input.setAttribute("aria-invalid", "true");
        showPracticeFeedback("err", "alert", "Angka harus berada di antara 0 dan 5.");
        input.focus();
        return;
      }

      input.setAttribute("aria-invalid", "false");
      var checks = mod.latihan.cek.map(function (_, idx) {
        var cb = form.querySelector('input[name="cek-' + idx + '"]');
        return Boolean(cb && cb.checked);
      });
      var allChecked = checks.every(Boolean);
      var metTarget = isTarget && count >= mod.latihan.targetMinCount && allChecked;
      var newStatus = metTarget ? "tercapai" : "mencoba";

      Progress.savePractice(mod.id, {
        mode: mode,
        count: count,
        checks: checks,
        status: newStatus
      });
      refreshStatuses();
      renderSavedSummary();
    });
  }

  document.querySelectorAll(".mode-tabs [data-mode]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderPracticeMode(btn.getAttribute("data-mode"));
    });
  });

  renderPracticeMode(activeMode);
  renderSavedSummary();

  // Refleksi mengarahkan kembali ke fase terkait
  var reflectBtns = Array.prototype.slice.call(document.querySelectorAll("[data-reflect]"));
  reflectBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var phaseIdx = Number(btn.getAttribute("data-reflect"));
      Progress.saveReflection(mod.id, phaseIdx);
      reflectBtns.forEach(function (other) {
        other.setAttribute("aria-pressed", String(other === btn));
      });
      player.jumpToPhase(phaseIdx);
      var statusEl = document.getElementById("reflect-status");
      if (statusEl) {
        statusEl.textContent = "Kembali ke Fase " + (phaseIdx + 1) + ": " + mod.fase[phaseIdx].nama + ".";
      }
      var stagePanel = document.getElementById("stage-panel");
      if (stagePanel) {
        stagePanel.scrollIntoView({ behavior: "auto", block: "center" });
        stagePanel.focus();
      }
      UI.renderStorageNotice();
    });
  });

  // Tombol Tandai sudah dipelajari (manual, tidak otomatis)
  var completeBtn = document.getElementById("btn-complete");
  function renderCompleteBtn() {
    var done = Progress.isCompleted(mod.id);
    if (done) {
      completeBtn.className = "btn-done";
      completeBtn.setAttribute("aria-pressed", "true");
      completeBtn.innerHTML = UI.icon("check") + "Sudah dipelajari (batal?)";
    } else {
      completeBtn.className = "cta";
      completeBtn.setAttribute("aria-pressed", "false");
      completeBtn.innerHTML = "Tandai sudah dipelajari";
    }
  }

  completeBtn.addEventListener("click", function () {
    Progress.toggleCompleted(mod.id);
    renderCompleteBtn();
    refreshStatuses();
  });

  renderCompleteBtn();
})(window);

