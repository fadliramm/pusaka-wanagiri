// Bos Bab 5 — Naga Danau: buka kedua Pintu Air Arena bersamaan (E) agar ia terdampar dan bisa ditebas.
const Naga = (() => {
  const HP_BABAK = 20, SURUT = 4.2, AREA = { x0: 224, x1: 480, y0: 108, y1: 296 };
  const PETUNJUK = [
    'Naga berlindung di air! Buka kedua Pintu Air Arena di kiri & kanan (E) agar ia terdampar!',
    'Naga mulai menyemburkan ombak! Hindari atau tebas semburannya, lalu buka pintu air!',
    'Pusaran air menyedot ke tengah! Tetap bergerak, buka kedua pintu air, lalu tebas!',
  ];

  const baru = () => ({
    x: 352, y: 168, z: 0, hp: HP_BABAK * 3, penuh: HP_BABAK * 3, babak: 0,
    state: 'diam', t: 0, kedip: 0, jalan: 0, giliran: 0, pusaran: 0, a: 0,
  });
  const aktif = b => !!b && !['diam', 'kalah'].includes(b.state);
  const lamaSurut = b => 13 - b.babak;

  function mulai(b, api) { b.state = 'jalan'; b.t = 1.8; b.pusaran = 0; api.pesan(PETUNJUK[0], 6); }

  function terdampar(b, api) {
    b.state = 'lumpuh'; b.t = SURUT; b.pusaran = 0;
    [392, 523, 659, 784].forEach((f, i) => api.nada(f, f, 0.5, 'triangle', 0.08, i * 0.08));
    api.guncang(0.32); api.pesan('Air menyurut! Naga Danau terdampar — tebas sekarang!', 3.2);
  }

  function update(b, dt, api) {
    const p = api.player;
    b.kedip -= dt;
    if (!aktif(b)) return;
    b.t -= dt;

    // Pusaran air di Babak 3 menyedot Jaka perlahan ke tengah arena
    if (b.pusaran > 0) {
      b.pusaran -= dt;
      const px = 352 - p.x, py = 204 - p.y, pd = Math.hypot(px, py) || 1;
      if (pd > 18) api.geser(px / pd * 56 * dt, py / pd * 56 * dt);
      if (pd < 24) api.lukai(352, 204);
    }

    if (b.state === 'lumpuh') {
      if (b.t <= 0) { b.state = 'jalan'; b.t = 1.4; api.pesan('Air naik kembali! Buka lagi kedua pintu air!', 3); }
      return;
    }
    if (b.state === 'raung') {
      if (b.t <= 0) { b.state = 'jalan'; b.t = 1.2; b.giliran = 0; }
      return;
    }

    const dx = p.x - b.x, dy = p.y - b.y, d = Math.hypot(dx, dy) || 1;
    if (b.state === 'jalan') {
      const v = 34 + b.babak * 6;
      b.a += dt * (1.2 + b.babak * 0.25);
      const tx = 352 + Math.cos(b.a) * 86, ty = 178 + Math.sin(b.a * 1.4) * 52;
      const mx = tx - b.x, my = ty - b.y, md = Math.hypot(mx, my) || 1;
      b.x += mx / md * v * dt; b.y += my / md * v * dt; b.jalan += dt;
      if (b.t <= 0) {
        const pola = b.babak === 0 ? ['terjang'] : b.babak === 1 ? ['sembur', 'terjang'] : ['pusaran', 'sembur', 'terjang'];
        b.state = pola[b.giliran++ % pola.length];
        b.t = { terjang: 0.75, sembur: 0.65, pusaran: 0.75 }[b.state];
        b.arah = Math.atan2(dy, dx);
      }
    } else if (b.state === 'terjang') {
      const vx = Math.cos(b.arah) * 185, vy = Math.sin(b.arah) * 185;
      b.x += vx * dt; b.y += vy * dt; b.jalan += dt * 3;
      const mentok = b.x < AREA.x0 || b.x > AREA.x1 || b.y < AREA.y0 || b.y > AREA.y1;
      if (mentok) { api.guncang(0.2); api.bunyi('hentak'); }
      if (b.t <= 0 || mentok) { b.state = 'jalan'; b.t = 1.6; }
    } else if (b.state === 'sembur') {
      if (b.t <= 0) {
        const base = Math.atan2(dy, dx);
        for (const off of [-0.28, 0, 0.28]) api.tembak(b.x, b.y - 12, base + off, 125, 'air');
        api.bunyi('lempar'); api.puff(b.x, b.y - 16, '#8fe3e8', 8);
        b.state = 'jalan'; b.t = 1.9;
      }
    } else if (b.state === 'pusaran') {
      if (b.t <= 0) {
        b.pusaran = 3.2;
        api.bunyi('raung'); api.guncang(0.3);
        api.pesan('Pusaran air! Tahan arah menjauh dari tengah!', 2.4);
        b.state = 'jalan'; b.t = 2.6;
      }
    }

    b.x = Math.max(AREA.x0, Math.min(AREA.x1, b.x));
    b.y = Math.max(AREA.y0, Math.min(AREA.y1, b.y));
    if (Math.abs(p.x - b.x) < 20 && Math.abs(p.y - b.y) < 14) api.lukai(b.x, b.y);
  }

  function tebas(b, kuat, api) {
    if (b.state !== 'lumpuh') {
      api.bunyi('tang');
      if (api.pop) api.pop(b.x, b.y - 38, 'TERLINDUNG AIR', '#8fe3e8');
      return;
    }
    b.hp -= kuat; b.kedip = 0.14; api.bunyi('kena'); api.puff(b.x, b.y - 24, '#8fe3e8', 7);
    if (api.pop) api.pop(b.x, b.y - 36, `-${kuat}`, kuat >= 4 ? '#ffd766' : '#fffaf0');
    const batas = HP_BABAK * (2 - b.babak);
    if (b.hp > batas) return;
    b.hp = batas; b.babak++; b.pusaran = 0; api.kosongkan();
    if (b.babak === 3) {
      b.state = 'kalah'; api.guncang(0.5); api.bunyi('mati'); api.menang(); return;
    }
    b.state = 'raung'; b.t = 1.5; api.guncang(0.4); api.bunyi('raung'); api.pesan(PETUNJUK[b.babak], 5);
  }

  function draw(g, b, time, api) {
    const x = Math.round(b.x), y = Math.round(b.y), S = Sprites.naga;
    api.shadow(x, y, 22);
    const lemas = b.state === 'lumpuh' || b.state === 'kalah';
    const img = lemas ? S.lemas : (b.state === 'raung' || b.state === 'sembur') ? S.raung : S.jalan[Math.floor(b.jalan * 5) % 2];
    const src = b.kedip > 0 ? Sprites.warnai(img, '#ffffff') : img;
    const getar = ['raung', 'sembur', 'pusaran'].includes(b.state) ? Math.round(Math.sin(time * 55) * 1.5) : 0;
    g.drawImage(src, x - (src.width >> 1) + getar, y + 4 - src.height);
    if (b.state === 'lumpuh') {
      for (let i = 0; i < 3; i++) {
        const a = time * 4.5 + i * 2.1;
        g.fillStyle = '#ffe08a'; g.fillRect(Math.round(x + Math.cos(a) * 18) - 1, Math.round(y - 58 + Math.sin(a) * 4) - 1, 3, 3);
      }
    }
  }

  function drawLantai(g, b, time) {
    if (b.pusaran > 0) {
      for (let i = 0; i < 4; i++) {
        const r = 22 + i * 18, a0 = time * 5 + i;
        g.strokeStyle = i === 0 ? '#d9ffff' : 'rgba(95,212,232,.65)'; g.lineWidth = 2;
        g.beginPath(); g.arc(352, 204, r, a0, a0 + 4.2); g.stroke();
      }
    }
  }

  return { SURUT, lamaSurut, baru, mulai, aktif, update, tebas, draw, drawLantai, terdampar, bar: Bos.bar };
})();
Dasar.bos.modul = Naga;
