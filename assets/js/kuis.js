/* BasketLab v1.0 · Pengendali halaman Kuis 10 soal */
(function (root) {
  "use strict";

  var UI = root.BasketLab.UI;
  var Progress = root.BasketLab.Progress;
  var BANK_SOAL = root.BasketLab.BANK_SOAL;
  var getMateri = root.BasketLab.getMateri;

  UI.renderShell("kuis");

  var main = document.getElementById("main");
  var session = null;

  function shuffle(list) {
    var arr = list.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function startSession() {
    session = {
      order: shuffle(BANK_SOAL),
      index: 0,
      selectedIndex: -1,
      checked: false,
      answersById: {},
      correctCount: 0
    };
    renderQuestion();
  }

  function topicHref(topik) {
    if (topik === "tentang") return "./tentang.html#keselamatan";
    return "./modul.html?teknik=" + encodeURIComponent(topik);
  }

  function topicLinkText(topik) {
    if (topik === "tentang") return "Lihat panduan keselamatan";
    var m = getMateri(topik);
    return m ? "Tinjau materi " + m.nama : "Lihat materi";
  }

  function renderQuestion() {
    var q = session.order[session.index];
    var total = session.order.length;
    var pct = Math.round(((session.index) / total) * 100);
    session.selectedIndex = -1;
    session.checked = false;

    var optionsHtml = q.pilihan.map(function (opt, i) {
      return (
        '<button type="button" class="answer-btn" data-opt="' + i + '" aria-pressed="false">' +
        '<span class="letter">' + "ABCD".charAt(i) + "</span>" +
        "<span>" + UI.escapeHtml(opt) + "</span>" +
        "</button>"
      );
    }).join("");

    main.innerHTML =
      '<div class="kicker">Evaluasi pengetahuan · Soal ' + (session.index + 1) + " dari " + total + "</div>" +
      "<h1>Uji pemahaman</h1>" +
      '<div class="quiz-meta">' +
      '<div class="quiz-track" aria-hidden="true"><span style="width:' + pct + '%"></span></div>' +
      '<span style="font-size:14px;color:var(--muted)">Target mandiri: <strong>80/100</strong></span>' +
      "</div>" +
      '<section class="block panel" aria-label="Pertanyaan kuis">' +
      '<span class="pill" style="margin-bottom:12px">' + UI.escapeHtml(q.labelTopik) + "</span>" +
      '<strong class="quiz-question" id="q-text">' + UI.escapeHtml(q.pertanyaan) + "</strong>" +
      '<div id="options-host" role="group" aria-labelledby="q-text">' + optionsHtml + "</div>" +
      '<div id="quiz-feedback" aria-live="polite"></div>' +
      '<div class="row" style="margin-top:18px">' +
      '<button type="button" id="btn-submit" class="cta" disabled>Periksa jawaban</button>' +
      "</div>" +
      "</section>" +
      '<a class="back" href="./index.html#belajar">' + UI.icon("left") + " Kembali ke materi</a>";

    var optBtns = Array.prototype.slice.call(document.querySelectorAll(".answer-btn"));
    var submitBtn = document.getElementById("btn-submit");
    var feedbackHost = document.getElementById("quiz-feedback");

    optBtns.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        if (session.checked) return;
        session.selectedIndex = i;
        optBtns.forEach(function (b, bi) {
          b.setAttribute("aria-pressed", String(bi === i));
        });
        submitBtn.disabled = false;
      });
    });

    submitBtn.addEventListener("click", function () {
      // Sudah diperiksa: tombol berfungsi sebagai "Lanjut" / "Lihat hasil"
      if (session.checked) {
        if (session.index < total - 1) {
          session.index += 1;
          renderQuestion();
          root.scrollTo(0, 0);
        } else {
          renderResult();
          root.scrollTo(0, 0);
        }
        return;
      }

      if (session.selectedIndex < 0) return;

      // Kunci jawaban berdasarkan ID agar klik ganda tidak pernah menambah skor dua kali
      session.checked = true;
      var isCorrect = session.selectedIndex === q.kunci;
      if (!Object.prototype.hasOwnProperty.call(session.answersById, q.id)) {
        session.answersById[q.id] = {
          selected: session.selectedIndex,
          correct: isCorrect,
          topik: q.topik,
          labelTopik: q.labelTopik
        };
        if (isCorrect) {
          session.correctCount += 1;
        }
      }

      optBtns.forEach(function (b, bi) {
        b.disabled = true;
        if (bi === q.kunci) {
          b.classList.add("is-correct");
        } else if (bi === session.selectedIndex && !isCorrect) {
          b.classList.add("is-wrong");
        }
      });

      var letterCorrect = "ABCD".charAt(q.kunci);
      var heading = isCorrect
        ? "Benar! "
        : "Belum tepat. Jawaban benar: " + letterCorrect + ". ";

      feedbackHost.innerHTML =
        '<div class="feedback-box ' + (isCorrect ? "feedback-box--ok" : "feedback-box--err") + '">' +
        UI.icon(isCorrect ? "check" : "x") +
        "<p><strong>" + UI.escapeHtml(heading) + "</strong>" +
        UI.escapeHtml(q.pembahasan) + " " +
        '<a class="inline-link" href="' + topicHref(q.topik) + '">' + UI.escapeHtml(topicLinkText(q.topik)) + "</a></p>" +
        "</div>";

      submitBtn.textContent = session.index === total - 1 ? "Lihat hasil" : "Lanjut";
    });
  }

  function renderResult() {
    var total = session.order.length;
    var correct = session.correctCount;
    var score = correct * 10;

    var missedTopicMap = {};
    var missedOrder = [];
    Object.keys(session.answersById).forEach(function (id) {
      var ans = session.answersById[id];
      if (!ans.correct && !missedTopicMap[ans.topik]) {
        missedTopicMap[ans.topik] = true;
        missedOrder.push(ans.topik);
      }
    });

    Progress.saveQuizResult({
      score: score,
      correct: correct,
      total: total,
      missedTopics: missedOrder
    });
    UI.renderStorageNotice();

    var statusPill = score >= 80
      ? '<span class="pill pill--ok">' + UI.icon("check") + "Target pengetahuan tercapai (≥ 80)</span>"
      : '<span class="pill pill--warn">' + UI.icon("alert") + "Belum mencapai target 80</span>";

    var summaryText;
    if (correct === total) {
      summaryText = correct + " dari " + total + " benar. Semua pertanyaan terjawab tepat. Jika ingin memantapkan gerak, kamu tetap bisa mengulang salah satu modul pilihanmu.";
    } else if (score >= 80) {
      summaryText = correct + " dari " + total + " benar. Pemahamanmu sudah baik. Tinjau kembali topik yang terlewat di bawah untuk makin mantap.";
    } else {
      var firstMissed = missedOrder[0];
      var hintMap = {
        dribbling: "menggiring bola dan arah pandangan",
        passing: "posisi tangan dan langkah saat mengoper",
        shooting: "posisi seimbang, tangan pendamping, dan gerak lanjutan menembak",
        tentang: "persiapan keselamatan sebelum latihan"
      };
      summaryText = correct + " dari " + total + " benar. Coba tinjau lagi " + (hintMap[firstMissed] || "materi terkait") + ".";
    }

    var recHtml = "";
    if (missedOrder.length > 0) {
      var listItems = missedOrder.map(function (topik) {
        var title = topik === "tentang"
          ? "Keselamatan latihan"
          : (getMateri(topik) ? getMateri(topik).nama + " — " + getMateri(topik).subjudul : topik);
        return (
          "<li>" +
          "<span><strong>" + UI.escapeHtml(title) + "</strong></span>" +
          '<a class="btn-secondary" href="' + topicHref(topik) + '">' + UI.escapeHtml(topicLinkText(topik)) + " " + UI.icon("right") + "</a>" +
          "</li>"
        );
      }).join("");

      recHtml =
        '<section class="block panel">' +
        "<h2>Topik yang perlu diulang</h2>" +
        "<p>Saran ini disesuaikan dengan soal yang masih keliru pada sesi kuis tadi.</p>" +
        '<ul class="result-recs">' + listItems + "</ul>" +
        "</section>";
    } else {
      recHtml =
        '<section class="block panel">' +
        "<h2>Bagus sekali!</h2>" +
        "<p>Tidak ada topik yang salah pada percobaan ini. Kamu bisa mengulang modul mana pun untuk latihan pengamatan atau praktik mandiri.</p>" +
        '<div class="row" style="margin-top:14px">' +
        '<a class="btn-secondary" href="./index.html#belajar">Pilih modul untuk diulang ' + UI.icon("right") + "</a>" +
        "</div>" +
        "</section>";
    }

    main.innerHTML =
      '<div class="kicker">Hasil kuis</div>' +
      "<h1>Skor akhir</h1>" +
      '<section class="block panel">' +
      '<div class="result-score">' +
      '<span class="result-big">' + score + "</span>" +
      "<span><strong>" + correct + " dari " + total + " benar</strong></span>" +
      statusPill +
      "</div>" +
      "<p>" + UI.escapeHtml(summaryText) + "</p>" +
      '<div class="feedback-box feedback-box--info" style="margin-top:16px">' +
      UI.icon("info") +
      "<p>Skor kuis mengukur pemahaman konsep, bukan penguasaan fisik di lapangan. Periksa keterampilan gerak lewat bagian Coba sendiri pada tiap modul.</p>" +
      "</div>" +
      '<div class="row" style="margin-top:18px">' +
      '<button type="button" class="cta" id="btn-retry">' + UI.icon("again") + " Coba lagi</button>" +
      '<a class="btn-secondary" href="./index.html#belajar">Kembali ke materi ' + UI.icon("right") + "</a>" +
      "</div>" +
      "</section>" +
      recHtml;

    document.getElementById("btn-retry").addEventListener("click", function () {
      // Hanya mengatur ulang sesi kuis, progres belajar dan latihan tetap aman
      startSession();
      root.scrollTo(0, 0);
    });
  }

  // Expose ringan untuk pengujian terotomasi tanpa mengubah alur pengguna normal
  root.BasketLab.QuizDebug = {
    getSession: function () {
      return {
        orderIds: session ? session.order.map(function (q) { return q.id; }) : [],
        index: session ? session.index : 0,
        correctCount: session ? session.correctCount : 0,
        checked: session ? session.checked : false
      };
    },
    getCurrentQuestion: function () {
      return session && session.order[session.index] ? session.order[session.index] : null;
    }
  };

  startSession();
})(window);

