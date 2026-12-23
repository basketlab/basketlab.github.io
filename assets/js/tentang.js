/* BasketLab v1.0 · Pengendali halaman Tentang & Sumber */
(function (root) {
  "use strict";

  var UI = root.BasketLab.UI;
  var Progress = root.BasketLab.Progress;
  var KESELAMATAN_UMUM = root.BasketLab.KESELAMATAN_UMUM;
  var RUJUKAN_UTAMA = root.BasketLab.RUJUKAN_UTAMA;

  UI.renderShell("tentang");

  var main = document.getElementById("main");

  var refsHtml = RUJUKAN_UTAMA.map(function (r) {
    return (
      "<li>" +
      '<strong><a class="inline-link" href="' + UI.escapeHtml(r.url) + '" target="_blank" rel="noopener noreferrer">' +
      UI.escapeHtml(r.judul) + "</a></strong>" +
      "<div>" + UI.escapeHtml(r.peran) + "</div>" +
      "</li>"
    );
  }).join("");

  var safetyHtml = KESELAMATAN_UMUM.map(function (s) {
    return "<li>" + UI.escapeHtml(s) + "</li>";
  }).join("");

  main.innerHTML =
    '<div class="kicker">Tentang BasketLab</div>' +
    "<h1>Belajar sesuai ritmemu.</h1>" +
    "<p style=\"margin-top:8px\">BasketLab membantu pemula mempelajari bola basket dasar langkah demi langkah. Pilih teknik, amati gerakannya, lalu coba sesuai fasilitas yang ada.</p>" +
    '<section class="block panel author-card" aria-labelledby="judul-penyusun">' +
    '<h2 id="judul-penyusun">Penyusun</h2>' +
    '<dl class="author-meta">' +
    '<div class="author-item">' +
    "<dt>Nama</dt>" +
    '<dd class="author-name">Firman Rizki Hidayattuloh</dd>' +
    "</div>" +
    '<div class="author-item">' +
    "<dt>NIM</dt>" +
    '<dd class="author-nim">24521317</dd>' +
    "</div>" +
    '<div class="author-item author-item--wide">' +
    "<dt>Institusi</dt>" +
    "<dd>Sekolah Tinggi Keguruan dan Ilmu Pendidikan (STKIP) Pasundan Cimahi</dd>" +
    "</div>" +
    "</dl>" +
    "</section>" +
    '<section class="block panel">' +
    "<h2>Cara menggunakan &amp; keterbatasan</h2>" +
    "<ul>" +
    "<li>Buka salah satu teknik dari Beranda: <strong>Dribbling</strong>, <strong>Passing</strong>, atau <strong>Shooting</strong>.</li>" +
    "<li>Gunakan kontrol <strong>Putar</strong>, <strong>Jeda</strong>, <strong>Sebelumnya</strong>, <strong>Berikutnya</strong>, <strong>Ulangi</strong>, dan kecepatan <strong>0,5× / 1×</strong> untuk mengamati tiap fase.</li>" +
    "<li>Jika tidak ada bola, pasangan, atau ring, pilih mode <strong>Amati saja</strong>.</li>" +
    "<li>Status latihan menggunakan laporan mandiri dan tidak menggantikan umpan balik langsung dari pelatih atau pengajar. Skor kuis hanya menilai pengetahuan, bukan keterampilan fisik.</li>" +
    "</ul>" +
    "</section>" +
    '<section class="block panel" id="keselamatan">' +
    "<h2>Ringkasan keselamatan latihan</h2>" +
    "<ul>" + safetyHtml + "</ul>" +
    "</section>" +
    '<section class="block panel">' +
    "<h2>Rujukan materi</h2>" +
    '<ul class="about-list">' + refsHtml + "</ul>" +
    "</section>" +
    '<section class="block panel">' +
    "<h2>Kredit aset, lisensi &amp; penggunaan AI</h2>" +
    '<ul class="about-list">' +
    "<li><strong>Ilustrasi beranda (atlet.webp / atlet.png):</strong> Ilustrasi orisinal dekoratif yang dibuat dengan bantuan AI untuk konsep visual BasketLab.</li>" +
    "<li><strong>Logo, ikon, figur SVG, dan kode antarmuka:</strong> Disusun sebagai SVG/HTML/CSS/JS lokal dengan bantuan AI. Ketepatan anatomi gerak, sudut sendi, dan isi materi tetap perlu ditinjau manusia atau pengajar olahraga karena AI bukan sumber otoritatif teknik olahraga.</li>" +
    "<li><strong>Huruf lokal:</strong> Barlow Condensed (Bold &amp; Bold Italic) dan DM Sans (Regular &amp; Bold) di bawah <em>SIL Open Font License 1.1</em>. Berkas lisensi disertakan secara lokal: " +
    '<a class="inline-link" href="./assets/fonts/barlow-condensed-OFL.txt">barlow-condensed-OFL.txt</a> dan ' +
    '<a class="inline-link" href="./assets/fonts/dm-sans-OFL.txt">dm-sans-OFL.txt</a>.</li>' +
    "<li><strong>Privasi:</strong> Situs ini tidak meminta akun, tidak mengirim data ke server, dan tidak menyimpan nama atau data pribadi pengunjung.</li>" +
    "</ul>" +
    "</section>" +
    '<section class="block panel" aria-labelledby="judul-data">' +
    '<h2 id="judul-data">Penyimpanan &amp; hapus progres</h2>' +
    "<p>Data progres (modul terakhir, materi ditandai dipelajari, catatan latihan, refleksi, dan skor kuis terakhir) disimpan hanya di peramban dan perangkat ini dengan kunci <code>basketlab:v1</code>. Jika penyimpanan perangkat diblokir atau rusak, situs memakai memori sesi sementara.</p>" +
    '<div class="row" style="margin-top:16px">' +
    '<button type="button" class="btn-danger" id="btn-reset-open">' + UI.icon("trash") + " Hapus progres di perangkat ini</button>" +
    "</div>" +
    '<div id="reset-confirm-host" aria-live="polite"></div>' +
    "</section>";

  var openBtn = document.getElementById("btn-reset-open");
  var host = document.getElementById("reset-confirm-host");

  function renderConfirm() {
    host.innerHTML =
      '<div class="confirm-box" role="alertdialog" aria-labelledby="confirm-title">' +
      '<p id="confirm-title"><strong>Hapus semua progres BasketLab di perangkat ini?</strong> Hanya data milik <code>basketlab:v1</code> yang akan dihapus. Tindakan ini tidak bisa dibatalkan.</p>' +
      '<div class="row">' +
      '<button type="button" class="btn-danger" id="btn-reset-yes">Ya, hapus progres</button>' +
      '<button type="button" class="btn-secondary" id="btn-reset-cancel">Batal</button>' +
      "</div>" +
      "</div>";

    document.getElementById("btn-reset-cancel").addEventListener("click", function () {
      host.innerHTML = "";
      openBtn.focus();
    });

    document.getElementById("btn-reset-yes").addEventListener("click", function () {
      Progress.clearAll();
      UI.updateHeaderProgress();
      UI.renderStorageNotice();
      host.innerHTML =
        '<div class="feedback-box feedback-box--ok" role="status" style="margin-top:14px">' +
        UI.icon("check") +
        "<p>Progres BasketLab di perangkat ini telah dihapus.</p>" +
        "</div>";
    });
  }

  openBtn.addEventListener("click", renderConfirm);
})(window);

