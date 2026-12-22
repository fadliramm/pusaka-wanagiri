// Di dalam kawah: teka-teki cermin cahaya, lorong semburan api, dan kediaman Penjaga Kawah.
const Kawah = (() => {
  const T = Peta.T, W = 44, H = 60, PX = W * T, PY = H * T, CX = 352;
  const lantai = Peta.grid(W, H), solid = Peta.grid(W, H), fill = Peta.fill;
  fill(lantai, 12, 4, 31, 19); fill(lantai, 21, 20, 22, 23);
  fill(lantai, 10, 24, 33, 37); fill(lantai, 21, 38, 22, 41);
  fill(lantai, 11, 42, 32, 53); fill(lantai, 21, 54, 22, 57);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) solid[y][x] = lantai[y][x] ? 0 : 1;

  const objects = [], walls = [], lampu = [], put = Peta.placer(objects, walls);
  for (const [x, y] of [[190, 694], [514, 694], [190, 856], [514, 856], [174, 600], [530, 600], [174, 404], [530, 404], [300, 90], [404, 90]]) { put('obor', x, y, [6, 4]); lampu.push({ x, y: y - 20, r: 54 }); }
  put('gentong', 486, 858, [10, 6]); put('gentong', 312, 404, [10, 6]);

  const pintuCermin = Peta.penghalang(objects, walls, put('suryaPintu', CX, 42 * T, [32, 14]));
  const pintuBos = Peta.penghalang(objects, walls, put('pintuLava', CX, 22 * T, [32, 14]));

  // ---------- TEKA-TEKI CERMIN ----------
  // miring 0 = "/", 1 = "\". Cahaya masuk dari celah di dinding kiri dan harus sampai ke pintu surya.
  const cermin = [[240, 812, 1, 0], [240, 720, 1, 0], [464, 720, 1, 1], [464, 772, 1, 0], [CX, 772, 0, 1]]
    .map(([x, y, awal, benar]) => ({ x, y, awal, benar, miring: awal, o: put('cermin', x, y + 18, [12, 6]) }));
  const segarkanCermin = () => { for (const c of cermin) c.o.img = Sprites.cermin[c.miring]; };
  let sinar = [], sampai = false;
  function telusuri() {
    let x = 176, y = 812, dx = 1, dy = 0; sinar = [[x, y]]; sampai = false;
    for (let i = 0; i < 12; i++) {
      let kena = null, jarak = 1e9;
      for (const c of cermin) {
        const d = (c.x - x) * dx + (c.y - y) * dy, sejajar = dx ? c.y === y : c.x === x;
        if (sejajar && d > 0 && d < jarak) { kena = c; jarak = d; }
      }
      if (!kena) break;
      x = kena.x; y = kena.y; sinar.push([x, y]);
      [dx, dy] = kena.miring ? [dy, dx] : [-dy, -dx];
    }
    sampai = dy === -1 && x === CX;
    sinar.push(dx ? [dx > 0 ? 528 : 176, y] : [x, dy > 0 ? 864 : 660]);
  }
  function putarCermin(c, api) {
    if (api.S.cermin) return api.pesan('Cahayanya sudah tepat. Biarkan saja.', 2);
    c.miring ^= 1; segarkanCermin(); telusuri(); api.bunyi('tang');
    if (!sampai) return;
    api.S.cermin = true; pintuCermin.atur(false); api.bunyi('penting'); api.guncang(0.4); api.pesan('Cahaya menyentuh lambang surya. Pintunya terbuka!'); api.simpan();
  }

  // ---------- SEMBURAN API ----------
  const LUBANG = [];
  for (let b = 0; b < 3; b++) for (let i = 0; i < 11; i++) LUBANG.push({ x: 192 + i * 32, y: 452 + b * 48, k: (i + b) % 3 });
  const GILIR = 1.5, PIJAR = 0.8, HABIS = 1.35;
  let jam = 0, padam = false;                             // padam: gunung sudah tenang
  const keadaan = l => { const n = Math.floor(jam / GILIR) % 3, t = jam % GILIR; return l.k !== n ? 0 : t < PIJAR ? 1 : t < HABIS ? 2 : 0; };

  const tuas = [['tuasKiri', 200, 416], ['tuasKanan', 504, 416]].map(([kunci, x, y]) => ({ kunci, x, y, o: put('tuas', x, y, [16, 8]) }));
  const segarkanTuas = s => { for (const t of tuas) t.o.img = s[t.kunci] ? Sprites.tuasNyala : Sprites.tuasMati; };
  function tarik(t, s, api) {
    s[t.kunci] = true; segarkanTuas(s); api.bunyi('geser'); api.guncang(0.2);
    if (!tuas.every(t => s[t.kunci])) { api.pesan('Satu rantai terlepas. Pasti ada tuas lain.'); api.simpan(); return; }
    pintuBos.atur(false); api.bunyi('penting'); api.pesan('Kedua rantai terlepas. Pintu ke dasar kawah terbuka!'); api.simpan();
  }

  // ---------- EMPAT TUNGKU ----------
  const tungku = [[224, 148], [480, 148], [224, 280], [480, 280]].map(([x, y]) => {
    const l = { x, y: y - 16, r: 0 }; lampu.push(l);
    const o = put('oborCandi', x, y, [8, 5]); o.nyala = false;
    return { x, y, o, l, t: 0 };
  });
  function aturTungku(k, lama) { k.t = lama; k.o.nyala = lama > 0; k.l.r = lama > 0 ? 58 : 0; }
  let fajar = 0;

  const airSejuk = (x, y) => ({ name: 'Gentong Air Sejuk', x, y, range: 24, bicara: s => s.nyawa < s.maks
    ? { lines: ['Aneh, airnya tetap dingin di tempat sepanas ini. Tenaga Jaka pulih sepenuhnya!'], after() { s.nyawa = s.maks; } } : { lines: ['Masih penuh air sejuk. Kembalilah ke sini kalau terluka.'] } });
  const spots = [
    airSejuk(486, 860), airSejuk(312, 406),
    { name: 'Celah Cahaya', x: 184, y: 822, range: 24, bicara: () => ({ lines: ['Seberkas cahaya masuk dari celah dinding. Di pintu utara ada lambang matahari.', 'Cermin-cermin perunggu ini bisa diputar. Mungkin cahayanya harus diarahkan ke sana.'] }) },
    ...cermin.map(c => ({ name: 'Cermin Perunggu', x: c.x, y: c.y + 20, range: 25, aksi(s, api) { putarCermin(c, api); return true; } })),
    ...tuas.map(t => ({ name: 'Tuas', x: t.x, y: t.y + 2, range: 24, lewati: s => s[t.kunci], aksi(s, api) { tarik(t, s, api); return true; } })),
    ...tungku.map(k => ({ name: 'Tungku Tua', x: k.x, y: k.y + 2, range: 26, lewati: () => k.t > 0, aksi(s, api) {
      const b = api.bos();
      if (!Penjaga.aktif(b)) return false;
      if (['lumpuh', 'raung'].includes(b.state)) { api.pesan('Apinya belum mau menyala. Tunggu sebentar.', 1.5); return true; }
      aturTungku(k, Penjaga.lamaApi(b)); api.bunyi('api');
      const n = tungku.filter(k => k.t > 0).length;
      if (n < 4) { api.pesan(`Tungku menyala: ${n} dari 4.`, 1.8); return true; }
      for (const k of tungku) aturTungku(k, 0);
      fajar = Penjaga.FAJAR; Penjaga.silau(b, api); return true;
    }, bicara: s => ({ lines: [s.quest >= 20 ? 'Tungku tua ini sudah boleh beristirahat.' : 'Tungku batu yang sangat tua. Dulu dipakai menerangi pembuatan perahu.'] }) })),
  ];
  const harta = Peta.harta(put, spots, [
    { jenis: 'peti', id: 'kawahA', x: 206, y: 590, koin: 35 }, { jenis: 'peti', id: 'kawahB', x: 500, y: 590, barang: 'jamu', n: 1 },
  ]);

  function drawGround() {
    const c = Sprites.canvas(PX, PY), g = c.getContext('2d'), r = Sprites.rng(66);
    const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    const di = (x, y) => y >= 0 && y < H && x >= 0 && x < W && lantai[y][x];
    R(0, 0, PX, PY, '#c4481c');
    for (let i = 0; i < 2600; i++) { const x = r() * PX, y = r() * PY, w = 4 + r() * 18; R(x | 0, y | 0, w | 0, 2, r() < 0.5 ? '#e2701f' : r() < 0.6 ? '#96301a' : '#ffb03b'); }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const X = x * T, Y = y * T;
      if (di(x, y)) {
        const k = r();
        R(X, Y, 16, 16, k < 0.35 ? '#5a4b4e' : k < 0.75 ? '#615255' : '#69595a');
        for (let i = 0; i < 4; i++) R(X + (r() * 14 | 0), Y + (r() * 14 | 0), 2 + (r() * 3 | 0), 1, r() < 0.5 ? '#493c40' : '#7a6967');
        if (k > 0.9) { let a = X + 3, b = Y + 3; for (let i = 0; i < 6; i++) { R(a, b, 2, 1, '#3a2e32'); a += 1 + (r() * 2 | 0); b += r() * 2 | 0; } }
      } else if (di(x, y + 1) || di(x, y + 2)) {
        R(X, Y, 16, 16, '#4b3e42'); for (let j = 0; j < 16; j += 5) { R(X, Y + j, 16, 1, '#32292d'); R(X + (r() * 10 | 0), Y + j + 2, 5, 1, '#6d5c5c'); }
        if (di(x, y + 1)) R(X, Y + 13, 16, 3, '#241c20'); else R(X, Y, 16, 3, '#8a7672');
        if (r() < 0.14) R(X + 6, Y + 2, 1, 11, '#e2701f');
      } else if ([-1, 0, 1].some(i => [-1, 0, 1, 2].some(j => di(x + i, y + j)))) { R(X, Y, 16, 16, '#32282c'); if (r() < 0.3) R(X + 3, Y + 5, 8, 2, '#463a3e'); }
    }
    for (let y = 1; y < H; y++) for (let x = 0; x < W; x++) if (di(x, y) && !di(x, y - 1)) { g.fillStyle = 'rgba(18,8,10,.4)'; g.fillRect(x * T, y * T, 16, 5); }
    // lambang matahari terbit di lantai penjaga
    for (let a = 0; a < 6.28; a += 0.02) R(Math.round(CX + Math.cos(a) * 44), Math.round(206 + Math.sin(a) * 33), 2, 2, '#a5743a');
    for (let a = 0; a < 6.28; a += 0.3927) for (let i = 52; i < 72; i += 2) R(Math.round(CX + Math.cos(a) * i), Math.round(206 + Math.sin(a) * i * 0.75), 2, 2, '#a5743a');
    // celah cahaya
    R(160, 802, 16, 20, '#241c20'); R(166, 806, 10, 12, '#ffe9a8'); R(170, 808, 6, 8, '#fffbe6');
    return c;
  }

  return {
    id: 'kawah', nama: 'Dasar Kawah', T, W, H, PX, PY, solid, walls, objects, spots, harta, lampu, malam: true, dungeon: true, drawGround,
    gelap: 'rgba(34,10,14,.55)', terang: 84, desaAsal: 'argasari', tungku, cermin, keadaan, LUBANG,
    teksKalah: 'Ia siuman di mulut kawah. Pintu yang sudah terbuka tetap terbuka.',
    npcs: [], chickens: [], sparkles: [], tenang: s => s.quest >= 20,
    enemies: [{ type: 'banaspati', x: 260, y: 590 }, { type: 'banaspati', x: 440, y: 590 }, { type: 'banaspati', x: CX, y: 420 }],
    start: { x: CX, y: 906, dir: 'up' }, keluar: p => p.y > 58 * T - 6 ? 'lereng' : null,
    saatMasuk(s) {
      for (const c of cermin) c.miring = s.cermin ? c.benar : c.awal;
      segarkanCermin(); telusuri(); segarkanTuas(s); padam = s.quest >= 20; jam = 0; fajar = 0;
      for (const k of tungku) aturTungku(k, 0);
      pintuCermin.atur(!s.cermin); pintuBos.atur(!(s.tuasKiri && s.tuasKanan));
    },
    update(dt, api) {
      fajar = Math.max(0, fajar - dt);
      if (!api.main()) return;
      const p = api.player, b = api.bos();
      for (const k of tungku) if (k.t > 0) { k.t -= dt; if (k.t <= 0) { aturTungku(k, 0); api.puff(k.x, k.y - 20, '#7d6a69', 6); } }
      if (b && !Penjaga.aktif(b)) for (const k of tungku) if (k.t > 0) aturTungku(k, 0);
      padam = api.S.quest >= 20; if (padam) return;
      jam += dt;
      if (p.y > 430 && p.y < 566) for (const l of LUBANG) if (keadaan(l) === 2 && Math.abs(p.x - l.x) < 12 && Math.abs(p.y - 3 - l.y) < 11) api.lukai(l.x, l.y);
    },
    gambarBawah(g, time) {
      if (padam) return;
      for (const l of LUBANG) {
        const k = keadaan(l), n = k === 1 ? 1 + Math.floor(time * 10) % 2 : 0;
        g.fillStyle = '#2c2024'; g.fillRect(l.x - 9, l.y - 5, 18, 10); g.fillRect(l.x - 7, l.y - 7, 14, 14);
        g.fillStyle = k ? (n > 1 ? '#ffb03b' : '#e2581f') : '#6d2a1a'; g.fillRect(l.x - 5, l.y - 3, 10, 6); g.fillRect(l.x - 3, l.y - 5, 6, 10);
      }
    },
    gambarAtas(g, time) {
      // semburan api
      if (!padam) for (const l of LUBANG) if (keadaan(l) === 2) for (let i = 0; i < 9; i++) {
        const w = 13 - i + Math.round(Math.sin(time * 40 + i * 2) * 2); g.fillStyle = i < 3 ? '#ffeaa0' : i < 6 ? '#ffb03b' : '#e2581f'; g.fillRect(l.x - (w >> 1), l.y - 2 - i * 4, w, 5);
      }
      // berkas cahaya
      const garis = (tebal, warna) => { g.fillStyle = warna; for (let i = 1; i < sinar.length; i++) { const [ax, ay] = sinar[i - 1], [bx, by] = sinar[i], h = tebal >> 1; g.fillRect(Math.min(ax, bx) - h, Math.min(ay, by) - h, Math.abs(ax - bx) + tebal, Math.abs(ay - by) + tebal); } };
      garis(9, 'rgba(255,226,140,.16)'); garis(5, 'rgba(255,232,160,.35)'); garis(1, '#fffbe0');
      // fajar palsu
      if (fajar > 0) {
        const a = Math.min(1, fajar, (Penjaga.FAJAR - fajar) * 3) * 0.3; g.save(); g.globalCompositeOperation = 'lighter';
        g.fillStyle = `rgba(255,214,120,${a})`; g.fillRect(150, 0, 404, 340);
        for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(255,244,190,${a * 0.6})`; g.fillRect(180 + i * 40 + Math.round(Math.sin(time * 0.8 + i) * 8), 0, 12, 330); }
        g.restore();
      }
    },
    bos: {
      modul: null, pintu: pintuBos, nama: 'Penjaga Kawah', selesai: s => s.quest >= 20,
      potret: Sprites.penjaga.jalan[0], potretKalah: Sprites.penjaga.lemas,
      intro: ['Siapa di sana? Pergilah! Fajar belum datang, dan perahuku belum selesai!', 'Kain itu... KAIN ITU! Kau disuruh perempuan itu untuk menipuku lagi!', 'Kali ini tak akan kubiarkan satu cahaya pun menyala di sini!'],
      menang: ['Fajar... datang lagi. Tapi aku tak bisa marah lagi. Aku lelah sekali.', 'Jaka: "Dayang Sumbi menitipkan kebenaran. Ia takut mengatakannya malam itu. Ia ibumu."', '...Ibu? Jadi kain putih itu... bukan ejekan. Ia sedang melindungi kami berdua.',
        'Semalam yang begitu panjang. Katakan kepadanya, malamku sudah selesai. Aku tidak marah lagi.', 'Ambillah batu ini. Dukun itu menanamnya supaya amarahku tak pernah padam.', 'Tapi cepatlah. Kudengar ia tertawa: selagi kau di sini, tak ada yang menjaga candi di hutanmu.', 'Jaka menerima Batu Pamor Gunung!'],
      saatMenang(s) { s.quest = 20; s.batu3 = true; },
    },
  };
})();
