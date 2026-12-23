// Musuh kecil berlukisan tangan: dua pose (jalan, serang) yang digerakkan lewat kode. Hanya tampilan, aturan musuh tetap di game.js.
const MusuhLukis = (() => {
  // serang: pembesar pose serang bila badannya dilukis lebih kecil
  // t: tinggi badan di dunia; apung: tinggi melayang; hadap: 'left' (e.left) atau 'dir' (e.dir)
  const DAFTAR = {
    tuyul: { t: 23 }, leak: { t: 26, apung: 12 }, kepiting: { t: 19, samping: true }, awak: { t: 30, dir: true, serang: 1.14 }, lutung: { t: 25, serang: 1.3 },
    banaspati: { t: 27, apung: 6 }, arca: { t: 32, dir: true }, silumanIkan: { t: 28 }, celuluk: { t: 28, apung: 2 }, bajangLaut: { t: 26 }, bayangKala: { t: 25, apung: 7 },
  };
  const WARNA = { silumanIkan: [0.45, 0.85, 0.95], bajangLaut: [0.55, 0.92, 0.98], celuluk: [0.7, 0.55, 0.85], bayangKala: [0.72, 0.45, 1], banaspati: [1, 0.55, 0.18], leak: [1, 0.55, 0.18] };
  const catatan = new WeakMap();
  const jepit = v => Math.max(0, Math.min(1, v));
  const ada = tipe => typeof BosLukis !== 'undefined' && !!DAFTAR[tipe] && !!BosLukis.gambar[tipe + '_jalan'];

  // Hasil: satu gambar siap pasang; titik efek ditambahkan ke `partikel`
  function pose(e, time, partikel) {
    const D = DAFTAR[e.type], G = BosLukis.gambar, st = e.state;
    let c = catatan.get(e);
    if (!c || c.dulu > time) { c = { st, sejak: time, dulu: time, fase: (e.x * 7 + e.y * 3) % 6.28 }; catatan.set(e, c); }
    if (c.st !== st) { c.st = st; c.sejak = time; }
    c.dulu = time;
    const umur = time - c.sejak, kiri = D.dir ? e.dir === 'left' : D.samping ? false : !!e.left, maju = kiri ? -1 : 1;
    // Arca: perisai turun selama 'ayun' dan 'lelah', yaitu saat ia bisa dilukai dari depan
    const menyerang = ['siap', 'terjang', 'ayun'].includes(st) || (e.type === 'arca' && st === 'lelah') || (e.type === 'tuyul' && st === 'kejar');
    const nama = e.type + (menyerang && !(e.type === 'arca' && st === 'siap') && G[e.type + '_serang'] ? '_serang' : '_jalan');
    let sx = 1, sy = 1, condong = 0, geser = 0, naik = 0, tint = [1.12, 1.12, 1.12], terang = 0.3;
    if (D.apung) { naik = D.apung + Math.sin(time * 3.4 + c.fase) * 2.4; condong = Math.sin(time * 2.1 + c.fase) * 2; }
    else if (e.gerak) { const l = time * (st === 'kabur' || st === 'kejar' ? 15 : 10) + c.fase; naik = Math.abs(Math.sin(l)) * 1.8; condong = Math.sin(l) * 1.6; }
    else { sy = 1 + Math.sin(time * 3 + c.fase) * 0.022; sx = 2 - sy; }
    if (st === 'siap') { // ancang-ancang: mundur, bergetar, dan berkedip supaya pemain sempat menghindar
      const p = jepit(umur / 0.4); sy *= 1 - 0.1 * p; sx *= 1 + 0.08 * p; condong = -maju * 4 * p; geser = Math.sin(time * 60) * 0.9;
      if (Math.sin(time * 38) > 0) { tint = [1.5, 1.28, 1.05]; terang = 0.4; }
    } else if (st === 'terjang') {
      condong = (e.type === 'kepiting' ? Math.sign(e.a) || 1 : maju) * 6; sx *= 1.06; sy *= 0.95;
      const w = WARNA[e.type] || [0.8, 0.68, 0.48], vx = e.type === 'kepiting' ? Math.sign(e.a) : Math.cos(e.arah || 0), vy = e.type === 'kepiting' ? 0 : Math.sin(e.arah || 0);
      for (let i = 1; i < 6; i++) partikel.push([e.x - vx * i * 5, 8 + naik + Math.sin(time * 20 + i) * 3, e.y - vy * i * 5, w[0], w[1], w[2], 0.65 * (1 - i / 6), 13 - i * 1.4]);
    } else if (st === 'ayun') {
      condong = maju * 6; const p = jepit(umur / 0.25), arah = Math.atan2(...({ up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] }[e.dir] || [1, 0]));
      for (let i = -4; i <= 4; i++) partikel.push([e.x + Math.cos(arah + i * 0.2) * (14 + 8 * p), 11, e.y + Math.sin(arah + i * 0.2) * (14 + 8 * p), 1, 0.92, 0.66, (1 - p) * (1 - Math.abs(i) / 6), 8]);
    } else if (st === 'lelah') {
      sy *= 0.93; condong = Math.sin(time * 4) * 2.4;
      for (let i = 0; i < 3; i++) { const a = time * 5 + i * 2.09; partikel.push([e.x + Math.cos(a) * 8, naik + D.t + 1, e.y + Math.sin(a) * 3, 1, 0.9, 0.5, 1, 4.5]); }
    } else if (st === 'patung') { sy = sx = 1; tint = [0.62, 0.64, 0.68]; terang = 0.05; }
    else if (st === 'bangkit') { const p = jepit(umur / 0.55); geser = Math.sin(time * 70) * 1.4; tint = tint.map(v => v * (0.6 + 0.5 * p)); for (let i = 0; i < 4; i++) partikel.push([e.x + Math.sin(i * 2.2 + time * 9) * 9, 3 + ((time * 22 + i * 7) % 20), e.y + 2, 0.62, 0.66, 0.7, 0.7, 4]); }
    if (e.type === 'banaspati') for (let i = 0; i < 5; i++) { const f = (time * 1.4 + i * 0.37) % 1; partikel.push([e.x + Math.sin(i * 2.4 + time * 3) * 7, naik + D.t * 0.7 + f * 13, e.y - 0.6, 1, 0.7 - f * 0.4, 0.2, 0.8 * (1 - f), 9 - f * 5]); }
    if (e.kedip > 0) { tint = [1.9, 1.85, 1.6]; terang = 0.8; sx *= 1.1; sy *= 0.9; }
    const u = UKURAN_BOS[nama], dasar = UKURAN_BOS[e.type + '_jalan'], sisi = 256 * D.t / (dasar[3] - dasar[1]) * (nama.endsWith('_serang') && D.serang || 1);
    return { im: G[nama], x: e.x + geser, y: naik - (256 - u[3] + 2) / 256 * sisi * sy, z: e.y, w: sisi * sx, h: sisi * sy, flip: kiri, tint, terang, condong };
  }

  // Jurnal memakai lukisan yang sama
  if (typeof SpritesHD !== 'undefined') {
    const asli = SpritesHD.getEnemy, kanvas = {};
    SpritesHD.getEnemy = (tipe, ...lain) => {
      if (!ada(tipe)) return asli(tipe, ...lain);
      if (!kanvas[tipe]) { const k = document.createElement('canvas'); k.width = k.height = 128; const g = k.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(BosLukis.gambar[tipe + '_jalan'], 0, 0, 128, 128); kanvas[tipe] = k; }
      return kanvas[tipe];
    };
  }
  return { ada, pose };
})();
