// Ki Durgasana: bola ilmunya harus ditebas kembali ke arahnya. Tiruannya tidak punya bayangan.
const Durgasana = (() => {
  const HP_BABAK = 34, RETAK = 4, TEMPAT = [[352, 156], [250, 164], [454, 164], [270, 236], [434, 236], [352, 210]];
  const WARNA = ['#7fd06a', '#5fc8e8', '#ff9a3c'];
  const PETUNJUK = [
    'Tebas bola ilmunya tepat saat mendekat, supaya berbalik ke arahnya!',
    'Ia membuat tiruan! Hanya yang asli yang punya bayangan.',
    'Kini ia bisa menepis bolanya. Tebas terus sampai ia kewalahan!',
  ];
  const baru = () => ({ x: 352, y: 156, z: 0, hp: HP_BABAK * 3, penuh: HP_BABAK * 3, babak: 0, state: 'diam', t: 0, kedip: 0, jalan: 0, giliran: 0, bola: [], tiru: [], petir: [], sisa: 0, bidik: 0 });
  const aktif = b => !!b && !['diam', 'kalah'].includes(b.state);
  function mulai(b, api) { b.state = 'melayang'; b.t = 1.6; api.pesan(PETUNJUK[0], 6); }
  const acak = a => a[Math.random() * a.length | 0];

  function pindah(b, api) {
    api.puff(b.x, b.y - 24, '#8e54be', 14); api.bunyi('lempar');
    const p = api.player, boleh = TEMPAT.filter(([x, y]) => Math.hypot(x - p.x, y - p.y) > 62 && Math.hypot(x - b.x, y - b.y) > 20).sort(() => Math.random() - 0.5);
    const n = b.babak === 1 ? 3 : 1, pilih = boleh.slice(0, n);
    if (pilih.length) [b.x, b.y] = pilih[0];
    b.tiru = pilih.slice(1).map(([x, y]) => ({ x, y }));
    for (const q of [b, ...b.tiru]) api.puff(q.x, q.y - 24, '#8e54be', 10);
  }
  function lempar(b, q, asli, api) {
    const p = api.player, a = Math.atan2(p.y - 8 - (q.y - 30), p.x - q.x), v = 100 + b.babak * 10;
    b.bola.push({ x: q.x, y: q.y - 30, vx: Math.cos(a) * v, vy: Math.sin(a) * v, v, asli, balik: false, t: 5 });
  }

  function update(b, dt, api) {
    const p = api.player;
    b.kedip -= dt; b.jalan += dt;
    if (!aktif(b)) { b.bola = []; b.tiru = []; b.petir = []; return; }
    b.t -= dt;

    const ARAH = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[p.dir];
    for (const q of b.bola) {
      q.t -= dt;
      const tx = q.balik ? b.x : p.x, ty = q.balik ? b.y - 28 : p.y - 8, d = Math.hypot(tx - q.x, ty - q.y) || 1;
      const k = Math.min(1, dt * (q.balik ? 9 : 1.5));     // membelok sedikit ke sasarannya
      q.vx += ((tx - q.x) / d * q.v - q.vx) * k; q.vy += ((ty - q.y) / d * q.v - q.vy) * k;
      q.x += q.vx * dt; q.y += q.vy * dt;
      if (!q.balik && p.tebas > 0 && Math.hypot(q.x - (p.x + ARAH[0] * 14), q.y - (p.y - 8 + ARAH[1] * 14)) < 21) {
        if (!q.asli) { q.t = 0; api.puff(q.x, q.y, '#b9a8c8', 10); api.bunyi('kena'); continue; }
        q.balik = true; q.v = Math.min(230, q.v * 1.25 + 25); q.t = 5; api.bunyi('tang'); api.guncang(0.1); api.puff(q.x, q.y, WARNA[b.babak], 8);
      } else if (!q.balik && d < 9) { q.t = 0; api.puff(q.x, q.y, '#8e54be', 10); api.lukai(q.x - q.vx * 0.1, q.y - q.vy * 0.1 + 8); }
      else if (q.balik && d < 15) {
        if (b.state === 'lumpuh') { q.t = 0; continue; }
        if (b.sisa > 0) { b.sisa--; q.balik = false; q.v = Math.min(210, q.v * 1.08); const a = Math.atan2(p.y - 8 - q.y, p.x - q.x); q.vx = Math.cos(a) * q.v; q.vy = Math.sin(a) * q.v; q.t = 5; api.bunyi('tang'); continue; }
        q.t = 0; b.state = 'lumpuh'; b.t = RETAK; b.tiru = []; b.petir = []; api.kosongkan(); b.bola.forEach(o => { o.t = 0; });
        api.bunyi('mati'); api.guncang(0.4); api.puff(b.x, b.y - 28, WARNA[b.babak], 20); api.pesan('Ilmunya berbalik! Tebas sekarang!');
      }
    }
    b.bola = b.bola.filter(q => q.t > 0);
    for (const q of b.petir) {
      const lama = q.t; q.t -= dt;
      if (lama > 0 && q.t <= 0) { api.bunyi('hentak'); if (Math.hypot(p.x - q.x, (p.y - 3 - q.y) * 1.3) < 18) api.lukai(q.x, q.y); }
    }
    b.petir = b.petir.filter(q => q.t > -0.25);
    if (!aktif(b)) return;

    if (b.state === 'lumpuh') { if (b.t <= 0) { b.state = 'melayang'; b.t = 0.6; pindah(b, api); api.pesan('Ki Durgasana memulihkan ilmunya!'); } return; }
    if (b.state === 'raung') { if (b.t <= 0) { pindah(b, api); b.state = 'rapal'; b.t = 1; b.giliran = 1; } return; }

    if (b.state === 'melayang') {
      if (b.t <= 0) {
        // Bergantian: bola ilmu, lalu serangan pengganggu
        const bola = b.giliran++ % 2 === 0;
        if (bola) { b.state = 'rapal'; b.t = 0.75; } else { b.state = 'ganggu'; b.t = 0.6; }
      }
    } else if (b.state === 'rapal') {
      if (b.t <= 0) { b.sisa = b.babak === 2 ? 2 : 0; lempar(b, b, true, api); for (const q of b.tiru) lempar(b, q, false, api); api.bunyi('api'); b.state = 'tunggu'; b.t = 5; }
    } else if (b.state === 'tunggu') {
      if (!b.bola.some(q => q.asli) || b.t <= 0) { pindah(b, api); b.state = 'melayang'; b.t = 0.9; }
    } else if (b.state === 'ganggu') {
      if (b.t <= 0) {
        if (b.babak === 0) { const a = Math.atan2(p.y - 7 - (b.y - 26), p.x - b.x); for (const s of [-0.35, 0, 0.35]) api.tembak(b.x, b.y - 26, a + s, 105); }
        else for (let i = 0; i < 2 + b.babak; i++) { const a = Math.random() * 6.28, r = i ? 30 + Math.random() * 40 : 0; b.petir.push({ x: Math.max(200, Math.min(504, p.x + Math.cos(a) * r)), y: Math.max(76, Math.min(314, p.y - 3 + Math.sin(a) * r * 0.8)), t: 0.85 + i * 0.12, lama: 0.85 + i * 0.12 }); }
        b.state = 'melayang'; b.t = 1.5;
      }
    }
    for (const q of [b, ...b.tiru]) if (Math.abs(p.x - q.x) < 15 && Math.abs(p.y - q.y) < 11) api.lukai(q.x, q.y);
  }

  function tebas(b, kuat, api) {
    if (b.state !== 'lumpuh') { api.bunyi('tang'); if (api.pop) api.pop(b.x, b.y - 36, 'TEBAS BOLA!', '#d8a6ff'); return; }
    b.hp -= kuat; b.kedip = 0.14; api.bunyi('kena'); api.puff(b.x, b.y - 24, '#b58ad8', 6);
    if (api.pop) api.pop(b.x, b.y - 34, `-${kuat}`, kuat >= 4 ? '#ffd766' : '#fffaf0');
    const batas = HP_BABAK * (2 - b.babak);
    if (b.hp > batas) return;
    b.hp = batas; b.babak++; b.bola = []; b.petir = []; b.tiru = []; api.kosongkan();
    if (b.babak === 3) { b.state = 'kalah'; api.guncang(0.8); api.bunyi('mati'); api.menang(); return; }
    b.state = 'raung'; b.t = 1.6; api.guncang(0.5); api.bunyi('raung'); api.pesan(PETUNJUK[b.babak], 5);
  }

  function draw(g, b, time, api) {
    const S = Sprites.durga, lemas = b.state === 'lumpuh' || b.state === 'kalah';
    const sosok = (q, asli) => {
      const x = Math.round(q.x), y = Math.round(q.y), z = lemas ? 0 : 5 + Math.round(Math.sin(time * 3 + (asli ? 0 : 1)) * 2);
      if (asli) api.shadow(x, y, 17);
      const getar = ['rapal', 'ganggu', 'raung'].includes(b.state) ? Math.round(Math.sin(time * 60) * 1.5) : 0;
      const img = lemas ? S.lemas : S.jalan[Math.floor(b.jalan * 4) % 2], turun = lemas ? 8 : 0, h = img.height - turun;
      const src = asli && b.kedip > 0 ? Sprites.warnai(img, '#ffffff') : b.state === 'kalah' ? Sprites.abu(img) : img;
      g.drawImage(src, 0, 0, src.width, h, x - (src.width >> 1) + getar, y + 2 - h - z, src.width, h);
      if (b.state === 'rapal') { const r = 3 + Math.round((0.75 - Math.min(0.75, Math.max(0, b.t))) * 8); g.fillStyle = '#b06cf0'; g.fillRect(x - r, y - 34 - r - z, r * 2, r * 2); g.fillStyle = '#f0dcff'; g.fillRect(x - r + 2, y - 32 - r - z, r * 2 - 4, r * 2 - 4); }
    };
    for (const q of b.tiru) sosok(q, false);
    sosok(b, true);
    // batu pamor yang masih dikuasainya
    for (let i = b.babak; i < 3 && b.state !== 'diam'; i++) { const a = time * 2 + i * 2.1, x = Math.round(b.x + Math.cos(a) * 30), y = Math.round(b.y - 34 + Math.sin(a) * 9); g.fillStyle = '#2b1a17'; g.fillRect(x - 4, y - 4, 8, 8); g.fillStyle = WARNA[i]; g.fillRect(x - 3, y - 3, 6, 6); g.fillStyle = '#ffffff'; g.fillRect(x - 2, y - 2, 2, 2); }
    if (b.state === 'lumpuh') for (let i = 0; i < 3; i++) { const a = time * 4 + i * 2.1; g.fillStyle = '#ffe08a'; g.fillRect(Math.round(b.x + Math.cos(a) * 16) - 1, Math.round(b.y - 62 + Math.sin(a) * 4) - 1, 3, 3); }
  }
  function drawLantai(g, b, time) {
    for (const q of b.petir) if (q.t > 0) { const r = Math.round(17 * (1 - q.t / q.lama * 0.6)); for (let j = -r; j <= r; j += 1) { const w = Math.round(Math.sqrt(r * r - j * j)); if (j % 2 === 0 || Math.floor(time * 12) % 2) { g.fillStyle = 'rgba(176,108,240,.5)'; g.fillRect(Math.round(q.x) - w, Math.round(q.y + j * 0.75), w * 2, 1); } } }
  }
  function drawJatuh(g, b, time) {
    for (const q of b.petir) if (q.t <= 0) { let x = q.x; for (let y = q.y - 150; y < q.y; y += 10) { const nx = q.x + (Math.random() - 0.5) * 14; g.fillStyle = '#b06cf0'; g.fillRect(Math.round(Math.min(x, nx)) - 2, Math.round(y), Math.abs(nx - x) + 5, 10); g.fillStyle = '#fbf0ff'; g.fillRect(Math.round((x + nx) / 2), Math.round(y), 2, 10); x = nx; } }
    for (const q of b.bola) {
      const x = Math.round(q.x), y = Math.round(q.y), r = 6 + Math.floor(time * 14) % 2, c = q.balik ? WARNA[b.babak] : '#b06cf0';
      for (let i = 3; i > 0; i--) { g.fillStyle = c; g.globalAlpha = 0.5 - i * 0.12; g.fillRect(Math.round(q.x - q.vx * i * 0.04) - 4, Math.round(q.y - q.vy * i * 0.04) - 4, 8, 8); } g.globalAlpha = 1;
      g.fillStyle = '#2b1a37'; g.fillRect(x - r, y - r + 2, r * 2, r * 2 - 4); g.fillRect(x - r + 2, y - r, r * 2 - 4, r * 2); g.fillStyle = c; g.fillRect(x - r + 2, y - r + 2, r * 2 - 4, r * 2 - 4); g.fillStyle = '#fbf0ff'; g.fillRect(x - 2, y - 2, 4, 4);
    }
  }
  return { baru, mulai, aktif, update, tebas, draw, drawLantai, drawJatuh };
})();
Istana.bos.modul = Durgasana;
