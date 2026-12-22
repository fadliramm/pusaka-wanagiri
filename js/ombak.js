// Bos Bab 7 — Panglima Ombak: bertahan di jalur cahaya nyale saat 3 ombak besar menyapu arena, lalu tebas saat ia kelelahan.
const Ombak = (() => {
  const HP_BABAK = 22, AREA = { x0: 200, x1: 504, y0: 96, y1: 296 };
  const PETUNJUK = [
    'Ombak besar menyapu arena! Berdirilah di jalur bercahaya nyale yang aman. Setelah 3 ombak ia kelelahan!',
    'Babak 2! Jalur aman nyale berpindah dan ombak datang lebih cepat — ikuti cahaya hijau-emas!',
    'Babak terakhir! Ombak menyapu lebih deras — bertahanlah di jalur nyale untuk menenangkannya!',
  ];

  const baru = () => ({
    x: 352, y: 124, z: 0, hp: HP_BABAK * 3, penuh: HP_BABAK * 3, babak: 0,
    state: 'diam', t: 0, kedip: 0, jalan: 0, gelombang: 0,
    amanX: 352, amanW: 64, sapuY: -40, sapuAktif: false,
  });
  const aktif = b => !!b && !['diam', 'kalah'].includes(b.state);

  function pilihJalurAman(b) {
    const pil = [256, 352, 448];
    const baruX = pil[(b.gelombang + b.babak) % pil.length];
    b.amanX = baruX;
    b.amanW = b.babak === 0 ? 72 : b.babak === 1 ? 58 : 50;
  }

  function mulai(b, api) {
    b.state = 'siap'; b.t = 1.6; b.gelombang = 0; b.sapuAktif = false;
    pilihJalurAman(b);
    api.pesan(PETUNJUK[0], 6);
  }

  function update(b, dt, api) {
    const p = api.player;
    b.kedip -= dt;
    if (!aktif(b)) return;
    b.t -= dt;
    b.jalan += dt;

    if (b.state === 'lumpuh') {
      if (b.t <= 0) {
        b.gelombang = 0; pilihJalurAman(b);
        b.state = 'siap'; b.t = 1.5;
        api.pesan('Panglima Ombak bangkit kembali! Cari jalur nyale yang baru!', 2.6);
      }
      return;
    }
    if (b.state === 'raung') {
      if (b.t <= 0) { b.gelombang = 0; pilihJalurAman(b); b.state = 'siap'; b.t = 1.4; }
      return;
    }

    if (b.state === 'siap') {
      b.x += (b.amanX - b.x) * Math.min(1, dt * 2.5);
      if (b.t <= 0) {
        b.state = 'sapu'; b.sapuY = AREA.y0; b.sapuAktif = true;
        api.bunyi('raung'); api.guncang(0.22);
      }
    } else if (b.state === 'sapu') {
      const spd = 150 + b.babak * 34;
      b.sapuY += spd * dt;
      // Cek apakah Jaka terkena gelombang besar (aman jika berada di jalur cahaya nyale!)
      const diJalurAman = Math.abs(p.x - b.amanX) <= b.amanW / 2;
      if (Math.abs(p.y - b.sapuY) < 16 && !diJalurAman) api.lukai(p.x, b.sapuY - 12);
      if (b.sapuY > AREA.y1 + 18) {
        b.sapuAktif = false;
        b.gelombang++;
        if (b.gelombang >= 3) {
          b.state = 'lumpuh'; b.t = 4.4;
          b.x = 352; b.y = 192;
          api.bunyi('hentak'); api.guncang(0.3);
          api.pesan('Tiga ombak berlalu! Panglima Ombak kelelahan — tebas sekarang!', 3.2);
        } else {
          pilihJalurAman(b);
          b.state = 'siap'; b.t = Math.max(0.85, 1.35 - b.babak * 0.2);
          api.pesan(`Ombak ${b.gelombang}/3 lewat! Pindah ke jalur cahaya nyale!`, 1.8);
        }
      }
    }

    if (Math.abs(p.x - b.x) < 18 && Math.abs(p.y - b.y) < 14 && b.state !== 'lumpuh') api.lukai(b.x, b.y);
  }

  function tebas(b, kuat, api) {
    if (b.state !== 'lumpuh') {
      api.bunyi('tang');
      if (api.pop) api.pop(b.x, b.y - 38, 'TAHAN 3 OMBAK', '#8ff7d4');
      return;
    }
    b.hp -= kuat; b.kedip = 0.14; api.bunyi('kena'); api.puff(b.x, b.y - 24, '#8ff7d4', 7);
    if (api.pop) api.pop(b.x, b.y - 36, `-${kuat}`, kuat >= 4 ? '#ffd766' : '#fffaf0');
    const batas = HP_BABAK * (2 - b.babak);
    if (b.hp > batas) return;
    b.hp = batas; b.babak++; b.sapuAktif = false; b.y = 124; api.kosongkan();
    if (b.babak === 3) {
      b.state = 'kalah'; api.guncang(0.5); api.bunyi('mati'); api.menang(); return;
    }
    b.state = 'raung'; b.t = 1.5; api.guncang(0.4); api.bunyi('raung'); api.pesan(PETUNJUK[b.babak], 5);
  }

  function draw(g, b, time, api) {
    const x = Math.round(b.x), y = Math.round(b.y), S = Sprites.ombak;
    api.shadow(x, y, 22);
    const lemas = b.state === 'lumpuh' || b.state === 'kalah';
    const img = lemas ? S.lemas : (b.state === 'raung' || b.state === 'sapu') ? S.raung : S.jalan[Math.floor(b.jalan * 5) % 2];
    const src = b.kedip > 0 ? Sprites.warnai(img, '#ffffff') : img;
    const getar = ['raung', 'siap'].includes(b.state) ? Math.round(Math.sin(time * 55) * 1.5) : 0;
    g.drawImage(src, x - (src.width >> 1) + getar, y + 4 - src.height);
    if (b.state === 'lumpuh') {
      for (let i = 0; i < 3; i++) {
        const a = time * 4.5 + i * 2.1;
        g.fillStyle = '#ffe08a'; g.fillRect(Math.round(x + Math.cos(a) * 18) - 1, Math.round(y - 58 + Math.sin(a) * 4) - 1, 3, 3);
      }
    }
  }

  function drawLantai(g, b, time) {
    if (!aktif(b) || b.state === 'lumpuh') return;
    // Jalur aman bercahaya nyale (vertikal di arena)
    const x0 = Math.round(b.amanX - b.amanW / 2);
    g.fillStyle = 'rgba(130, 245, 210, 0.28)';
    g.fillRect(x0, AREA.y0, b.amanW, AREA.y1 - AREA.y0);
    g.strokeStyle = '#ffe98a'; g.lineWidth = 2;
    g.strokeRect(x0, AREA.y0, b.amanW, AREA.y1 - AREA.y0);
    for (let y = AREA.y0 + 16; y < AREA.y1 - 8; y += 26) {
      g.fillStyle = '#ffe98a';
      g.fillRect(Math.round(b.amanX + Math.sin(time * 4 + y) * 10), y, 3, 3);
    }
    // Gelombang besar yang menyapu arena (terbelah di jalur aman!)
    if (b.sapuAktif) {
      const sy = Math.round(b.sapuY);
      const gambarBar = (ax, aw) => {
        if (aw <= 0) return;
        g.fillStyle = 'rgba(30, 118, 148, 0.88)'; g.fillRect(ax, sy - 10, aw, 20);
        g.fillStyle = '#8ff5ff'; g.fillRect(ax, sy - 10, aw, 4);
        g.fillStyle = '#ffffff'; g.fillRect(ax, sy - 6, aw, 2);
      };
      gambarBar(AREA.x0, x0 - AREA.x0);
      gambarBar(x0 + b.amanW, AREA.x1 - (x0 + b.amanW));
    }
  }

  return { baru, mulai, aktif, update, tebas, draw, drawLantai, bar: Bos.bar };
})();
Seger.bos.modul = Ombak;
