/* BasketLab v1.0 · Data materi teknik, tujuan belajar, keselamatan, dan rujukan */
(function (root) {
  "use strict";

  var BALL_ART =
    '<circle r="31" fill="#ff8528"/>' +
    '<path d="M-29 -8A31 31 0 0 0 30 8Q7 35 -29 -8" fill="#e74c11" stroke="none"/>' +
    '<path d="M-31 0H31M0 -31V31M-19 -24Q7 0 -19 24M19 -24Q-7 0 19 24" fill="none"/>';

  function bTag(x, y, s) {
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ') rotate(-25)" stroke="#181b20" stroke-width="2.7">' + BALL_ART + "</g>";
  }

  var MATERI = [
    {
      id: "dribbling",
      nomor: "01",
      nama: "Dribbling",
      subjudul: "Menggiring bola di tempat",
      istilah: "Memantulkan bola secara terkendali dengan satu tangan.",
      deskripsi: "Latih kendali jari, tinggi pantulan, dan pandangan ke depan.",
      alat: "Bola & lantai rata · bisa tanpa alat",
      target: "Coba 5 pantulan berurutan di tempat dengan pandangan ke depan.",
      fase: [
        {
          nama: "Siap",
          petunjuk: "Arahkan pandangan ke depan.",
          deskripsi: "Atlet menjaga posisi seimbang dengan lutut sedikit ditekuk dan bola di sisi tubuh."
        },
        {
          nama: "Dorong",
          petunjuk: "Kendalikan bola dengan jari dan pergelangan.",
          deskripsi: "Tangan mendorong bola ke bawah di sisi tubuh, bukan menepuk dengan telapak."
        },
        {
          nama: "Pantul",
          petunjuk: "Jaga tinggi pantulan sekitar pinggang atau lebih rendah.",
          deskripsi: "Bola menyentuh lantai lalu mulai memantul kembali ke atas."
        },
        {
          nama: "Kendalikan",
          petunjuk: "Jaga bola tetap dekat.",
          deskripsi: "Tangan menyambut pantulan dari atas dengan jari lentur dan kembali ke posisi siap."
        }
      ],
      kesalahan: "Mata terus mengikuti bola ke bawah sehingga sulit melihat situasi sekitar.",
      perbaikan: "Perlambat pantulan lalu pilih satu titik pandang setinggi mata di depanmu.",
      rujukan: {
        label: "Jr. NBA — How to Dribble a Basketball",
        url: "https://jr.nba.com/how-to-dribble-a-basketball/"
      },
      latihan: {
        amati: "Tanpa bola, amati keempat fase di atas. Sebutkan urutannya dan tunjukkan pada fase mana arah bola berubah dari turun menjadi naik.",
        perlahan: "Mulai dengan satu atau dua pantulan pelan di tempat. Jaga agar telinga dan mata tetap menghadap ke depan. Catat rentetan terpanjangmu (0–5).",
        target: "Coba lakukan 5 pantulan berurutan di tempat dengan satu tangan.",
        inputLabel: "Pantulan berurutan terbaikmu (0–5)",
        inputHelp: "Pilih angka di bawah atau ketik 0 sampai 5.",
        targetMinCount: 5,
        targetRuleText: "Target tercapai bila 5 pantulan berurutan dan semua tanda cek terpenuhi.",
        cek: [
          "Pandangan ke depan",
          "Jari mengendalikan bola",
          "Tinggi pantulan terkendali"
        ]
      },
      cardSvg:
        '<svg class="draw" viewBox="0 0 140 118" fill="none" stroke="#ff862e" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<ellipse cx="79" cy="103" rx="39" ry="5" fill="#302722" stroke="none"/>' +
        '<path d="M38 95L21 48M38 95L24 86M38 95L41 77M113 94L126 52M118 66L126 52L130 67"/>' +
        bTag(78, 65, 1.05) +
        "</svg>"
    },
    {
      id: "passing",
      nomor: "02",
      nama: "Passing",
      subjudul: "Operan dada",
      istilah: "Operan lurus dua tangan (chest pass) dari depan dada.",
      deskripsi: "Arahkan operan dengan langkah mantap dan ibu jari ke bawah.",
      alat: "Bola & dinding/pasangan · bisa tanpa alat",
      target: "Arahkan minimal 3 dari 5 operan dada tepat ke sasaran.",
      fase: [
        {
          nama: "Siap",
          petunjuk: "Lihat sasaran.",
          deskripsi: "Pegang bola dengan dua tangan di depan dada sambil mengarahkan pandangan ke sasaran."
        },
        {
          nama: "Langkah",
          petunjuk: "Jaga keseimbangan.",
          deskripsi: "Satu kaki melangkah ke depan menuju arah sasaran untuk memberi tumpuan stabil."
        },
        {
          nama: "Lepas",
          petunjuk: "Dorong bola ke arah dada penerima.",
          deskripsi: "Kedua lengan memanjang lurus ke depan menuju titik sasaran."
        },
        {
          nama: "Akhiri",
          petunjuk: "Arahkan tangan ke sasaran.",
          deskripsi: "Pergelangan bergerak dan ibu jari mengarah ke bawah saat bola tiba di sasaran."
        }
      ],
      kesalahan: "Arah operan melenceng karena kaki tidak melangkah ke sasaran.",
      perbaikan: "Dekatkan jarak ke sasaran dan periksa arah langkah sebelum menambah tenaga.",
      rujukan: {
        label: "Jr. NBA — Rookie Practice Plans (Stationary Wall Passing – Chest)",
        url: "https://jr.nba.com/basketball-practice-plans/rookie"
      },
      latihan: {
        amati: "Tanpa area lempar atau pasangan, amati keempat fase dan tirukan urutan gerak dari dada hingga lengan lurus tanpa melepaskan bola.",
        perlahan: "Sepakati sasaran dengan pasangan yang siap, atau gunakan tanda pada dinding yang diizinkan jauh dari kaca dan orang lain. Latih perlahan dan catat jumlah yang tepat sasaran (0–5).",
        target: "Lakukan 5 operan dada ke sasaran yang disepakati.",
        inputLabel: "Operan tepat sasaran (0–5)",
        inputHelp: "Pilih angka di bawah atau ketik 0 sampai 5.",
        targetMinCount: 3,
        targetRuleText: "Target tercapai bila minimal 3 dari 5 operan tepat sasaran dan semua tanda cek terpenuhi.",
        cek: [
          "Posisi awal di depan dada",
          "Langkah menuju sasaran",
          "Lengan mengikuti arah operan"
        ]
      },
      cardSvg:
        '<svg class="draw" viewBox="0 0 140 118" fill="none" stroke="#ff862e" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M17 43H67M4 57H47M22 69H59M36 83H74" stroke="#ff862e"/>' +
        '<path d="M32 34H52M9 74H18M25 94H51" stroke="#6e4834"/>' +
        bTag(88, 62, 1.1) +
        "</svg>"
    },
    {
      id: "shooting",
      nomor: "03",
      nama: "Shooting",
      subjudul: "Tembakan jarak dekat",
      istilah: "Tembakan berdiri (set shot) tanpa melompat, diakhiri gerak lanjutan (follow-through).",
      deskripsi: "Latih posisi kaki seimbang, tangan pendamping, dan gerak lanjutan.",
      alat: "Bola & ring · bisa tanpa alat",
      target: "Tunjukkan posisi seimbang, pandangan, dan gerak lanjutan pada minimal 3 dari 5 percobaan.",
      fase: [
        {
          nama: "Seimbang",
          petunjuk: "Ambil posisi stabil dekat ring.",
          deskripsi: "Kedua kaki menopang tubuh dengan nyaman dan lutut sedikit ditekuk."
        },
        {
          nama: "Bidik",
          petunjuk: "Pilih satu titik pada ring.",
          deskripsi: "Tangan penembak menopang bola dari bawah, sementara tangan pendamping menjaga keseimbangan di samping."
        },
        {
          nama: "Lepas",
          petunjuk: "Lepaskan bola lewat ujung jari tangan penembak.",
          deskripsi: "Tubuh dan lengan melurus ke atas sementara tangan pendamping berhenti mendorong."
        },
        {
          nama: "Gerak lanjutan",
          petunjuk: "Pertahankan posisi tangan sesaat.",
          deskripsi: "Pergelangan melentik ke depan dan lengan terangkat saat bola melengkung menuju ring."
        }
      ],
      kesalahan: "Kedua tangan ikut mendorong bola sehingga arah tembakan berubah.",
      perbaikan: "Ulangi perlahan dari jarak lebih dekat dan fokuskan tangan pendamping hanya sebagai penyeimbang.",
      rujukan: {
        label: "Jr. NBA — How to Shoot a Basketball",
        url: "https://jr.nba.com/shooting/"
      },
      latihan: {
        amati: "Tanpa ring atau ruang memadai, amati posisi kedua tangan pada tiap fase lalu tirukan gerakan lengan dan pergelangan tanpa melempar bola.",
        perlahan: "Berdiri pada jarak nyaman dekat ring tanpa melompat. Fokus pada keseimbangan, pandangan, dan gerak lanjutan — terlepas dari bola masuk atau meleset.",
        target: "Lakukan 5 percobaan tembakan jarak dekat. Hitung yang memenuhi ketiga tanda cek (masuk atau meleset tidak masalah).",
        inputLabel: "Percobaan yang sesuai tanda cek (0–5)",
        inputHelp: "Pilih angka di bawah atau ketik 0 sampai 5.",
        targetMinCount: 3,
        targetRuleText: "Target tercapai bila minimal 3 dari 5 percobaan memenuhi semua tanda cek.",
        cek: [
          "Posisi seimbang",
          "Mata tertuju pada sasaran",
          "Gerak lanjutan tangan tampak"
        ]
      },
      cardSvg:
        '<svg class="draw" viewBox="0 0 140 118" fill="none" stroke="#ff862e" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<g stroke="#9299a4"><path d="M39 53L49 98H90L102 53M51 56L91 90M70 56L96 76M89 56L48 90M70 56L44 76M42 69L76 98M99 69L65 98"/></g>' +
        '<path d="M30 49V19H112V49M53 47V32H89V47" stroke="#616873"/>' +
        '<path d="M36 52H105" stroke-width="6"/>' +
        bTag(111, 28, 0.6) +
        "</svg>"
    }
  ];

  var TUJUAN_BELAJAR = [
    {
      label: "Dribbling",
      judul: "5 pantulan berurutan di tempat",
      detail: "Satu tangan, pandangan ke depan, dan bola tetap terkendali."
    },
    {
      label: "Passing",
      judul: "3 dari 5 operan dada tepat sasaran",
      detail: "Gunakan langkah kaki menuju sasaran dan dorongan lurus dua tangan."
    },
    {
      label: "Shooting",
      judul: "3 dari 5 percobaan memenuhi gerak dasar",
      detail: "Posisi seimbang, mata ke ring, dan gerak lanjutan tangan (masuk atau meleset tidak masalah)."
    },
    {
      label: "Kuis",
      judul: "Minimal 8 dari 10 jawaban benar",
      detail: "Menguji pemahaman teknik dan keselamatan, terpisah dari latihan fisik."
    }
  ];

  var KESELAMATAN_RINGKAS = "Lakukan pemanasan ringan, pastikan lantai rata dan kering, jauhkan ponsel dari jalur bola, dan berhenti bila terasa sakit atau lelah.";

  var KESELAMATAN_UMUM = [
    "Periksa permukaan yang rata dan kering serta ruang bebas hambatan.",
    "Cek kondisi bola, gunakan alas kaki yang nyaman, dan jaga jarak aman dari orang lain maupun kaca.",
    "Lakukan pemanasan ringan sesuai kemampuan, misalnya berjalan di tempat dan menggerakkan lengan bertahap.",
    "Letakkan ponsel atau perangkat di luar jalur bola sebelum mencoba.",
    "Minum air secukupnya dan berhenti kapan saja jika terasa sakit atau sangat lelah."
  ];

  var RUJUKAN_UTAMA = [
    {
      judul: "Jr. NBA — How to Dribble a Basketball",
      peran: "Rujukan kontrol jari, pandangan ke depan, dan tinggi pantulan.",
      url: "https://jr.nba.com/how-to-dribble-a-basketball/"
    },
    {
      judul: "Jr. NBA — Rookie Practice Plans",
      peran: "Rujukan operan dada dua tangan dan latihan Stationary Wall Passing – Chest.",
      url: "https://jr.nba.com/basketball-practice-plans/rookie"
    },
    {
      judul: "Jr. NBA — How to Shoot a Basketball",
      peran: "Rujukan keseimbangan, tangan pendamping, sasaran, dan gerak lanjutan.",
      url: "https://jr.nba.com/shooting/"
    },
    {
      judul: "AAOS OrthoInfo — A Guide to Safety for Young Athletes",
      peran: "Rujukan pemanasan, alas kaki, hidrasi, dan penyesuaian terhadap kelelahan.",
      url: "https://orthoinfo.aaos.org/staying-healthy/a-guide-to-safety-for-young-athletes/"
    },
    {
      judul: "GitHub Docs — GitHub Pages",
      peran: "Panduan penerbitan situs statis pada subdirektori repositori.",
      url: "https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages"
    }
  ];

  function getMateri(id) {
    for (var i = 0; i < MATERI.length; i++) {
      if (MATERI[i].id === id) return MATERI[i];
    }
    return null;
  }

  root.BasketLab = root.BasketLab || {};
  root.BasketLab.MATERI = MATERI;
  root.BasketLab.TUJUAN_BELAJAR = TUJUAN_BELAJAR;
  root.BasketLab.KESELAMATAN_RINGKAS = KESELAMATAN_RINGKAS;
  root.BasketLab.KESELAMATAN_UMUM = KESELAMATAN_UMUM;
  root.BasketLab.RUJUKAN_UTAMA = RUJUKAN_UTAMA;
  root.BasketLab.getMateri = getMateri;
})(window);

