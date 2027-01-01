// Besar sudut maksimum dalam derajat. Hanya gambar yang bergerak.
const sudut = 17;
function pasangRotasi(area) {
  function gerak(event) {
    const batas = area.getBoundingClientRect();
    // Kiri = -1, tengah = 0, kanan = 1.
    const arah = Math.max(-1, Math.min(1, (event.clientX - batas.left) / batas.width * 2 - 1));
    area.style.setProperty('--putar', arah * sudut + 'deg');
    area.style.setProperty('--miring', arah * 10 + 'deg');
    area.classList.add('bergerak');
  }
  function reset() {
    area.classList.remove('bergerak');
    area.style.removeProperty('--putar');
    area.style.removeProperty('--miring');
  }
  area.onpointermove = gerak;
  area.onpointerdown = gerak;
  area.onpointerleave = reset;
  area.onpointercancel = reset;
  area.onpointerup = e => { if (e.pointerType !== 'mouse') reset(); };
  area.querySelector('img').draggable = false;
}
