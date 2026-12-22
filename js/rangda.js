// Bos Bab 6 — Calon Arang (Rangda): berdiri di dalam Perisai Cahaya Barong lalu tebas tepat waktu untuk memantulkan kutukan.
const Rangda = (() => {
  const HP_BABAK = 22, AREA = { x0: 224, x1: 480, y0: 108, y1: 286 };
  const POS_BARONG = [[268, 226], [436, 226], [352, 248], [282, 166], [422, 166]];
  const PETUNJUK = [
    'Berdirilah di dalam lingkaran Perisai Cahaya Barong lalu tebas tepat saat bola kutukan mendekat!',
    'Rangda memanggil kabut ungu dan bola api! Pindah mengikuti Perisai Barong yang bergeser!',
    'Babak terakhir! Perisai Barong berpindah lebih cepat — pantulkan kutukan emas untuk menenangkannya!',
  ];

  const baru = () => ({
    x: 352, y: 148, z: 0, hp: HP_BABAK * 3, penuh: HP_BABAK * 3, babak: 0,
    state: 'diam', t: 0, kedip: 0, jalan: 0, giliran: 0,
    barongX: 268, barongY: 226, barongIdx: 0, kutukan: null,
  });
  const aktif = b => !!b && !['diam', 'kalah'].includes(b.state);

  function geserBarong(b) {
    b.barongIdx = (b.barongIdx + 1) % POS_BARONG.length;
    [b.barongX, b.barongY] = POS_BARONG[b.barongIdx];
  }

  function mulai(b, api) {
    b.state = 'jalan'; b.t = 1.6; b.kutukan = null;
    b.barongIdx = 0; [b.barongX, b.barongY] = POS_BARONG[0];
    api.pesan(PETUNJUK[0], 6);
  }

  function update(b, dt, api) {
    const p = api.player;
    b.kedip -= dt;
    if (!aktif(b)) return;
    b.t -= dt;

    // Update bola kutukan utama yang hanya bisa dipantulkan dari dalam Perisai Cahaya Barong
    if (b.kutukan) {
      const k = b.kutukan;
      k.x += k.vx * dt; k.y += k.vy * dt; k.t -= dt;
      if (!k.balik) {
        const dalamPerisai = Math.hypot(p.x - b.barongX, p.y - b.barongY) <= 34;
        const dekat = Math.hypot(k.x - p.x, k.y - (p.y - 8)) < 26;
        if (dalamPerisai && dekat && (p.tebas > 0 || p.putar > 0)) {
          const a = Math.atan2(b.y - 16 - k.y, b.x - k.x);
          k.vx = Math.cos(a) * 230; k.vy = Math.sin(a) * 230; k.balik = true; k.t = 2.5;
          api.bunyi('genta'); api.guncang(0.2); api.puff(k.x, k.y, '#ffe08a', 12);
          api.pop(p.x, p.y - 26, 'PANTUL BARONG!', '#ffd766');
        } else if (Math.hypot(k.x - p.x, k.y - (p.y - 8)) < 13) {
          k.t = 0;
          if (!dalamPerisai) api.lukai(k.x, k.y);
          else { api.bunyi('tang'); api.puff(k.x, k.y, '#ffe08a', 6); api.pesan('Tebas saat bola masuk perisai untuk memantulkannya!', 2.2); }
        }
      } else if (Math.hypot(k.x - b.x, k.y - (b.y - 16)) < 26) {
        b.kutukan = null;
        b.state = 'lumpuh'; b.t = 4.2;
        api.bunyi('hentak'); api.guncang(0.32); api.puff(b.x, b.y - 16, '#ffe08a', 14);
        api.pesan('Kutukan terpantul! Rangda terdiam — tebas sekarang!', 3.2);
        return;
      }
      if (k.t <= 0) b.kutukan = null;
    }

    if (b.state === 'lumpuh') {
      if (b.t <= 0) { geserBarong(b); b.state = 'jalan'; b.t = 1.4; }
      return;
    }
    if (b.state === 'raung') {
      if (b.t <= 0) { geserBarong(b); b.state = 'jalan'; b.t = 1.2; b.giliran = 0; }
      return;
    }

    if (b.state === 'jalan') {
      b.jalan += dt;
      const tx = 352 + Math.sin(b.jalan * (1.2 + b.babak * 0.3)) * 104;
      const ty = 136 + Math.cos(b.jalan * 0.9) * 22;
      b.x += (tx - b.x) * Math.min(1, dt * 3);
      b.y += (ty - b.y) * Math.min(1, dt * 3);
      if (b.t <= 0) {
        if (b.babak >= 1 && b.giliran % 2 === 1) {
          b.state = 'api'; b.t = 0.65;
        } else {
          if (b.babak >= 2) geserBarong(b);
          b.state = 'rapal'; b.t = 0.72;
        }
        b.giliran++;
      }
    } else if (b.state === 'rapal') {
      if (b.t <= 0) {
        const a = Math.atan2(b.barongY - 8 - (b.y - 14), b.barongX - b.x);
        const spd = 112 + b.babak * 14;
        b.kutukan = { x: b.x, y: b.y - 14, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, t: 3.4, balik: false };
        api.bunyi('api'); api.puff(b.x, b.y - 14, '#c77dff', 8);
        b.state = 'jalan'; b.t = 2.6;
      }
    } else if (b.state === 'api') {
      if (b.t <= 0) {
        const base = Math.atan2(p.y - 8 - (b.y - 14), p.x - b.x);
        for (const off of [-0.32, 0, 0.32]) api.tembak(b.x, b.y - 14, base + off, 118);
        if (b.babak >= 1) geserBarong(b);
        b.state = 'jalan'; b.t = 1.9;
      }
    }

    b.x = Math.max(AREA.x0, Math.min(AREA.x1, b.x));
    b.y = Math.max(AREA.y0, Math.min(AREA.y1, b.y));
    if (Math.abs(p.x - b.x) < 18 && Math.abs(p.y - b.y) < 14) api.lukai(b.x, b.y);
  }

  function tebas(b, kuat, api) {
    if (b.state !== 'lumpuh') {
      api.bunyi('tang');
      if (api.pop) api.pop(b.x, b.y - 38, 'PANTULKAN DULU', '#d49eff');
      return;
    }
    b.hp -= kuat; b.kedip = 0.14; api.bunyi('kena'); api.puff(b.x, b.y - 24, '#ffe08a', 7);
    if (api.pop) api.pop(b.x, b.y - 36, `-${kuat}`, kuat >= 4 ? '#ffd766' : '#fffaf0');
    const batas = HP_BABAK * (2 - b.babak);
    if (b.hp > batas) return;
    b.hp = batas; b.babak++; b.kutukan = null; api.kosongkan();
    if (b.babak === 3) {
      b.state = 'kalah'; api.guncang(0.5); api.bunyi('mati'); api.menang(); return;
    }
    b.state = 'raung'; b.t = 1.5; api.guncang(0.4); api.bunyi('raung'); api.pesan(PETUNJUK[b.babak], 5);
  }

  function draw(g, b, time, api) {
    const x = Math.round(b.x), y = Math.round(b.y), S = Sprites.rangda;
    api.shadow(x, y, 22);
    const lemas = b.state === 'lumpuh' || b.state === 'kalah';
    const img = lemas ? S.lemas : (b.state === 'raung' || b.state === 'rapal') ? S.raung : S.jalan[Math.floor(b.jalan * 5) % 2];
    const src = b.kedip > 0 ? Sprites.warnai(img, '#ffffff') : img;
    const getar = ['raung', 'rapal', 'api'].includes(b.state) ? Math.round(Math.sin(time * 55) * 1.5) : 0;
    g.drawImage(src, x - (src.width >> 1) + getar, y + 4 - src.height);
    if (b.state === 'lumpuh') {
      for (let i = 0; i < 3; i++) {
        const a = time * 4.5 + i * 2.1;
        g.fillStyle = '#ffe08a'; g.fillRect(Math.round(x + Math.cos(a) * 18) - 1, Math.round(y - 58 + Math.sin(a) * 4) - 1, 3, 3);
      }
    }
  }

  // Barong digambar tegak oleh tampilan 3D; di 2D digambar di drawLantai.
  const teman = b => aktif(b) ? { id: 'barong', x: b.barongX, y: b.barongY - 14 } : null;

  function drawLantai(g, b, time, tiga) {
    if (!aktif(b)) return;
    // Perisai Cahaya Barong di lantai (posisi berdiri kunci!)
    const bx = Math.round(b.barongX), by = Math.round(b.barongY);
    const r = 30 + Math.sin(time * 4) * 2;
    g.fillStyle = 'rgba(255, 224, 138, 0.22)';
    g.beginPath(); g.arc(bx, by, r, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#ffd766'; g.lineWidth = 2.5;
    g.beginPath(); g.arc(bx, by, r, 0, Math.PI * 2); g.stroke();
    if (!tiga) g.drawImage(Sprites.chars.barong.up[0], bx - 8, by - 36);
  }

  function drawJatuh(g, b, time) {
    if (!b.kutukan) return;
    const k = b.kutukan, x = Math.round(k.x), y = Math.round(k.y), p = 2 + Math.sin(time * 16) * 2;
    g.fillStyle = k.balik ? '#ffd766' : '#a84cff';
    g.beginPath(); g.arc(x, y, 8 + p, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fffaf0';
    g.beginPath(); g.arc(x, y, 4, 0, Math.PI * 2); g.fill();
  }

  return { baru, mulai, aktif, update, tebas, draw, teman, drawLantai, drawJatuh, bar: Bos.bar };
})();
Pura.bos.modul = Rangda;
