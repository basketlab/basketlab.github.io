# BasketLab

Media belajar bola basket dasar interaktif untuk pemula dari masyarakat umum. Dibangun dengan HTML, CSS, JavaScript murni, dan SVG lokal tanpa proses kompilasi (*zero-build*). Siap diterbitkan di GitHub Pages pada subdirektori `/basketlab/`.

## Struktur berkas

```text
basketlab/
├── index.html              # Beranda, tujuan T1–T4, ringkasan progres, dan daftar teknik
├── modul.html              # Templat modul dinamis (?teknik=dribbling|passing|shooting)
├── kuis.html               # Kuis pengetahuan 10 soal dan halaman hasil
├── tentang.html            # Panduan, keselamatan, rujukan, kredit aset, dan hapus progres
├── README.md               # Dokumentasi ini
└── assets/
    ├── css/main.css        # Tema Dark Sport Premium, responsif, fokus, dan pengurangan gerak
    ├── fonts/              # Font lokal Barlow Condensed & DM Sans + berkas lisensi OFL 1.1
    ├── img/                # Ilustrasi hero (atlet.webp teroptimasi + atlet.png cadangan)
    └── js/
        ├── progres.js      # Pengelola penyimpanan lokal basketlab:v1 dengan fallback sesi
        ├── materi.js       # Data modul, tujuan T1–T4, keselamatan, dan rujukan
        ├── ui.js           # Komponen header, footer, ikon SVG, dan notifikasi penyimpanan
        ├── pose.js         # Rig atlet SVG 2D berbasis Forward Kinematics (panjang segmen tetap)
        ├── gerak.js        # Pengendali pemutar animasi (Putar, Jeda, Langkah, Ulangi, 0,5×/1×)
        ├── beranda.js      # Logika Beranda & banner Lanjutkan belajar
        ├── modul.js        # Logika halaman modul, validasi latihan, dan refleksi
        ├── soal.js         # Bank 10 soal kuis (D1–D3, P1–P3, S1–S3, A1)
        ├── kuis.js         # Pengacakan soal, penguncian klik ganda, skor, dan rekomendasi
        └── tentang.js      # Sumber, kredit, dan dialog konfirmasi hapus progres
```

## Menjalankan secara lokal

Untuk mensimulasikan subdirektori `/basketlab/` seperti pada GitHub Pages, jalankan server HTTP lokal dari **folder induk** yang berisi `basketlab/`:

```bash
python3 -m http.server 8080
```

Kemudian buka:

```text
http://127.0.0.1:8080/basketlab/index.html
```

Uji juga tautan langsung modul:
- `http://127.0.0.1:8080/basketlab/modul.html?teknik=dribbling`
- `http://127.0.0.1:8080/basketlab/modul.html?teknik=passing`
- `http://127.0.0.1:8080/basketlab/modul.html?teknik=shooting`
- `http://127.0.0.1:8080/basketlab/modul.html?teknik=tidakada` (uji halaman cadangan ID tidak valid)

## Mengubah materi, pose, dan soal

- **Materi & panduan latihan:** sunting array `MATERI`, `TUJUAN_BELAJAR`, `KESELAMATAN_UMUM`, dan `RUJUKAN_UTAMA` di `assets/js/materi.js`.
- **Pose & animasi SVG:** sunting objek `KEYFRAMES` di `assets/js/pose.js`. Panjang segmen tubuh (`LEN.torso`, `LEN.thigh`, `LEN.shin`, `LEN.upperArm`, `LEN.foreArm`) tetap konstan saat berpindah fase karena posisi sendi dihitung dengan *Forward Kinematics* dari sudut sendi.
- **Bank soal kuis:** sunting array `BANK_SOAL` di `assets/js/soal.js`. Pertahankan `id` unik (`D1`–`D3`, `P1`–`P3`, `S1`–`S3`, `A1`), `topik` (`dribbling`, `passing`, `shooting`, atau `tentang`), empat `pilihan`, dan indeks `kunci` (0–3).

## Logika skor & penyimpanan lokal

- **Skor kuis:** 10 soal diacak setiap sesi tanpa pengulangan. Jawaban dikunci berdasarkan ID pada klik pertama sehingga klik ganda tidak menambah skor. Setiap jawaban benar bernilai **10** (rentang 0–100, target mandiri **80**). Tombol **Coba lagi** hanya mereset sesi kuis tanpa menghapus progres belajar atau catatan latihan.
- **Penyimpanan lokal (`basketlab:v1`):** menyimpan versi skema (`1`), `lastModule`, daftar unik `completed`, ringkasan `practice` per teknik (`mode`, `count` 0–5, `checks`, `status`, `reflectionPhase`), serta skor kuis terakhir (`quiz`).
- **Status belajar dibedakan:** *Materi dipelajari* (ditandai manual), *Latihan pengamatan* (mode tanpa alat, tidak mengaktifkan target praktik), *Sudah mencoba*, dan *Target latihan tercapai* (mode target + hitungan memenuhi batas T1/T2/T3 + seluruh 3 indikator dicentang).
- **Fallback aman:** bila `localStorage` diblokir atau berisi data rusak, situs otomatis beralih ke memori sesi dan menampilkan pemberitahuan di bawah navigasi.
- **Hapus progres:** tombol **Hapus progres di perangkat ini** di halaman Tentang meminta konfirmasi dan hanya menghapus kunci `basketlab:v1`.

## Menerbitkan ke GitHub Pages

Repositori situs ini terhubung ke `https://github.com/basketlab/basketlab.github.io.git` (branch `main`, folder akar `/`). Berkas `.nojekyll` disertakan agar GitHub Pages menyajikan seluruh berkas statis secara langsung tanpa pemrosesan Jekyll.

1. Dorong perubahan terbaru dari dalam folder `basketlab/` ke branch `main`.
2. Di GitHub, pastikan **Settings → Pages → Build and deployment** memakai **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Setelah aktif, buka `https://basketlab.github.io/` melalui jendela privat dan perangkat ponsel untuk memeriksa tautan, font, gambar, serta konsol peramban.

## Kredit aset & catatan AI

- `assets/img/atlet.webp` dan `assets/img/atlet.png`: ilustrasi orisinal dekoratif yang dibuat dengan bantuan AI.
- Logo, ikon, rig atlet SVG, dan kode HTML/CSS/JS dibuat dengan bantuan AI.
- Font lokal **Barlow Condensed** (`BarlowCondensed_700Bold.ttf`, `BarlowCondensed_700Bold_Italic.ttf`) dan **DM Sans** (`DMSans_400Regular.ttf`, `DMSans_700Bold.ttf`) menggunakan **SIL Open Font License 1.1** (`assets/fonts/barlow-condensed-OFL.txt` dan `assets/fonts/dm-sans-OFL.txt`).

## Hal yang tetap perlu diperiksa manusia

- Konfirmasi ketepatan biomekanika seluruh 12 pose dan transisi (posisi tangan, kontak bola, langkah kaki, dan gerak lanjutan shooting) dengan rujukan resmi atau pengajar olahraga.
- Uji lintas peramban dan perangkat fisik (termasuk layar sentuh Android/iOS, Safari, Firefox, dan pembaca layar).
- Pelaksanaan uji coba pengguna nyata (minimal dua peserta pemula) serta dokumentasi revisinya.
- Pengisian pernyataan penggunaan AI dan identitas publik yang disetujui pemilik sebelum penerbitan.

