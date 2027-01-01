// Data berasal dari tiga file di js/data. Nama kategori juga nama folder foto.
const kategori = { keyboard, mouse, headset };
const produk = Object.create(null);
for (const [jenis, daftar] of Object.entries(kategori)) {
  for (const [id, item] of Object.entries(daftar)) {
    if (produk[id]) throw new Error("ID produk ganda: " + id);
    produk[id] = { ...item, kategori: jenis };
  }
}

function isiFoto(img, id) {
  const data = produk[id];
  img.src = 'assets/' + data.kategori + '/' + data.file;
  img.className = data.latarPutih ? 'latar-putih' : '';
}

const rupiah = angka => 'Rp' + angka.toLocaleString('id-ID');
