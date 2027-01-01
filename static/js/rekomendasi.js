// Ambil hanya kategori produk aktif. Produk yang sedang dilihat selalu dikecualikan.
function tampilRekomendasi(id) {
  const pilihan = Object.keys(kategori[produk[id].kategori]).filter(kode => kode !== id);
  const cards = detail.querySelector('.cards');
  const kontrol = detail.querySelector('#geser');
  kontrol.hidden = pilihan.length <= 2;
  detail.querySelector('.baris').hidden = pilihan.length === 0;
  let awal = 0;

  function render() {
    cards.replaceChildren();
    for (let i = 0; i < Math.min(2, pilihan.length); i++) {
      const kode = pilihan[(awal + i) % pilihan.length];
      const item = produk[kode];
      const kartu = document.querySelector('#kartu').content.firstElementChild.cloneNode(true);
      kartu.href = '#produk/' + kode;
      isiFoto(kartu.querySelector('img'), kode);
      kartu.querySelector('b').textContent = item.nama;
      kartu.querySelector('.harga').textContent = rupiah(item.harga);
      pasangRotasi(kartu);
      cards.append(kartu);
    }
  }

  function geser(langkah) {
    awal = (awal + langkah + pilihan.length) % pilihan.length;
    render();
  }
  kontrol.querySelector('button:first-child').onclick = () => geser(-1);
  kontrol.querySelector('button:last-child').onclick = () => geser(1);
  render();
}
