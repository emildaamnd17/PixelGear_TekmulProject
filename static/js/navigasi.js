const detail = document.querySelector('#produk');
function tampilProduk(id) {
  const data = produk[id];
  const foto = detail.querySelector('.hero img');
  isiFoto(foto, id);
  foto.alt = data.nama;
  detail.querySelector('h1').textContent = data.nama;
  detail.querySelector('.harga').textContent = rupiah(data.harga);
  detail.querySelector('p').textContent = data.deskripsi;
  const daftar = detail.querySelector('dl');
  daftar.replaceChildren();
  for (const [label, nilai] of Object.entries(data.spesifikasi)) {
    const grup = document.createElement('div');
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = label;
    dd.textContent = nilai;
    grup.append(dt, dd);
    daftar.append(grup);
  }
  tampilRekomendasi(id);
  document.querySelector('#menuProduk').href = '#produk/' + id;
}

// Navigasi hash bisa dijalankan langsung dari index.html tanpa server.
function navigasi() {
  tutupPopup();
  const [tujuan, kode] = location.hash.slice(1).split('/');
  const halaman = ['produk', 'beranda'].includes(tujuan) ? tujuan : 'katalog';
  const id = Object.hasOwn(produk, kode) ? kode : 'forma';
  if (halaman === 'produk') tampilProduk(id);
  document.querySelectorAll('main > section').forEach(bagian => {
    bagian.hidden = bagian.id !== halaman;
  });
  document.querySelectorAll('nav a').forEach(link => {
    if (link.hash.split('/')[0] === '#' + halaman) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.title = 'PixelGear | ' + (halaman === 'produk' ? produk[id].nama : halaman);
  window.scrollTo(0, 0);
}
pasangRotasi(detail.querySelector('.hero'));
window.addEventListener('hashchange', navigasi);
navigasi();
