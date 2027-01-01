# PixelGear | Keyboard, Mouse, dan Headset

Ekstrak ZIP terlebih dahulu. Klik dua kali index.html untuk membuka katalog secara offline. Untuk mengedit, buka seluruh folder PixelGear di VS Code. Live Server bersifat opsional.

## Mencoba interaksi

- Pilih Keyboard, Mouse, atau Headset di atas foto untuk membuka produk utama kategori itu.
- Klik tanda + pada foto, kemudian Lihat detail. Tutup pop-up dengan ×, klik di luar, atau Esc.
- Geser kursor ke kiri dan kanan di atas masing-masing gambar. Pada layar sentuh, usap mendatar. Animasi mengikuti preferensi pengurangan gerak perangkat.
- Klik salah satu dari dua kartu Produk lainnya untuk melihat detailnya. Panah muncul bila ada lebih dari dua pilihan lain dalam kategori itu.

## Mengedit produk

| Kategori | Data | Gambar | Produk awal |
| --- | --- | --- | --- |
| Keyboard | js/data/keyboard.js | assets/keyboard/ | forma |
| Mouse | js/data/mouse.js | assets/mouse/ | orbit |
| Headset | js/data/headset.js | assets/headset/ | halo |

Harga dalam rupiah ditulis tanpa titik. Nama, harga, dan spesifikasi yang tidak tercantum pada desain merupakan contoh untuk prototipe. Foto produk berwarna putih di belakang dapat memakai latarPutih: true. Untuk foto transparan, hilangkan opsi tersebut.

### Contoh menambah mouse

1. Simpan foto sebagai assets/mouse/mini.webp.
2. Buka js/data/mouse.js. Setelah baris const mouse = { tambahkan blok berikut.

```js
  mini: {
    nama: "Mouse Mini", harga: 99000, file: "mini.webp",
    deskripsi: "Mouse ringkas untuk dibawa bepergian.",
    spesifikasi: {Sensor: "Optik", Resolusi: "1200 DPI", Koneksi: "Bluetooth"}
  },
```

3. Gunakan ID unik di ketiga kategori. Simpan, muat ulang, lalu pilih Mouse. Mouse Mini otomatis muncul di rekomendasi mouse. Urutan entri menentukan urutan kartu.
4. Untuk menandai produk di foto katalog, tambahkan ["mini", 60, 40] ke daftar titik yang sesuai di js/katalog.js. Angka adalah persentase dari kiri dan atas foto. Sesuaikan agar tanda + tepat di barangnya.

## Bagian lain

- index.html memuat struktur halaman dan tautan kategori. Semua halaman memakai satu templat detail.
- css/style.css mengatur warna, menu, beranda, katalog, dan pop-up.
- css/detail.css mengatur tata letak foto utama, spesifikasi, dan kartu semua kategori.
- css/animasi.css dan js/rotasi.js mengatur transisi dan batas rotasi gambar 2D.
- js/produk.js memadukan data kategori untuk pencarian ID, format harga, dan alamat foto.
- js/rekomendasi.js menyaring produk sejenis dan mengatur tombol panah.
- js/navigasi.js mengatur perpindahan halaman dan pengisian detail.
- assets/katalog/ memuat tiga foto suasana. assets/logo.svg memuat logo.
