// Bos berlukisan tangan: pose gambar digerakkan lewat kode (napas, ancang-ancang, terjangan, hentakan) + efek serangan.
// Hanya tampilan; aturan pertarungan tetap di berkas bos masing-masing. Pose yang belum dilukis memakai pose 'jalan'.
const BosLukis = (() => {
  // tinggi: tinggi badan di dunia; mulut: tinggi mulut di dunia; gaya: cara bergerak; cerah: pengali terang; warna: penyeimbang cahaya arena;
  // skala: penyesuaian bila suatu pose dilukis lebih besar/kecil; tangan: kepalan terangkat pada pose serang (piksel 512x512)
  // Batas badan tiap gambar diambil dari UKURAN_BOS (dihitung alat/olah_bos.py).
  const DAFTAR = {
    buto: { tinggi: 66, mulut: 47, skala: { serang: 0.95 } },
    nakhoda: { tinggi: 66, mulut: 47, tangan: [106, 56], cerah: 1.3 },
    penjaga: { tinggi: 64, mulut: 46, cerah: 1.15 },
    durgasana: { tinggi: 66, mulut: 44, gaya: 'melayang', cerah: 1.15 },
    naga: { tinggi: 66, mulut: 48, gaya: 'renang', cerah: 0.95 },
    rangda: { tinggi: 66, mulut: 44, gaya: 'melayang', cerah: 1.15, warna: [0.92, 1.08, 1.12] },
    ombak: { tinggi: 68, mulut: 46, gaya: 'renang', cerah: 1.1 },
    kala: { tinggi: 70, mulut: 42, gaya: 'melayang', cerah: 1.3, warna: [0.88, 0.98, 1.3] },
  };
  const POSE = { terjang: 'serang', retak: 'serang', sembur: 'serang', rapal: 'serang', ganggu: 'serang', pusaran: 'serang', api: 'serang', sapu: 'serang', bidik: 'serang', lempar: 'serang', putar: 'serang', panggilOmbak: 'serang', ancang: 'serang', semprot: 'serang', raung: 'serang', jongkok: 'serang', lompat: 'serang', lumpuh: 'lemas', kalah: 'lemas' };
  const gambar = {};
  if (typeof GAMBAR_BOS !== 'undefined') for (const [k, url] of Object.entries(GAMBAR_BOS)) {
    const im = new Image(); im.onload = () => { gambar[k] = im; }; im.src = url;
  }
  const ada = id => !!DAFTAR[id] && !!gambar[id + '_jalan'];
  const ambil = (id, pose) => gambar[`${id}_${pose}`] || gambar[id + '_jalan'];
  const jepit = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

  // Jangkar diputar lewat 16 gambar siap pakai (gambar di dunia 3D selalu tegak)
  let jangkarPutar = null;
  function jangkar(sudut) {
    const im = gambar.jangkar_benda; if (!im) return null;
    if (!jangkarPutar) jangkarPutar = Array.from({ length: 16 }, (_, i) => {
      const k = document.createElement('canvas'); k.width = k.height = 160; const g = k.getContext('2d');
      g.translate(80, 80); g.rotate(i * Math.PI / 8); g.drawImage(im, -62, -62, 124, 124); return k;
    });
    return jangkarPutar[((Math.round(sudut / (Math.PI / 8)) % 16) + 16) % 16];
  }

  const catatan = new WeakMap();
  const baru = (b, time) => ({ state: b.state, sejak: time, dulu: time, kedip: 0, z: 0, hadap: false, debu: [], jejak: [], jejakT: 0, debuT: 0, tapak: 0, pental: 0, pentalX: 0, mendarat: 9 });

  function tebar(c, n, buat) { for (let i = 0; i < n && c.debu.length < 110; i++) c.debu.push(buat(i)); }
  const acak = (a, b) => a + Math.random() * (b - a);
  function debuTanah(c, x, y, n, laju, sebar = 6) {
    tebar(c, n, () => { const a = Math.random() * 6.28, v = laju * acak(0.4, 1); return { x: x + Math.cos(a) * sebar, z: y + Math.sin(a) * sebar * 0.6, y: 2, vx: Math.cos(a) * v, vz: Math.sin(a) * v * 0.7, vy: acak(6, 22), g: 26, t: acak(0.4, 0.8), u: 0.8, w: [0.80, 0.68, 0.48], s: acak(8, 14), a: 0.55 }; });
  }

  // Jangkar, rantai, lingkaran bahaya, ombak, dan peluru meriam: semuanya tepat di garis yang melukai
  function efekNakhoda(b, st, umur, time, dt, c, D, sisi, bawah, geser, condong, bills, partikel) {
    const arah = c.hadap ? -1 : 1, tx = b.x + geser + arah * (D.tangan[0] / 512 - 0.5) * sisi + condong * 0.85, ty = (512 - D.tangan[1]) / 512 * sisi - bawah;
    const benda = (x, y, z, sudut, w = 32, terang = 0.45) => { const im = jangkar(sudut); if (im) bills.push({ im, x, y: y - w / 2, z, w, h: w, flip: false, alpha: 1, terang, tint: [1.15, 1.1, 1.05], condong: 0 }); };
    const rantai = (x, y, z) => { const n = 13; for (let i = 1; i < n; i++) { const f = i / n; partikel.push([tx + (x - tx) * f, ty + (y - ty) * f - Math.sin(f * 3.14) * 4, b.y + 1 + (z - b.y - 1) * f, i % 2 ? 0.66 : 0.42, i % 2 ? 0.6 : 0.36, i % 2 ? 0.56 : 0.34, 1, 7]); } };
    const cincin = (r, w, s, a) => { const n = 48; for (let i = 0; i < n; i++) { const q = i * 6.283 / n; partikel.push([b.x + Math.cos(q) * r, 2.5, b.y + Math.sin(q) * r / 1.2, w[0], w[1], w[2], a, s]); } };
    if (st === 'bidik' || st === 'ancang' || st === 'raung' || st === 'panggilOmbak') { // jangkar berayun di atas kepalan
      const q = umur * (st === 'ancang' ? 15 : 10), x = tx + Math.cos(q) * 13, z = b.y + 2 + Math.sin(q) * 7, y = ty + 7;
      rantai(x, y, z); benda(x, y, z, q);
    } else if (st === 'putar') {
      const q = time * 16, x = b.x + Math.cos(q) * 42, z = b.y + Math.sin(q) * 34;
      rantai(x, 13, z); benda(x, 13, z, q);
      for (let i = 1; i < 9; i++) partikel.push([b.x + Math.cos(q - i * 0.17) * 42, 13, b.y + Math.sin(q - i * 0.17) * 34, 0.85, 0.95, 1, 0.5 * (1 - i / 9), 13 - i]);
    } else if (b.jangkar) {
      const j = b.jangkar; rantai(j.x, 13, j.y + 9); benda(j.x, 13, j.y + 9, time * 13);
    }
    if (st === 'ancang') { const p = jepit(umur / 0.65); cincin(50, [1, 0.3, 0.22], 6, 0.35 + 0.5 * p); cincin(50 * p, [1, 0.42, 0.26], 9, 0.9); }
    if (st === 'putar') cincin(50, [1, 0.45, 0.32], 9, 0.9);
    if (b.ombak) {
      const o = b.ombak, pudar = jepit((o.y - 66) / 14);
      for (let x = 202; x < 504; x += 5) {
        if (Math.abs(x - o.celah) < 29) continue;
        const h = 9 + Math.sin(time * 9 + x / 13) * 3;
        partikel.push([x, h * 0.35, o.y + 1, 0.16, 0.45, 0.58, 0.85 * pudar, 17], [x, h * 0.9, o.y, 0.32, 0.72, 0.82, 0.9 * pudar, 14]);
        if (x % 2) partikel.push([x, h * 1.45, o.y - 1, 0.93, 1, 1, 0.95 * pudar, 9]);
      }
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) partikel.push([o.celah + s * 27, 2, o.y + 6 + i * 7, 1, 0.92, 0.5, 0.75 - i * 0.16, 7]); // penunjuk celah aman
    }
    for (const q of b.peluru) {
      const s = Math.sign(q.v);
      for (let i = 5; i > 0; i--) partikel.push([q.x - s * i * 5, 12 + i * 0.6, q.y + 8, 0.85, 0.8, 0.72, 0.42 - i * 0.07, 8 + i * 1.6]);
      partikel.push([q.x, 12, q.y + 8, 0.12, 0.13, 0.16, 1, 17], [q.x - 1.5, 14, q.y + 8.2, 0.5, 0.54, 0.6, 0.9, 5]);
    }
  }

  function cipratan(c, x, z, n, laju) { tebar(c, n, i => ({ x, z, y: 3, vx: acak(-laju, laju) * 0.6, vz: acak(-10, 14), vy: acak(laju * 0.6, laju * 1.5), g: 150, t: acak(0.3, 0.6), u: 0.4, w: i % 3 ? [0.45, 0.85, 0.95] : [0.92, 1, 1], s: acak(6, 11), a: 0.85 })); }
  function bara(c, x, z, n) { tebar(c, n, () => ({ x: x + acak(-14, 14), z: z + acak(-3, 5), y: acak(4, 30), vx: acak(-16, 16), vz: 0, vy: acak(25, 60), g: 0, t: acak(0.3, 0.6), u: 0.5, w: [1, acak(0.4, 0.75), 0.18], s: acak(5, 10), a: 0.95 })); }

  // Tiruan Ki Durgasana (tanpa bayangan di tanah), bola ilmu di antara tangannya, dan batu pamor yang mengitarinya
  function efekDurgasana(b, st, umur, time, im, W, H, turun, naik, tint, terang, condong, bills, partikel, D) {
    for (const q of b.tiru) bills.push({ im, x: q.x, y: 5 + Math.sin(time * 2.6 + 1) * 2.4 - turun, z: q.y + 0.1, w: W, h: H, flip: q.x > 352, alpha: 1, terang, tint, condong });
    if (st === 'rapal') { const p = jepit(umur / 0.75); for (const q of [b, ...b.tiru]) { partikel.push([q.x, D.mulut - 8 + naik, q.y + 5, 0.62, 0.3, 0.95, 0.9, 8 + 22 * p], [q.x, D.mulut - 8 + naik, q.y + 5.5, 0.97, 0.9, 1, 1, 4 + 9 * p]); } }
    const w = [[0.5, 0.82, 0.42], [0.37, 0.78, 0.91], [1, 0.6, 0.24]];
    if (st !== 'diam' && st !== 'kalah') for (let i = b.babak; i < 3; i++) { const a = time * 2 + i * 2.1; partikel.push([b.x + Math.cos(a) * 32, 40 + Math.sin(time * 3 + i) * 3, b.y + Math.sin(a) * 14, ...w[i], 1, 15], [b.x + Math.cos(a) * 32 - 1, 41.5 + Math.sin(time * 3 + i) * 3, b.y + Math.sin(a) * 14 + 0.3, 1, 1, 1, 0.9, 5]); }
  }

  // Menghitung wujud bos pada saat ini. Hasil: { bills: [...], partikel: [[x,y,z,r,g,b,a,ukuran], ...] }
  function pose(id, b, player, time) {
    const D = DAFTAR[id];
    let c = catatan.get(b);
    if (!c || time < c.dulu) { c = baru(b, time); catatan.set(b, c); }
    const dt = Math.min(0.05, time - c.dulu); c.dulu = time;
    const lama = c.state;
    if (b.state !== lama) {
      c.state = b.state; c.sejak = time;
      if (lama === 'semprot') tebar(c, 14, () => ({ x: b.x, z: b.y + 1, y: D.mulut, vx: acak(-60, 60), vz: acak(10, 60), vy: acak(-20, 20), g: 0, t: acak(0.2, 0.4), u: 0.4, w: [1, 0.6, 0.2], s: acak(8, 14), a: 0.9 }));
      if (b.state === 'seruduk') debuTanah(c, b.x, b.y, 12, 60);
      if (lama === 'seruduk' || lama === 'terjang') debuTanah(c, b.x, b.y, 16, 80);
      if (b.state === 'lumpuh' || b.state === 'kalah') { c.mendarat = 0; debuTanah(c, b.x, b.y, b.state === 'kalah' ? 26 : 14, 60, 12);
        if (id === 'nakhoda') tebar(c, 16, i => { const a = Math.random() * 6.28; return { x: b.x, z: b.y + 3, y: acak(18, 40), vx: Math.cos(a) * acak(30, 90), vz: Math.sin(a) * 30, vy: acak(10, 70), g: 170, t: acak(0.4, 0.8), u: 0.4, w: i % 4 ? [0.62, 0.65, 0.68] : [0.42, 0.95, 1], s: acak(5, 10), a: 1 }; }); }
    }
    if (c.z > 8 && b.z <= 0) { c.mendarat = 0; debuTanah(c, b.x, b.y, 26, 95, 12); }
    c.z = b.z || 0; c.mendarat += dt;
    if (b.kedip > c.kedip + 0.02 && b.kedip > 0) {
      const s = Math.sign(b.x - player.x) || 1;
      c.pental = 1; c.pentalX = s;
      tebar(c, 12, i => { const a = Math.random() * 6.28; return { x: b.x - s * 10, z: b.y + 3, y: acak(18, 30), vx: Math.cos(a) * 85, vz: 0, vy: Math.sin(a) * 85, g: 90, t: acak(0.18, 0.4), u: 0.4, w: i % 3 ? [1, 0.86, 0.42] : [1, 1, 0.92], s: acak(5, 9), a: 1 }; });
    }
    c.kedip = b.kedip; c.pental = Math.max(0, c.pental - dt * 6);

    const umur = time - c.sejak, st = b.state, dx = player.x - b.x;
    if (st === 'seruduk') c.hadap = b.vx < 0; else if (st === 'terjang') c.hadap = Math.cos(id === 'naga' ? b.arah : b.a) < 0; else if (!['lumpuh', 'kalah', 'lompat'].includes(st) && Math.abs(dx) > 10) c.hadap = dx < 0;
    const maju = c.hadap ? -1 : 1;
    let flip = null, sx = 1, sy = 1, condong = 0, naik = 0, geser = 0, tint = [1, 1, 1], terang = 0.42;
    const nyala = (kuat, w) => { tint = tint.map((v, i) => v + (w[i] - v) * kuat); };

    if (st === 'jalan' && D.gaya || ['melayang', 'tunggu', 'siap', 'irama'].includes(st)) { // melayang / berenang, tanpa langkah kaki
      const renang = D.gaya === 'renang';
      naik = renang ? Math.sin(time * 3) * 1.2 + 1 : 5 + Math.sin(time * 2.6) * 2.4; condong = Math.sin(time * (renang ? 2.6 : 1.7)) * (renang ? 6 : 3); sy = 1 + Math.sin(time * 2.2) * 0.016; sx = 2 - sy;
      if (st === 'siap') { const p = jepit(umur / 1.2); nyala(p * 0.5, [0.85, 1.3, 1.45]); }
      if (id === 'kala' && b.ritme > 0.6) { const p = jepit((b.ritme - 0.6) / 0.25); sx *= 1 + 0.05 * p; sy *= 1 + 0.05 * p; nyala(p * 0.7, [1.6, 1.35, 0.8]); }
      if (renang && (c.debuT -= dt) <= 0) { c.debuT = 0.07; cipratan(c, b.x + acak(-22, 22), b.y + acak(-2, 5), 1, 26); }
    } else if (st === 'diam') { sy = 1 + Math.sin(time * 2) * 0.014; sx = 2 - sy; }
    else if (st === 'jalan') {
      const l = b.jalan * 8;
      naik = Math.abs(Math.sin(l)) * 2.6; condong = Math.sin(l) * 3.5; sy = 1 + Math.sin(time * 2.4) * 0.012;
      const tapak = Math.floor(l / Math.PI);
      if (tapak !== c.tapak) { c.tapak = tapak; debuTanah(c, b.x + (tapak % 2 ? 9 : -9), b.y, 3, 22, 3); }
    } else if (st === 'ancang') {
      const p = jepit(umur / 0.75);
      sy = 1 - 0.13 * p; sx = 1 + 0.09 * p; condong = -maju * 13 * p; geser = Math.sin(time * 60) * 1.6 * p;
      nyala(p * (0.55 + 0.45 * Math.sin(time * 26)), [1.7, 0.95, 0.8]);
      if ((c.debuT -= dt) <= 0) { c.debuT = 0.09; debuTanah(c, b.x - maju * 12, b.y, 2, 40, 3); }
    } else if (st === 'seruduk') {
      condong = maju * 15; naik = Math.abs(Math.sin(b.jalan * 9)) * 3; sx = 1.05; sy = 0.96; nyala(0.35, [1.6, 1, 0.85]);
      if ((c.debuT -= dt) <= 0) { c.debuT = 0.05; debuTanah(c, b.x, b.y, 2, 30, 5); }
      if ((c.jejakT -= dt) <= 0) { c.jejakT = 0.07; c.jejak.push({ x: b.x, y: b.y, t: 0.24, hadap: c.hadap, condong }); }
    } else if (st === 'semprot') {
      const p = jepit(umur / 0.7);
      sx = 1 + 0.08 * p; sy = 1 + 0.06 * p; condong = -maju * 7 * p; geser = Math.sin(time * 55) * 1.1 * p; nyala(p * 0.8, [1.6, 1.05, 0.7]);
      if ((c.debuT -= dt) <= 0) { // bara terisap ke mulut: tanda bola api akan keluar
        c.debuT = 0.035; const a = Math.random() * 6.28, r = 30;
        tebar(c, 1, () => ({ x: b.x + Math.cos(a) * r, z: b.y + 2, y: D.mulut + Math.sin(a) * r, vx: -Math.cos(a) * r / 0.32, vz: 0, vy: -Math.sin(a) * r / 0.32, g: 0, t: 0.32, u: 0.32, w: [1, 0.55, 0.16], s: 8, a: 1 }));
      }
    } else if (st === 'jongkok') { const p = jepit(umur / 0.4); sy = 1 - 0.24 * p; sx = 1 + 0.15 * p; geser = Math.sin(time * 50) * p; nyala(p * 0.6, [1.55, 1.2, 0.8]); }
    else if (st === 'lompat') { const p = jepit(umur / 0.95); sy = 1.1 - 0.12 * p; sx = 2 - sy; condong = Math.sign(b.vx || 0) * 7 * (1 - 2 * p); }
    else if (st === 'raung') { const p = Math.sin(jepit(umur / 1.5) * Math.PI); sx = 1 + 0.09 * p; sy = 1 + 0.08 * p; geser = Math.sin(time * 60) * 2 * p; nyala(p * 0.4, [1.45, 1.05, 0.9]); }
    else if (st === 'bidik') { const p = jepit(umur / 0.65); condong = -maju * 9 * p; sy = 1 + 0.04 * p; geser = Math.sin(time * 55) * p; nyala(p * 0.6, [1.5, 1.05, 0.9]); }
    else if (st === 'lempar') { const p = 1 - jepit(umur / 0.3); condong = maju * (5 + 11 * p); sy = 1 - 0.06 * p; }
    else if (st === 'putar') { flip = Math.floor(time * 11) % 2 === 1; condong = Math.sin(time * 16) * 5; sx = 1.04; if ((c.debuT -= dt) <= 0) { c.debuT = 0.06; const a = Math.random() * 6.28; debuTanah(c, b.x + Math.cos(a) * 42, b.y + Math.sin(a) * 34, 2, 26, 3); } }
    else if (st === 'panggilOmbak') {
      const p = jepit(umur / 0.65); sy = 1 + 0.06 * p; geser = Math.sin(time * 50) * p; nyala(p * 0.7, [0.8, 1.35, 1.5]);
      if ((c.debuT -= dt) <= 0) { c.debuT = 0.03; const a = Math.random() * 6.28; tebar(c, 2, () => ({ x: b.x + Math.cos(a) * acak(16, 30), z: b.y + Math.sin(a) * 12, y: 2, vx: 0, vz: 0, vy: acak(50, 95), g: 60, t: 0.55, u: 0.5, w: [0.45, 0.86, 0.95], s: acak(6, 11), a: 0.9 })); }
    }
    else if (st === 'terjang') {
      condong = maju * 14; naik = Math.abs(Math.sin(b.jalan * 9)) * 2.5; sx = 1.05; sy = 0.96;
      if ((c.debuT -= dt) <= 0) { c.debuT = 0.045; if (id === 'naga') cipratan(c, b.x, b.y, 3, 60); else { debuTanah(c, b.x, b.y, 1, 30, 5); bara(c, b.x, b.y, 2); } }
      if ((c.jejakT -= dt) <= 0) { c.jejakT = 0.06; c.jejak.push({ x: b.x, y: b.y, t: 0.24, hadap: c.hadap, condong }); }
    }
    else if (st === 'retak') { const p = jepit(umur / 1.3); sy = 1 - 0.12 * p; sx = 1 + 0.08 * p; geser = Math.sin(time * 60) * 1.7 * p; nyala(p * 0.8, [1.8, 1.05, 0.65]); if ((c.debuT -= dt) <= 0) { c.debuT = 0.05; bara(c, b.x, b.y, 2); } }
    else if (st === 'rapal' || st === 'ganggu' || st === 'api' || st === 'sembur' || st === 'pusaran') {
      const p = jepit(umur / 0.65), air = id === 'naga';
      naik = D.gaya === 'melayang' ? 6 + p * 3 : 0; condong = -maju * 7 * p; sx = 1 + 0.05 * p; sy = 1 + 0.05 * p; geser = Math.sin(time * 55) * 1.1 * p;
      const w = air ? [0.5, 0.92, 1] : st === 'api' || id === 'penjaga' ? [1, 0.55, 0.18] : [0.74, 0.42, 1];
      nyala(p * 0.6, air ? [0.85, 1.3, 1.45] : st === 'api' || id === 'penjaga' ? [1.6, 1.05, 0.7] : [1.25, 1.08, 1.4]);
      if ((c.debuT -= dt) <= 0) { // tenaga terkumpul: tanda serangan akan keluar
        c.debuT = 0.03; const a = Math.random() * 6.28, r = 32;
        tebar(c, 1, () => ({ x: b.x + Math.cos(a) * r, z: b.y + 3, y: D.mulut + naik + Math.sin(a) * r, vx: -Math.cos(a) * r / 0.32, vz: 0, vy: -Math.sin(a) * r / 0.32, g: 0, t: 0.32, u: 0.32, w, s: 8, a: 1 }));
      }
    }
    else if (st === 'sapu') { const p = jepit(umur / 0.4); condong = Math.sin(time * 5) * 3; naik = 3 * p; sx = 1.04; sy = 1.03; nyala(0.4, [0.85, 1.25, 1.4]); if ((c.debuT -= dt) <= 0) { c.debuT = 0.04; cipratan(c, b.x + acak(-26, 26), b.y, 2, 45); } }
    else if (st === 'lumpuh') { sy = 1 + Math.sin(time * 3) * 0.018; condong = Math.sin(time * 1.8) * 4; }
    else if (st === 'kalah') { const p = jepit(umur / 1.2); sy = 1 - 0.07 * p; sx = 1 + 0.03 * p; condong = maju * 5 * p; nyala(p, [0.8, 0.8, 0.84]); }
    if (c.mendarat < 0.32) { const p = 1 - c.mendarat / 0.32; sy *= 1 - 0.26 * p; sx *= 1 + 0.17 * p; }
    if (c.pental > 0) { geser += c.pentalX * 3.5 * c.pental; condong += c.pentalX * 7 * c.pental; sy *= 1 - 0.05 * c.pental; }
    if (D.cerah) tint = tint.map((v, i) => v * D.cerah * (D.warna ? D.warna[i] : 1));
    if (b.kedip > 0) { tint = [1.75, 1.7, 1.5]; terang = 0.75; }

    // Gambar 512x512: tinggi badan pose 'jalan' mewakili D.tinggi satuan dunia; telapak kaki tepat di tanah.
    const nama = id === 'kala' && st === 'irama' && b.ritme >= 0.78 && b.ritme <= 1.08 ? 'serang' : POSE[st] || 'jalan', punya = gambar[`${id}_${nama}`] ? nama : 'jalan';
    const batas = UKURAN_BOS[id + '_jalan'], kaki = p => (UKURAN_BOS[`${id}_${p}`][3] - 5), dasar = 512 * D.tinggi / (batas[3] - batas[1]);
    const sisi = dasar * ((D.skala || {})[punya] || 1), bawah = (512 - kaki(punya)) / 512 * sisi;
    const W = sisi * sx, H = sisi * sy, im = ambil(id, punya);
    const bills = [];
    for (const j of c.jejak) { j.t -= dt; if (j.t > 0) bills.push({ im, x: j.x, y: -(512 - kaki(punya)) / 512 * sisi, z: j.y - 0.4, w: sisi, h: sisi, flip: j.hadap, alpha: j.t * 1.5, terang: 0.6, tint: id === 'naga' ? [0.7, 1.3, 1.5] : [1.5, 1, 0.8], condong: j.condong }); }
    c.jejak = c.jejak.filter(j => j.t > 0);
    bills.push({ im, x: b.x + geser, y: (b.z || 0) * 0.6 + naik - bawah * sy, z: b.y + 0.1, w: W, h: H, flip: flip ?? c.hadap, alpha: 1, terang, tint, condong });

    const partikel = [];
    if (id === 'nakhoda') efekNakhoda(b, st, umur, time, dt, c, D, sisi, bawah, geser, condong, bills, partikel);
    for (const d of c.debu) {
      d.t -= dt; d.x += d.vx * dt; d.y = Math.max(1, d.y + d.vy * dt); d.z += d.vz * dt; d.vy -= d.g * dt;
      if (d.t > 0) partikel.push([d.x, d.y, d.z, d.w[0], d.w[1], d.w[2], d.a * jepit(d.t / d.u * 1.6), d.s]);
    }
    c.debu = c.debu.filter(d => d.t > 0);
    if (b.gelombang) { // cincin hentakan digambar tepat di garis yang melukai
      const w = b.gelombang, n = 44, pudar = jepit((78 - w.r) / 20, 0.35);
      for (let i = 0; i < n; i++) { const a = i * 6.283 / n; partikel.push([w.x + Math.cos(a) * w.r, 3 + (i % 2) * 2.5, w.y + Math.sin(a) * w.r / 1.3, 1, i % 2 ? 0.86 : 0.7, i % 2 ? 0.55 : 0.32, 0.9 * pudar, i % 2 ? 8 : 12]); }
    }
    if (id === 'buto' && b.babak === 1 && !['lumpuh', 'kalah'].includes(st)) for (let i = 0; i < 18; i++) { // tubuh menyala (babak garam): api di bahu, lengan, dan rambut
      const f = (time * 1.3 + i * 0.37) % 1, s = (i % 6 - 2.5) / 2.5;
      partikel.push([b.x + geser + s * 25 + Math.sin(time * 9 + i) * 1.5, (1 - Math.abs(s)) * 34 + 26 + (i % 3) * 5 + f * 18, b.y + 2, 1, 0.8 - f * 0.5, 0.2, 0.95 * (1 - f * f), 17 - f * 9]);
    }
    if (id === 'penjaga' && st === 'ancang') for (let i = 1; i < 19; i++) { // arah terjangan: titik menyala berjalan ke depan
      const k = (i * 10 + (time * 90) % 10) + 14, q = 1 - i / 24; partikel.push([b.x + Math.cos(b.a) * k, 3, b.y + Math.sin(b.a) * k, 1, i % 2 ? 0.42 : 0.82, i % 2 ? 0.24 : 0.36, 0.95 * q, 11]);
    }
    if (id === 'penjaga' && !['kalah', 'lumpuh'].includes(st)) for (let i = 0; i < 5; i++) { const f = (time * 0.7 + i * 0.37) % 1; partikel.push([b.x + Math.sin(i * 2.3) * 20, 14 + f * 46, b.y + 2, 1, 0.6 - f * 0.3, 0.2, 0.75 * (1 - f), 6]); }
    if (id === 'durgasana') efekDurgasana(b, st, umur, time, im, W, H, bawah * sy, naik, tint, terang, condong, bills, partikel, D);
    if (id === 'kala' && !['kalah', 'lumpuh'].includes(st)) for (let i = 0; i < 14; i++) { const q = time * 0.9 + i * 0.449, f = 0.5 + 0.5 * Math.sin(time * 3 + i); partikel.push([b.x + Math.cos(q) * 44, 42 + naik + Math.sin(q) * 36, b.y - 6, 1, 0.72 + f * 0.2, 0.3, 0.35 + f * 0.4, 6 + f * 4]); }
    if (st === 'lumpuh') for (let i = 0; i < 4; i++) { const a = time * 4 + i * 1.571; partikel.push([b.x + condong + Math.cos(a) * 17, 62 + Math.sin(a * 2) * 1.5, b.y + Math.sin(a) * 6, 1, 0.9, 0.5, 1, 7]); }
    return { bills, partikel };
  }

  // Jurnal memakai lukisan yang sama
  if (typeof SpritesHD !== 'undefined') {
    const asli = SpritesHD.getBoss, kanvas = {};
    SpritesHD.getBoss = (id, st, f) => {
      if (!ada(id)) return asli(id, st, f);
      if (!kanvas[id]) { const k = document.createElement('canvas'); k.width = k.height = 192; const g = k.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(gambar[id + '_jalan'], 0, 0, 192, 192); kanvas[id] = k; }
      return kanvas[id];
    };
  }
  // Potret kotak dialog: kepala dan bahu bos
  const potret = {};
  function potretBos(nama, kalah) {
    const id = { 'Buto Ijo': 'buto', 'Nakhoda Batu': 'nakhoda', 'Penjaga Kawah': 'penjaga', 'Ki Durgasana': 'durgasana', 'Naga Danau': 'naga', 'Rangda': 'rangda', 'Calon Arang (Rangda)': 'rangda', 'Panglima Ombak': 'ombak', 'Batara Kala': 'kala' }[nama];
    if (!id || !ada(id)) return null;
    const p = kalah && gambar[id + '_lemas'] ? 'lemas' : 'jalan', k = `${id}_${p}`;
    if (!potret[k]) { const u = UKURAN_BOS[k], s = (u[3] - u[1]) * 0.56, c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(gambar[k], (u[0] + u[2]) / 2 - s / 2, u[1] - 4, s, s, 0, 0, 128, 128); potret[k] = c.toDataURL(); }
    return potret[k];
  }
  return { ada, pose, potretBos, gambar };
})();
