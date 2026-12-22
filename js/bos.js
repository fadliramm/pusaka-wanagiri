// Buto Ijo: tiga babak, masing-masing hanya takluk pada satu bekal Timun Mas.
const Bos = (() => {
  const HP_BABAK = 10, LUMPUH = 4.6;
  const BEKAL = ['timun', 'garam', 'terasi'];
  const NAMA = { timun: 'Biji timun', garam: 'Garam', terasi: 'Terasi' };
  const PETUNJUK = [
    'Buto Ijo bersiap menyeruduk! Lempar biji timun (1) ke jalurnya.',
    'Tubuhnya menyala! Garam (2) akan berubah menjadi air laut.',
    'Ia mulai melompat! Terasi (3) akan berubah menjadi lumpur isap.',
  ];
  const BERHASIL = ['Sulur timun menjerat Buto Ijo! Tebas sekarang!', 'Air laut memadamkan apinya! Tebas sekarang!', 'Buto Ijo terisap lumpur! Tebas sekarang!'];
  const AREA = { x0: 216, x1: 488, y0: 122, y1: 314 };

  const baru = () => ({ x: 352, y: 160, z: 0, hp: HP_BABAK * 3, babak: 0, state: 'diam', t: 0, abai: 0, kedip: 0, vx: 0, vy: 0, gelombang: null, jalan: 0 });

  function mulai(b, api) { b.state = 'jalan'; b.t = 1.6; api.pesan(PETUNJUK[0], 5); }
  const aktif = b => b && !['diam', 'kalah'].includes(b.state);

  function update(b, dt, api) {
    const p = api.player;
    b.kedip -= dt; b.abai -= dt;
    if (b.gelombang) {
      const w = b.gelombang; w.r += 130 * dt;
      const d = Math.hypot(p.x - w.x, (p.y - w.y) * 1.3);
      if (Math.abs(d - w.r) < 7) api.lukai(w.x, w.y);
      if (w.r > 72) b.gelombang = null;
    }
    if (!aktif(b)) return;
    b.t -= dt;
    const dx = p.x - b.x, dy = p.y - b.y, d = Math.hypot(dx, dy) || 1;

    if (b.state === 'lumpuh') { if (b.t <= 0) { b.state = 'jalan'; b.t = 1.4; b.abai = 1; api.pesan('Buto Ijo lepas!'); } return; }

    if (b.z < 4 && b.abai <= 0 && b.state !== 'raung') for (const h of api.hamparan()) {
      if (Math.hypot(h.x - b.x, (h.y - b.y) * 1.2) > h.r + 12) continue;
      if (h.jenis === BEKAL[b.babak]) {
        b.state = 'lumpuh'; b.t = LUMPUH; b.z = 0; h.t = LUMPUH; h.x = b.x; h.y = b.y; h.r = 28;
        api.bunyi('penting'); api.pesan(BERHASIL[b.babak]); return;
      }
      h.t = 0; b.abai = 0.5; api.pesan(`${NAMA[h.jenis]} tidak mempan sekarang. Coba bekal lain!`);
    }

    if (b.state === 'raung') { if (b.t <= 0) { b.state = 'jalan'; b.t = 1.5; } return; }
    if (b.state === 'jalan') {
      const v = 34 + b.babak * 5;
      if (d > 14) { b.x += dx / d * v * dt; b.y += dy / d * v * dt; b.jalan += dt; }
      if (b.t <= 0) { b.state = ['ancang', 'semprot', 'jongkok'][b.babak]; b.t = [0.75, 0.7, 0.5][b.babak]; }
    } else if (b.state === 'ancang') {
      if (b.t <= 0) { b.state = 'seruduk'; b.t = 1; b.vx = dx / d * 185; b.vy = dy / d * 185; api.bunyi('raung'); }
    } else if (b.state === 'seruduk') {
      b.x += b.vx * dt; b.y += b.vy * dt; b.jalan += dt * 3;
      const tembok = b.x < AREA.x0 || b.x > AREA.x1 || b.y < AREA.y0 || b.y > AREA.y1;
      if (tembok) { api.guncang(0.3); api.bunyi('hentak'); }
      if (tembok || b.t <= 0) { b.state = 'jalan'; b.t = 1.5; }
    } else if (b.state === 'semprot') {
      if (b.t <= 0) {
        const a = Math.atan2(p.y - 7 - (b.y - 34), dx);
        for (let i = -2; i <= 2; i++) api.tembak(b.x, b.y - 34, a + i * 0.32, 96);
        b.state = 'jalan'; b.t = 1.9;
      }
    } else if (b.state === 'jongkok') {
      if (b.t <= 0) { b.state = 'lompat'; b.t = 0.95; b.vx = dx / 0.95; b.vy = dy / 0.95; api.bunyi('raung'); }
    } else if (b.state === 'lompat') {
      b.x += b.vx * dt; b.y += b.vy * dt;
      b.z = Math.max(0, Math.sin((1 - b.t / 0.95) * Math.PI) * 70);
      if (b.t <= 0) { b.z = 0; b.state = 'jalan'; b.t = 1.7; b.gelombang = { x: b.x, y: b.y, r: 14 }; api.guncang(0.35); api.bunyi('hentak'); }
    }
    b.x = Math.max(AREA.x0, Math.min(AREA.x1, b.x)); b.y = Math.max(AREA.y0, Math.min(AREA.y1, b.y));
    if (b.z < 8 && Math.abs(dx) < 19 && Math.abs(dy) < 13) api.lukai(b.x, b.y);
  }

  function tebas(b, kuat, api) {
    if (b.state !== 'lumpuh') { api.bunyi('tang'); if (api.pop) api.pop(b.x, b.y - 36, 'KEBAL', '#d9c7a3'); return; }
    b.hp -= kuat; b.kedip = 0.14; api.bunyi('kena'); api.puff(b.x, b.y - 24, '#8fc24d', 6);
    if (api.pop) api.pop(b.x, b.y - 34, `-${kuat}`, kuat >= 4 ? '#ffd766' : '#fffaf0');
    const batas = HP_BABAK * (2 - b.babak);
    if (b.hp > batas) return;
    b.hp = batas; b.babak++; b.gelombang = null;
    api.kosongkan();
    if (b.babak === 3) { b.state = 'kalah'; b.t = 0; api.guncang(0.6); api.bunyi('mati'); api.menang(); return; }
    b.state = 'raung'; b.t = 1.5; api.guncang(0.5); api.bunyi('raung'); api.pesan(PETUNJUK[b.babak], 5);
  }

  function draw(g, b, time, api) {
    const x = Math.round(b.x), y = Math.round(b.y), z = Math.round(b.z);
    if (b.gelombang) {
      const w = b.gelombang;
      for (let a = 0; a < 6.28; a += 0.1) { g.fillStyle = a % 0.2 < 0.1 ? '#e0bb85' : '#a9ada2'; g.fillRect(Math.round(w.x + Math.cos(a) * w.r) - 1, Math.round(w.y + Math.sin(a) * w.r / 1.3) - 2, 4, 4); }
    }
    api.shadow(x, y, z > 10 ? 13 : 19);
    const turun = b.state === 'kalah' || b.state === 'lumpuh' ? 8 : b.state === 'jongkok' ? 5 : 0;
    const getar = ['ancang', 'semprot', 'raung'].includes(b.state) ? Math.round(Math.sin(time * 60) * 1.5) : 0;
    const img = b.state === 'kalah' || b.state === 'lumpuh' ? Sprites.buto.lemas : b.state === 'raung' || b.state === 'semprot' ? Sprites.buto.raung : Sprites.buto.jalan[Math.floor(b.jalan * 5) % 2];
    const h = img.height - turun, X = x - (img.width >> 1) + getar, Y = y + 2 - h - z;
    const src = b.kedip > 0 ? Sprites.warnai(img, '#ffffff') : img;
    g.drawImage(src, 0, 0, src.width, h, X, Y, src.width, h);
    if (b.babak === 1 && b.state !== 'lumpuh') for (let i = 0; i < 7; i++) api.flame(X + 6 + i * 9, Y + 12 + Math.round(Math.abs(i - 3) * 6), i);
    if (b.state === 'lumpuh') for (let i = 0; i < 3; i++) { const a = time * 4 + i * 2.1; g.fillStyle = '#ffe08a'; g.fillRect(Math.round(x + Math.cos(a) * 16) - 1, Math.round(Y - 2 + Math.sin(a) * 4) - 1, 3, 3); }
  }

  function bar(g, b, vw, kiri = 0, nama = '') {
    const w = Math.min(148, Math.max(96, vw - kiri - 16));
    const x = Math.min(vw - w - 8, Math.max(kiri + 6, Math.round(vw / 2 - w / 2))), y = 8;
    g.fillStyle = '#2b1a17'; g.fillRect(x - 2, y - 2, w + 4, 9);
    g.fillStyle = '#5b2a2a'; g.fillRect(x, y, w, 5);
    const isi = Math.max(0, Math.round(w * b.hp / (b.penuh || HP_BABAK * 3)));
    g.fillStyle = b.state === 'lumpuh' ? '#f2c55c' : '#7fb341'; g.fillRect(x, y, isi, 5);
    g.fillStyle = '#2b1a17'; g.fillRect(x + Math.round(w / 3), y, 1, 5); g.fillRect(x + Math.round(w * 2 / 3), y, 1, 5);
    // Indikator fase (3 permata)
    for (let i = 0; i < 3; i++) {
      const px = x + w - 4 - (2 - i) * 7, py = y + 11;
      g.fillStyle = '#2b1a17'; g.fillRect(px - 2, py - 2, 5, 5);
      g.fillStyle = i < 3 - b.babak ? '#f2c55c' : '#4a3b3b'; g.fillRect(px - 1, py - 1, 3, 3);
    }
    if (nama) {
      g.font = 'bold 7px Georgia, serif';
      g.fillStyle = '#2b1a17'; g.fillText(nama, x + 1, y + 15);
      g.fillStyle = '#f6e7c1'; g.fillText(nama, x, y + 14);
    }
  }

  return { BEKAL, baru, mulai, aktif, update, tebas, draw, bar };
})();
Candi.bos.modul = Bos;
