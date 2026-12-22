// Penjaga Kawah (Sangkuriang): hanya melemah kalau keempat tungku menyala bersamaan dan fajar palsu muncul.
const Penjaga = (() => {
  const HP_BABAK = 18, RETAK = 3.8, FAJAR = 4.2, AREA = { x0: 214, x1: 490, y0: 110, y1: 308 };
  const LAJUR = 5, LEBAR = 64, KIRI = 192;
  const PETUNJUK = [
    'Ia membenci cahaya. Nyalakan keempat tungku sebelum ada yang padam! (E)',
    'Ia bersiap menerjang! Tungku yang dilewatinya akan padam.',
    'Lantai retak! Cari lajur yang tidak menyala.',
  ];
  const baru = () => ({ x: 352, y: 160, z: 0, hp: HP_BABAK * 3, penuh: HP_BABAK * 3, babak: 0, state: 'diam', t: 0, kedip: 0, jalan: 0, giliran: 0, batu: [], a: 0, aman: -1, kena: false });
  const aktif = b => !!b && !['diam', 'kalah'].includes(b.state);
  const lamaApi = b => 15 - b.babak;                      // detik sebelum tungku padam sendiri
  function mulai(b, api) { b.state = 'jalan'; b.t = 2; api.pesan(PETUNJUK[0], 6); }
  function silau(b, api) {
    b.state = 'lumpuh'; b.t = RETAK; b.batu = []; b.aman = -1;
    [523, 659, 784, 1047].forEach((f, i) => api.nada(f, f, 0.6, 'triangle', 0.09, i * 0.09));
    api.guncang(0.3); api.pesan('Fajar menyingsing! Tebas sekarang!');
  }

  function update(b, dt, api) {
    const p = api.player;
    b.kedip -= dt;
    if (!aktif(b)) return;
    b.t -= dt;

    for (const q of b.batu) {
      const lama = q.t; q.t -= dt;
      const kena = Math.hypot(p.x - q.x, (p.y - 3 - q.y) * 1.3) < 19;
      if (lama > 0 && q.t <= 0) { api.bunyi('hentak'); api.guncang(0.15); api.puff(q.x, q.y - 4, '#ff9a3c', 10); if (kena) api.lukai(q.x, q.y); }
      else if (q.t <= 0 && kena) api.lukai(q.x, q.y);     // genangan bara
    }
    b.batu = b.batu.filter(q => q.t > -1.8);

    if (b.state === 'lumpuh') { if (b.t <= 0) { b.state = 'jalan'; b.t = 1.2; api.pesan('Cahayanya memudar. Nyalakan lagi tungkunya!'); } return; }
    if (b.state === 'raung') { if (b.t <= 0) { b.state = ['bidik', 'ancang', 'retak'][b.babak]; b.t = [0.6, 0.8, 1.3][b.babak]; b.giliran = 0; b.aman = b.state === 'retak' ? Math.random() * LAJUR | 0 : -1; } return; }

    const dx = p.x - b.x, dy = p.y - b.y, d = Math.hypot(dx, dy) || 1;
    if (b.state === 'jalan') {
      const v = 30 + b.babak * 5;
      if (d > 16) { b.x += dx / d * v * dt; b.y += dy / d * v * dt; b.jalan += dt; }
      if (b.t <= 0) {
        const pilihan = ['bidik', 'ancang', 'retak'].slice(0, b.babak + 1);
        b.state = pilihan[b.giliran++ % pilihan.length];
        b.t = { bidik: 0.6, ancang: 0.8, retak: 1.3 }[b.state];
        if (b.state === 'retak') b.aman = Math.random() * LAJUR | 0;
      }
    } else if (b.state === 'bidik') {
      if (b.t <= 0) {
        // Bongkah bara jatuh di dekat Jaka
        for (let i = 0; i <= b.babak; i++) { const a = Math.random() * 6.28, r = i ? 44 : 0; b.batu.push({ x: Math.max(200, Math.min(504, p.x + Math.cos(a) * r)), y: Math.max(80, Math.min(312, p.y - 3 + Math.sin(a) * r)), t: 0.95 + i * 0.2, lama: 0.95 + i * 0.2 }); }
        b.state = 'jalan'; b.t = 1.7; api.bunyi('lempar');
      }
    } else if (b.state === 'ancang') {
      if (b.t > 0.25) b.a = Math.atan2(dy, dx);           // arah terkunci sesaat sebelum menerjang
      if (b.t <= 0) { b.state = 'terjang'; b.t = 0.95; api.bunyi('raung'); }
    } else if (b.state === 'terjang') {
      const x = b.x + Math.cos(b.a) * 235 * dt, y = b.y + Math.sin(b.a) * 235 * dt;
      b.x = x; b.y = y; b.jalan += dt * 3;
      for (const k of Kawah.tungku) if (k.t > 0 && Math.hypot(k.x - b.x, k.y - b.y) < 26) { k.t = 0.01; api.bunyi('tang'); }
      const mentok = x < AREA.x0 || x > AREA.x1 || y < AREA.y0 || y > AREA.y1;
      if (Math.hypot(dx, dy) < 22) api.lukai(b.x, b.y);
      if (mentok) { api.guncang(0.3); api.bunyi('hentak'); }
      if (b.t <= 0 || mentok) { b.state = 'jalan'; b.t = 1.8; }
    } else if (b.state === 'retak') {
      if (b.t <= 0) { b.state = 'sembur'; b.t = 0.7; api.bunyi('hentak'); api.bunyi('api'); api.guncang(0.5); }
    } else if (b.state === 'sembur') {
      if (Math.abs((p.x - KIRI) - (b.aman + 0.5) * LEBAR) > LEBAR / 2 + 3) api.lukai(p.x, p.y - 20);
      if (b.t <= 0) { b.state = 'jalan'; b.t = 2; b.aman = -1; }
    }
    b.x = Math.max(AREA.x0, Math.min(AREA.x1, b.x)); b.y = Math.max(AREA.y0, Math.min(AREA.y1, b.y));
    if (Math.abs(dx) < 17 && Math.abs(dy) < 12) api.lukai(b.x, b.y);
  }

  function tebas(b, kuat, api) {
    if (b.state !== 'lumpuh') { api.bunyi('tang'); if (api.pop) api.pop(b.x, b.y - 36, 'KEBAL', '#ffb03b'); return; }
    b.hp -= kuat; b.kedip = 0.14; api.bunyi('kena'); api.puff(b.x, b.y - 24, '#ff9a3c', 6);
    if (api.pop) api.pop(b.x, b.y - 34, `-${kuat}`, kuat >= 4 ? '#ffd766' : '#fffaf0');
    const batas = HP_BABAK * (2 - b.babak);
    if (b.hp > batas) return;
    b.hp = batas; b.babak++; b.batu = []; b.aman = -1; api.kosongkan();
    if (b.babak === 3) { b.state = 'kalah'; api.guncang(0.6); api.bunyi('mati'); api.menang(); return; }
    b.state = 'raung'; b.t = 1.6; api.guncang(0.5); api.bunyi('raung'); api.pesan(PETUNJUK[b.babak], 5);
  }

  function draw(g, b, time, api) {
    const x = Math.round(b.x), y = Math.round(b.y), S = Sprites.penjaga;
    api.shadow(x, y, 18);
    if (b.state === 'ancang') for (let i = 24; i < 200; i += 10) { g.fillStyle = Math.floor(time * 12) % 2 ? '#ff6a3c' : '#ffd766'; g.fillRect(Math.round(x + Math.cos(b.a) * i) - 2, Math.round(y - 4 + Math.sin(b.a) * i) - 2, 4, 4); }
    const lemas = b.state === 'lumpuh' || b.state === 'kalah', turun = lemas ? 8 : 0;
    const getar = ['bidik', 'ancang', 'retak', 'raung'].includes(b.state) ? Math.round(Math.sin(time * 60) * 1.5) : 0;
    const img = lemas ? S.lemas : S.jalan[Math.floor(b.jalan * 5) % 2], h = img.height - turun;
    const src = b.kedip > 0 ? Sprites.warnai(img, '#ffffff') : img;
    g.drawImage(src, 0, 0, src.width, h, x - (src.width >> 1) + getar, y + 2 - h, src.width, h);
    if (b.state === 'lumpuh') for (let i = 0; i < 3; i++) { const a = time * 4 + i * 2.1; g.fillStyle = '#ffe08a'; g.fillRect(Math.round(x + Math.cos(a) * 16) - 1, Math.round(y - 62 + Math.sin(a) * 4) - 1, 3, 3); }
  }

  // Tanda di lantai: tempat jatuh bongkah bara dan lajur yang akan menyembur.
  function drawLantai(g, b, time) {
    for (let i = 0; b.aman >= 0 && i < LAJUR; i++) if (i !== b.aman) {
      const X = KIRI + i * LEBAR, sembur = b.state === 'sembur';
      g.fillStyle = sembur ? 'rgba(255,150,50,.75)' : `rgba(226,88,31,${0.22 + 0.16 * Math.sin(time * 14)})`; g.fillRect(X + 2, 64, LEBAR - 4, 256);
      if (sembur) for (let j = 0; j < 22; j++) { const f = (time * 2.4 + j * 0.31) % 1; g.fillStyle = j % 2 ? '#ffeaa0' : '#ffb03b'; g.fillRect(Math.round(X + 5 + (j * 23) % (LEBAR - 14)), Math.round(74 + (j * 47) % 236 - f * 14), 5, 10); }
    }
    for (const q of b.batu) {
      const x = Math.round(q.x), y = Math.round(q.y), r = q.t > 0 ? 17 * (1 - q.t / q.lama * 0.6) : 17 * Math.min(1, (q.t + 1.8) * 2);
      for (let j = -12; j <= 12; j++) { const w = Math.round(r * Math.sqrt(Math.max(0, 1 - j * j / (r * r * 0.56)))); if (w > 0) { g.fillStyle = q.t > 0 ? 'rgba(20,8,10,.55)' : Math.abs(j) < 5 ? '#ffb03b' : '#d8502a'; g.fillRect(x - w, y + j, w * 2, 1); } }
    }
  }
  function drawJatuh(g, b) {
    for (const q of b.batu) if (q.t > 0) { const x = Math.round(q.x), y = Math.round(q.y - q.t * 210); for (const [r, c] of [[8, '#3d1512'], [6, '#c2401c'], [3, '#ffb03b']]) { g.fillStyle = c; g.fillRect(x - r, y - r + 2, r * 2, r * 2 - 4); g.fillRect(x - r + 2, y - r, r * 2 - 4, r * 2); } }
  }

  return { FAJAR, baru, mulai, aktif, update, tebas, draw, drawLantai, drawJatuh, lamaApi, silau };
})();
Kawah.bos.modul = Penjaga;
