/* BasketLab v1.0 · Bank 10 soal kuis orisinal sesuai kisi-kisi PRD bagian 6 */
(function (root) {
  "use strict";

  var BANK_SOAL = [
    {
      id: "D1",
      topik: "dribbling",
      labelTopik: "Dribbling · Pandangan",
      pertanyaan: "Raka selalu menatap bola saat menggiring sehingga tidak melihat temannya yang siap menerima operan. Apa yang sebaiknya ia coba?",
      pilihan: [
        "Memantulkan bola lebih tinggi agar tidak jatuh",
        "Memperlambat pantulan sambil mengarahkan pandangan ke depan",
        "Menambah kecepatan menggiring sambil menunduk",
        "Menggiring bola dengan dua tangan sekaligus"
      ],
      kunci: 1,
      pembahasan: "Pandangan ke depan membantu kamu melihat situasi sekitar dan rekan setim sambil tetap mengendalikan bola."
    },
    {
      id: "D2",
      topik: "dribbling",
      labelTopik: "Dribbling · Kontrol jari",
      pertanyaan: "Bola sering terlepas dan sulit dikendalikan karena kamu menepuknya memakai telapak tangan. Perbaikan apa yang tepat?",
      pilihan: [
        "Menepuk bola lebih keras agar cepat memantul",
        "Mengunci pergelangan tangan agar kaku",
        "Mengendalikan dorongan bola dengan jari dan pergelangan tangan",
        "Menahan bola dengan kedua telapak di setiap pantulan"
      ],
      kunci: 2,
      pembahasan: "Jari dan pergelangan tangan yang lentur membuat arah serta kekuatan pantulan lebih mudah diatur."
    },
    {
      id: "D3",
      topik: "dribbling",
      labelTopik: "Dribbling · Tinggi pantulan",
      pertanyaan: "Saat berlatih menggiring di tempat, pantulan bola terlalu tinggi hingga melewati bahu. Apa yang perlu disesuaikan?",
      pilihan: [
        "Kurangi dorongan agar pantulan terkendali sekitar pinggang atau lebih rendah",
        "Lompat setiap kali menyambut bola",
        "Berdiri tegak tanpa menekuk lutut",
        "Biarkan bola memantul dua kali sebelum dipegang"
      ],
      kunci: 0,
      pembahasan: "Mengurangi dorongan menjaga pantulan tetap rendah dan dekat sehingga bola tidak mudah lepas kendali."
    },
    {
      id: "P1",
      topik: "passing",
      labelTopik: "Passing · Posisi awal",
      pertanyaan: "Untuk melakukan operan dada (chest pass) yang rapi, di mana posisi awal memegang bola yang benar?",
      pilihan: [
        "Di atas kepala dengan satu tangan",
        "Di belakang pinggang dengan dua tangan",
        "Di depan dada dengan dua tangan",
        "Di samping lutut dengan satu tangan"
      ],
      kunci: 2,
      pembahasan: "Memegang bola dengan dua tangan di depan dada memudahkan dorongan lurus ke arah dada penerima."
    },
    {
      id: "P2",
      topik: "passing",
      labelTopik: "Passing · Arah langkah",
      pertanyaan: "Operan dada Dini sering melenceng ke samping karena arah langkah kaki berbeda dengan arah lemparan. Apa yang harus ia perbaiki?",
      pilihan: [
        "Melangkahkan satu kaki ke arah sasaran sebelum mendorong bola",
        "Melangkah mundur agar tenaga lebih besar",
        "Mengoper tanpa menggerakkan kaki sama sekali",
        "Menutup mata agar lebih fokus pada tenaga tangan"
      ],
      kunci: 0,
      pembahasan: "Melangkah ke arah sasaran menjaga keseimbangan tubuh sekaligus membantu mengarahkan operan lebih akurat."
    },
    {
      id: "P3",
      topik: "passing",
      labelTopik: "Passing · Gerak akhir",
      pertanyaan: "Bagaimana tanda gerak akhir operan dada yang tepat setelah bola dilepaskan?",
      pilihan: [
        "Kedua lengan langsung ditekuk ke dada",
        "Lengan memanjang ke depan dengan ibu jari mengarah ke bawah",
        "Satu lengan terangkat tinggi ke belakang kepala",
        "Telapak tangan menghadap ke atas di dekat perut"
      ],
      kunci: 1,
      pembahasan: "Gerak akhir lengan memanjang ke sasaran dengan ibu jari mengarah ke bawah menandakan dorongan pergelangan selesai."
    },
    {
      id: "S1",
      topik: "shooting",
      labelTopik: "Shooting · Tangan pendamping",
      pertanyaan: "Apa peran tangan pendamping saat bersiap melakukan tembakan jarak dekat (set shot)?",
      pilihan: [
        "Mendorong bola bersama-sama dengan tenaga penuh",
        "Menjaga keseimbangan bola di sisi dan berhenti mendorong saat dilepas",
        "Menutup pandangan agar tidak terganggu cahaya",
        "Memutar bola sekuat tenaga dari samping"
      ],
      kunci: 1,
      pembahasan: "Tangan pendamping hanya membantu menstabilkan bola sebelum dilepas oleh ujung jari tangan penembak."
    },
    {
      id: "S2",
      topik: "shooting",
      labelTopik: "Shooting · Jarak awal",
      pertanyaan: "Seseorang baru pertama kali belajar menembak jarak dekat tanpa melompat. Jarak mana yang paling tepat untuk memulai?",
      pilihan: [
        "Dari garis tiga poin agar cepat terbiasa jauh",
        "Dari tengah lapangan supaya tenaga terlatih",
        "Mulai dekat ring sesuai kemampuan agar teknik lebih mudah dijaga",
        "Dari balik papan ring"
      ],
      kunci: 2,
      pembahasan: "Memulai dari jarak dekat memungkinkan pemula fokus pada keseimbangan, pandangan, dan gerak lanjutan tanpa memaksakan tenaga."
    },
    {
      id: "S3",
      topik: "shooting",
      labelTopik: "Shooting · Gerak lanjutan",
      pertanyaan: "Setelah bola lepas dari ujung jari saat menembak, apa yang perlu dilakukan pada tangan penembak?",
      pilihan: [
        "Langsung diturunkan cepat ke samping tubuh",
        "Dikepalkan kuat di depan dada",
        "Diayunkan ke belakang bahu",
        "Pertahankan gerak lanjutan pergelangan melentik dan lengan mengarah ke atas sesaat"
      ],
      kunci: 3,
      pembahasan: "Gerak lanjutan (follow-through) membantu arah dan lengkungan tembakan tetap konsisten."
    },
    {
      id: "A1",
      topik: "tentang",
      labelTopik: "Keselamatan latihan",
      pertanyaan: "Kamu ingin berlatih bola basket, tetapi ruang yang tersedia sangat sempit dan banyak orang lalu-lalang di dekat kaca. Apa pilihan terbaik?",
      pilihan: [
        "Tetap mengoper keras supaya cepat selesai",
        "Pilih mode pengamatan atau pindah ke area yang aman dan bebas hambatan sebelum praktik",
        "Meletakkan ponsel tepat di jalur pantulan bola",
        "Berlatih di permukaan lantai yang licin agar kaki lebih teruji"
      ],
      kunci: 1,
      pembahasan: "Keselamatan selalu diutamakan. Pilih ruang rata, kering, dan jauh dari orang maupun kaca, atau gunakan mode pengamatan tanpa bola."
    }
  ];

  root.BasketLab = root.BasketLab || {};
  root.BasketLab.BANK_SOAL = BANK_SOAL;
})(window);

