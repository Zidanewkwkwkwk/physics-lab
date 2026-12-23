# Physics Lab

Laboratorium interaktif berbahasa Indonesia untuk fisika SMA. Buka `index.html` di peramban modern. Seluruh aset berada di direktori yang sama dan tidak memerlukan instalasi paket, koneksi internet, atau layanan pihak ketiga.

## Belajar

Pilih bab dalam Materi, baca contoh, lalu buka Simulasi. Ubah satu variabel dan cek hasilnya terhadap target. Pada simulasi berbasis waktu, tekan Putar atau geser waktu untuk melihat posisi tertentu. Tarik kanvas untuk mengubah pandangan. Kembali ke Depan untuk membandingkan panjang dan sudut tanpa efek proyeksi.

Latihan memuat dua soal per bab. Latihan gabungan menyajikan seluruh 16 soal. Skor terbaik dan bab yang ditandai selesai tersimpan di penyimpanan lokal peramban untuk alamat situs tersebut. Data ini tidak disinkronkan antarperangkat.

## Struktur proyek

- `index.html` dan `style.css` mengatur halaman, ukuran teks, tata letak responsif, dan preferensi pengurangan gerak.
- `lessons.js` memuat teks, rumus, contoh, percobaan, soal, dan pembahasan.
- `models.js` memisahkan perhitungan fisika dari tampilan. Tiap model mendefinisikan masukan, hasil, dan target yang bisa dicapai.
- `art.js` menggambar ilustrasi SVG, permukaan gelombang, proyeksi kanvas, dan grafik waktu.
- `app.js` mengatur rute berbasis hash, kendali simulasi, latihan, dan progres.
- `tools.js` berisi kalkulator rumus, pengurai ekspresi matematika, serta konversi satuan.
- `test.cjs` menguji model dan kalkulator. Jalankan `node test.cjs` dengan Node.js versi modern.

Pertahankan urutan bab yang sama pada data materi, model, ilustrasi, dan rumus. Tambahkan bab baru di akhir agar indeks progres yang sudah disimpan tetap sesuai.

## Batas model

Model menggunakan satuan SI, kecuali bacaan alat dalam milimeter dan sudut masukan dalam derajat. Animasi mengatur skala gambar agar lintasan terlihat. Gunakan angka hasil simulasi sebagai acuan pengukuran. Tumbukan berlangsung seketika dalam satu dimensi. Hambatan udara diabaikan. Gesekan statis maksimum menggunakan koefisien 1,2 kali koefisien kinetis sebagai contoh.

DM Sans didistribusikan bersama lisensi SIL Open Font License dalam `dmsans-LICENSE.txt`.
