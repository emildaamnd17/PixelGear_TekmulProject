// Setiap titik berisi [ID produk, posisi dari kiri (%), posisi dari atas (%)].
const titik = {
  setup: [["halo", 13, 57], ["forma", 50, 79], ["orbit", 84, 81]],
  kerja: [["forma", 53, 58], ["orbit", 85, 48]],
  audio: [["halo", 44, 61], ["predator", 91, 16]]
};
const popup = document.querySelector('#popup');
let aktif = null;

function tutupPopup() {
  aktif?.setAttribute('aria-expanded', 'false');
  aktif = null;
  popup.hidden = true;
}

function posisiPopup() {
  if (!aktif) return;
  const kotak = aktif.getBoundingClientRect();
  const x = kotak.left + kotak.width / 2;
  const lebar = popup.offsetWidth;
  const tinggi = popup.offsetHeight;
  const atas = kotak.top - tinggi - 12;
  const y = atas >= 8 ? atas : kotak.bottom + 12;
  // Batasi posisi agar kartu selalu berada dalam layar.
  popup.style.left = Math.max(8, Math.min(x - lebar/2, document.documentElement.clientWidth - lebar - 8)) + 'px';
  popup.style.top = Math.max(8, Math.min(y, innerHeight - tinggi - 8)) + 'px';
}

function bukaPopup(tombol, id) {
  if (aktif === tombol) return tutupPopup();
  tutupPopup();
  aktif = tombol;
  aktif.setAttribute('aria-expanded', 'true');
  const data = produk[id];
  isiFoto(popup.querySelector("img"), id);
  popup.querySelector('small').textContent = data.kategori;
  popup.querySelector('h2').textContent = data.nama;
  popup.querySelector('.harga').textContent = rupiah(data.harga);
  popup.querySelector('a').href = '#produk/' + id;
  popup.hidden = false;
  posisiPopup();
  popup.querySelector('a').focus({preventScroll: true});
}

for (const [lokasi, daftar] of Object.entries(titik)) {
  for (const [id, x, y] of daftar) {
    const tombol = document.createElement('button');
    tombol.className = 'plus';
    tombol.textContent = '+';
    tombol.style.left = x + '%';
    tombol.style.top = y + '%';
    tombol.setAttribute('aria-label', 'Lihat ' + produk[id].nama);
    tombol.setAttribute('aria-expanded', 'false');
    tombol.setAttribute('aria-controls', 'popup');
    tombol.onclick = () => bukaPopup(tombol, id);
    document.getElementById(lokasi).append(tombol);
  }
}

function kembaliKeTitik() {
  aktif?.focus({preventScroll: true});
  tutupPopup();
}
popup.querySelector('button').onclick = kembaliKeTitik;
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') kembaliKeTitik();
});
document.addEventListener('click', e => {
  if (!e.target.closest('#popup, .plus')) tutupPopup();
});
window.addEventListener('resize', posisiPopup);
window.addEventListener('scroll', () => {
  if (!aktif) return;
  const kotak = aktif.getBoundingClientRect();
  if (kotak.bottom < 0 || kotak.top > innerHeight) tutupPopup();
  else posisiPopup();
});
