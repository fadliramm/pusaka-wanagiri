// Nakhoda Batu: kulitnya hanya retak kalau terkena peluru meriam di geladak.
const Nakhoda = (() => {
  const HP_BABAK = 16, RETAK = 3.6, AREA = { x0: 232, x1: 472, y0: 116, y1: 312 };
  const PETUNJUK = [
    'Kulitnya sekeras batu! Pancing ia ke depan meriam, lalu tekan E di dekat meriam.',
    'Ia memanggil awaknya! Jauhi putaran jangkarnya.',
    'Ombak datang! Berdirilah di celah yang terbuka.',
  ];
  const baru = () => ({ x: 352, y: 150, z: 0, hp: HP_BABAK * 3, penuh: HP_BABAK * 3, babak: 0, state: 'diam', t: 0, kedip: 0, jalan: 0, jangkar: null, ombak: null, peluru: [], giliran: 0 });
  const aktif = b => !!b && !['diam', 'kalah'].includes(b.state);
  function mulai(b, api) { b.state = 'jalan'; b.t = 2; api.pesan(PETUNJUK[0], 6); }

  function tembak(b, m, api) { b.peluru.push({ x: m.x + m.arah * 14, y: m.y - 8, v: m.arah * 250 }); api.bunyi('hentak'); api.guncang(0.15); api.puff(m.x + m.arah * 16, m.y - 8, '#e9dfc6', 10); }

  function update(b, dt, api) {
    const p = api.player;
    b.kedip -= dt;
    for (const q of b.peluru) {
      q.x += q.v * dt;
      if (b.state !== 'lumpuh' && aktif(b) && Math.abs(q.x - b.x) < 18 && Math.abs(q.y - (b.y - 12)) < 22) {
        q.v = 0; b.state = 'lumpuh'; b.t = RETAK; b.jangkar = null;
        api.bunyi('mati'); api.guncang(0.4); api.puff(b.x, b.y - 24, '#a9b3bb', 18); api.pesan('Kulit batunya retak! Tebas sekarang!');
      }
    }
    b.peluru = b.peluru.filter(q => q.v && q.x > 190 && q.x < 514);
    if (!aktif(b)) return;
    b.t -= dt;

    if (b.ombak) {
      const o = b.ombak; o.y += 78 * dt;
      if (Math.abs(p.y - 4 - o.y) < 7 && Math.abs(p.x - o.celah) > 27) api.lukai(p.x, p.y - 20);
      if (o.y > 324) b.ombak = null;
    }
    if (b.state === 'lumpuh') { if (b.t <= 0) { b.state = 'jalan'; b.t = 1.2; api.pesan('Kulitnya kembali membatu!'); } return; }
    if (b.state === 'raung') { if (b.t <= 0) { b.state = ['bidik', 'ancang', 'panggilOmbak'][b.babak]; b.t = 0.8; b.giliran = 0; } return; } // babak dibuka dengan jurus barunya

    const dx = p.x - b.x, dy = p.y - b.y, d = Math.hypot(dx, dy) || 1;
    if (b.state === 'jalan') {
      const v = 32 + b.babak * 5;
      if (d > 16) { b.x += dx / d * v * dt; b.y += dy / d * v * dt; b.jalan += dt; }
      if (b.t <= 0) {
        const pilihan = ['bidik', 'ancang', 'panggilOmbak'].slice(0, b.babak + 1);
        b.state = pilihan[b.giliran++ % pilihan.length];
        if (b.state === 'panggilOmbak' && b.ombak) b.state = 'bidik';
        b.t = 0.65;
      }
    } else if (b.state === 'bidik') {
      if (b.t <= 0) { b.jangkar = { x: b.x, y: b.y - 20, vx: dx / d * 175, vy: (dy + 12) / d * 175, t: 0.7, pulang: false }; b.state = 'lempar'; b.t = 3; api.bunyi('tebas'); }
    } else if (b.state === 'lempar') {
      const j = b.jangkar;
      if (!j) { b.state = 'jalan'; b.t = 1; return; }
      j.t -= dt;
      if (j.t <= 0) { const ax = b.x - j.x, ay = b.y - 20 - j.y, a = Math.hypot(ax, ay) || 1; j.vx = ax / a * 190; j.vy = ay / a * 190; if (a < 12) { b.jangkar = null; b.state = 'jalan'; b.t = 1.3; return; } }
      j.x += j.vx * dt; j.y += j.vy * dt;
      if (Math.abs(j.x - p.x) < 12 && Math.abs(j.y - (p.y - 8)) < 13) api.lukai(j.x, j.y);
    } else if (b.state === 'ancang') {
      if (b.t <= 0) { b.state = 'putar'; b.t = 0.8; api.bunyi('raung'); }
    } else if (b.state === 'putar') {
      if (Math.hypot(dx, dy * 1.2) < 50) api.lukai(b.x, b.y);
      if (b.t <= 0) { b.state = 'jalan'; b.t = 1.5; }
    } else if (b.state === 'panggilOmbak') {
      if (b.t <= 0) { b.ombak = { y: 70, celah: 240 + Math.random() * 224 }; b.state = 'jalan'; b.t = 2.2; api.bunyi('api'); }
    }
    b.x = Math.max(AREA.x0, Math.min(AREA.x1, b.x)); b.y = Math.max(AREA.y0, Math.min(AREA.y1, b.y));
    if (Math.abs(dx) < 17 && Math.abs(dy) < 12) api.lukai(b.x, b.y);
  }

  function tebas(b, kuat, api) {
    if (b.state !== 'lumpuh') { api.bunyi('tang'); if (api.pop) api.pop(b.x, b.y - 36, 'BATU!', '#b9c6d0'); return; }
    b.hp -= kuat; b.kedip = 0.14; api.bunyi('kena'); api.puff(b.x, b.y - 24, '#a9b3bb', 6);
    if (api.pop) api.pop(b.x, b.y - 34, `-${kuat}`, kuat >= 4 ? '#ffd766' : '#fffaf0');
    const batas = HP_BABAK * (2 - b.babak);
    if (b.hp > batas) return;
    b.hp = batas; b.babak++; b.ombak = null; b.jangkar = null; b.peluru = []; api.kosongkan();
    if (b.babak === 3) { b.state = 'kalah'; api.guncang(0.6); api.bunyi('mati'); api.menang(); return; }
    b.state = 'raung'; b.t = 1.6; api.guncang(0.5); api.bunyi('raung'); api.pesan(PETUNJUK[b.babak], 5);
    if (b.babak === 1) for (const x of [250, 454]) api.panggil({ type: 'awak', x, y: 110, bangun: true, hp: 2 });
  }

  function draw(g, b, time, api) {
    const x = Math.round(b.x), y = Math.round(b.y), S = Sprites.nakhoda;
    if (b.ombak) for (let i = 200; i < 504; i += 8) {
      if (Math.abs(i + 4 - b.ombak.celah) < 32) continue;
      const h = 12 + Math.round(Math.sin(time * 9 + i / 13) * 3), Y = Math.round(b.ombak.y);
      g.fillStyle = '#2f7488'; g.fillRect(i, Y - h, 8, h + 4); g.fillStyle = '#58a9bb'; g.fillRect(i, Y - h, 8, 5); g.fillStyle = '#e4f5f4'; g.fillRect(i, Y - h - 2, 8, 3);
    }
    if (b.state === 'ancang' || b.state === 'putar') {
      const R = b.state === 'putar' ? 50 : 50 * (1 - Math.max(0, b.t) / 0.65);
      for (let a = 0; a < 6.28; a += 0.09) { g.fillStyle = b.state === 'putar' ? '#e4f5f4' : '#d8584a'; g.fillRect(Math.round(x + Math.cos(a) * R) - 1, Math.round(y + Math.sin(a) * R / 1.2) - 1, 2, 2); }
    }
    api.shadow(x, y, 17);
    const lemas = b.state === 'lumpuh' || b.state === 'kalah', turun = lemas ? 7 : 0;
    const getar = ['bidik', 'ancang', 'panggilOmbak', 'raung'].includes(b.state) ? Math.round(Math.sin(time * 60) * 1.5) : 0;
    const img = lemas ? S.lemas : S.jalan[Math.floor(b.jalan * 5) % 2], h = img.height - turun;
    const src = b.kedip > 0 ? Sprites.warnai(img, '#ffffff') : img;
    g.drawImage(src, 0, 0, src.width, h, x - (src.width >> 1) + getar, y + 2 - h, src.width, h);
    const jangkar = (jx, jy) => g.drawImage(Sprites.jangkar, Math.round(jx) - 9, Math.round(jy) - 10);
    if (b.state === 'putar') { const a = time * 16; jangkar(x + Math.cos(a) * 42, y - 10 + Math.sin(a) * 34); }
    else if (b.jangkar) {
      for (let i = 1; i < 9; i++) { g.fillStyle = i % 2 ? '#8a96a1' : '#5d6873'; g.fillRect(Math.round(x + (b.jangkar.x - x) * i / 9) - 1, Math.round(y - 22 + (b.jangkar.y - y + 22) * i / 9) - 1, 3, 3); }
      jangkar(b.jangkar.x, b.jangkar.y);
    } else if (!lemas) jangkar(x + 25 + getar, y - 20);
    for (const q of b.peluru) { g.fillStyle = '#1d232a'; g.fillRect(Math.round(q.x) - 4, Math.round(q.y) - 3, 8, 7); g.fillRect(Math.round(q.x) - 3, Math.round(q.y) - 4, 6, 9); g.fillStyle = '#77808a'; g.fillRect(Math.round(q.x) - 2, Math.round(q.y) - 2, 2, 2); }
    if (b.state === 'lumpuh') for (let i = 0; i < 3; i++) { const a = time * 4 + i * 2.1; g.fillStyle = '#ffe08a'; g.fillRect(Math.round(x + Math.cos(a) * 16) - 1, Math.round(y - 62 + Math.sin(a) * 4) - 1, 3, 3); }
  }

  return { baru, mulai, aktif, update, tebas, draw, tembak };
})();
Kapal.bos.modul = Nakhoda;
