// Alat bersama untuk membuat peta: petak, benda, dan gambar tanah.
const Peta = (() => {
  const T = 16;

  const TEMA = {
    desa: {
      g1: '#668f3b', g2: '#739d42', g3: '#80aa49', gd: '#58803a', gl: '#97bd58',
      p1: '#c4965f', p2: '#d0a56d', pd: '#a97c4b', pe: '#8d6a3e', pl: '#e0bb85',
      b1: '#b0614a', b2: '#bb6d53', bd: '#8c4637',
      w1: '#3b8596', w2: '#4795a3', wd: '#2c6878', bank: '#7a5a38', foam: '#9fd0cf',
      daun: '#4f7836', daunL: '#97bd58', bunga: ['#f3ecd8', '#f0c24b', '#e07a5f', '#d98ab5'],
    },
    hutan: {
      g1: '#3c6340', g2: '#457048', g3: '#4f7b4d', gd: '#33563a', gl: '#6b9558',
      p1: '#8a6d50', p2: '#967959', pd: '#705741', pe: '#594636', pl: '#ab8d69',
      b1: '#7d8179', b2: '#898d84', bd: '#5c615d',
      w1: '#2c6678', w2: '#367486', wd: '#214f60', bank: '#4f3f31', foam: '#7fb3b5',
      daun: '#2e5238', daunL: '#6b9558', bunga: ['#c9503f', '#e6d9bd', '#8fa8d8'],
    },
  };

  TEMA.pantai = {
    g1: '#dcc089', g2: '#e4ca95', g3: '#ead3a2', gd: '#cbab74', gl: '#f5e5bf',
    p1: '#bd9861', p2: '#c8a46e', pd: '#a37f4d', pe: '#a98550', pl: '#dcbd8a',
    b1: '#b0614a', b2: '#bb6d53', bd: '#8c4637',
    w1: '#3a92a8', w2: '#46a3b6', wd: '#62b9c2', bank: '#c2a06a', foam: '#eef8f2',
    daun: '#7f9a4c', daunL: '#a9bd66', bunga: ['#f7efe0', '#e59a86', '#c9b18f'],
  };
  TEMA.bakau = {
    g1: '#59583f', g2: '#636146', g3: '#6c6a4c', gd: '#4b4a36', gl: '#87855d',
    p1: '#7a6a4c', p2: '#857454', pd: '#655638', pe: '#54492f', pl: '#9a8864',
    b1: '#7d8179', b2: '#898d84', bd: '#5c615d',
    w1: '#2c5350', w2: '#345f59', wd: '#234441', bank: '#3f3a29', foam: '#6f8f7c',
    daun: '#3d5a3a', daunL: '#7a9a58', bunga: ['#b9c98a', '#d9b56a'],
  };

  TEMA.gunung = {
    g1: '#6f8a52', g2: '#7a965a', g3: '#87a364', gd: '#5f7848', gl: '#a3bb7b',
    p1: '#a5836a', p2: '#b18f74', pd: '#8b6c57', pe: '#7a5f4d', pl: '#c9aa8c',
    b1: '#8a8680', b2: '#98948d', bd: '#6b6762',
    w1: '#4a5a73', w2: '#53647e', wd: '#5f6f88', bank: '#5f6b48', foam: '#a3947f',
    daun: '#55703f', daunL: '#a3bb7b', bunga: ['#fffaf0', '#c98ad0', '#f0c24b'],
  };

  // Jembatan papan dari petak (x0,y0) sampai (x1,y1).
  function papan(R, x0, y0, x1, y1) {
    const x = x0 * T, y = y0 * T, w = (x1 - x0 + 1) * T, h = (y1 - y0 + 1) * T, tegak = h > w;
    R(x - 1, y - 1, w + 2, h + 3, '#3b2a1f');
    if (tegak) for (let j = 0; j < h; j += 5) { R(x, y + j, w, 4, '#8f6b48'); R(x, y + j, w, 1, '#b08a60'); }
    else for (let i = 0; i < w; i += 5) { R(x + i, y, 4, h, '#8f6b48'); R(x + i, y, 1, h, '#b08a60'); }
  }

  // Benda yang bisa dimunculkan dan dihilangkan, misalnya pintu atau kabut.
  function penghalang(objects, walls, o) {
    let ada = true;
    return { o, atur(mau) {
      if (mau === ada) return;
      ada = mau;
      if (mau) { objects.push(o); walls.push(o.wall); } else { objects.splice(objects.indexOf(o), 1); walls.splice(walls.indexOf(o.wall), 1); }
    } };
  }

  const grid = (W, H) => Array.from({ length: H }, () => new Uint8Array(W));
  const fill = (m, x0, y0, x1, y1) => {
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) m[y][x] = 1;
  };

  // x,y = titik tengah bawah benda. hit = [lebar, tinggi] bagian yang tidak bisa dilewati.
  function placer(objects, walls) {
    return (name, x, y, hit) => {
      const img = Sprites.obj[name];
      const o = { name, img, x: Math.round(x - img.width / 2), y: Math.round(y - img.height), base: y };
      objects.push(o);
      if (hit) walls.push(o.wall = { x: x - hit[0] / 2, y: y - hit[1], w: hit[0], h: hit[1] });
      return o;
    };
  }

  function noise(seed) {
    const n = Sprites.rng(seed), v = Array.from({ length: 4096 }, n);
    const at = (x, y) => v[((y & 63) << 6) | (x & 63)];
    return (x, y) => {
      const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
      const a = at(xi, yi) * (1 - fx) + at(xi + 1, yi) * fx;
      const b = at(xi, yi + 1) * (1 - fx) + at(xi + 1, yi + 1) * fx;
      return a * (1 - fy) + b * fy;
    };
  }
  const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];

  // m: { W, H, path, water, brick, sawah, bridge }. detail(R) menggambar hiasan khusus peta.
  function ground(m, tema, detail) {
    const { W, H } = m, PX = W * T, PY = H * T, warna = TEMA[tema];
    const c = Sprites.canvas(PX, PY), g = c.getContext('2d');
    const img = g.createImageData(PX, PY), d = img.data;
    const big = noise(1), edge = noise(2), rand = Sprites.rng(5), C = {};
    for (const k in warna) if (typeof warna[k] === 'string') C[k] = hex(warna[k]);

    // Tepi tanah dibuat membulat dan sedikit bergelombang.
    const cell = (a, x, y) => a[Math.max(0, Math.min(H - 1, y))][Math.max(0, Math.min(W - 1, x))];
    const field = (a, px, py) => {
      const x = px / T - 0.5, y = py / T - 0.5, xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
      return (cell(a, xi, yi) * (1 - fx) + cell(a, xi + 1, yi) * fx) * (1 - fy) +
        (cell(a, xi, yi + 1) * (1 - fx) + cell(a, xi + 1, yi + 1) * fx) * fy;
    };

    for (let y = 0; y < PY; y++) for (let x = 0; x < PX; x++) {
      const wob = (edge(x / 5, y / 5) - 0.5) * 0.35, q = rand();
      const n = big(x / 26, y / 26) * 0.75 + big(x / 7 + 20, y / 7) * 0.25;
      let col = n < 0.4 ? C.g1 : n < 0.62 ? C.g2 : C.g3;
      if (q < 0.02) col = C.gd; else if (q > 0.985) col = C.gl;

      const p = field(m.path, x, y) + wob;
      if (p > 0.42) {
        col = p < 0.5 ? C.pe : n < 0.5 ? C.p1 : C.p2;
        if (p >= 0.5) { if (q < 0.025) col = C.pd; else if (q > 0.985) col = C.pl; }
      }
      const w = field(m.water, x, y) + wob * 0.7;
      if (w > 0.36) {
        if (w < 0.5) col = C.bank;
        else if (w < 0.56) col = C.foam;
        else col = w < 0.66 ? C.wd : n < 0.5 ? C.w1 : C.w2;
      }
      if (m.brick[y >> 4][x >> 4]) {
        const row = y >> 2, off = x + (row % 2) * 4;
        col = (y & 3) === 3 || (off & 7) === 7 ? C.bd : ((off >> 3) * 7 + row * 13) % 5 < 2 ? C.b2 : C.b1;
        if (!cell(m.brick, (x - 2) >> 4, y >> 4) || !cell(m.brick, (x + 2) >> 4, y >> 4) ||
          !cell(m.brick, x >> 4, (y - 2) >> 4) || !cell(m.brick, x >> 4, (y + 2) >> 4)) col = C.bd;
        if (q < 0.012) col = C.g1; // rumput kecil di sela bata
      }
      const i = (y * PX + x) * 4;
      d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2]; d[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);

    const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
    if (detail) detail(R);

    // Rumput tinggi dan bunga
    const fr = Sprites.rng(42);
    for (let i = 0; i < W * H * 0.74; i++) {
      const x = 4 + (fr() * (PX - 8) | 0), y = 4 + (fr() * (PY - 8) | 0), kind = fr();
      if (field(m.path, x, y) > 0.2 || field(m.water, x, y) > 0.15 || field(m.brick, x, y) > 0.1 || field(m.sawah, x, y) > 0.1 || m.bridge[y >> 4][x >> 4]) continue;
      if (kind < 0.8) { R(x, y, 1, 3, warna.daun); R(x + 2, y - 1, 1, 4, warna.daun); R(x + 1, y + 1, 1, 2, warna.daunL); }
      else {
        const col = warna.bunga[(kind * 1000 | 0) % warna.bunga.length];
        R(x, y + 1, 1, 3, warna.daun); R(x - 1, y, 3, 1, col); R(x, y - 1, 1, 3, col); R(x, y, 1, 1, '#b5792c');
      }
    }
    return c;
  }

  // Kilau air yang bergerak
  function kilau(m, count, r) {
    const cells = [], out = [];
    for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) if (m.water[y][x] && !m.bridge[y][x]) cells.push([x, y]);
    for (let i = 0; i < count; i++) {
      const [x, y] = cells[r() * cells.length | 0];
      out.push({ x: x * T + 2 + (r() * 9 | 0), y: y * T + 3 + (r() * 10 | 0), t: r() * 6.28 });
    }
    return out;
  }

  // Peti (sekali buka) dan pohon pisang (berbuah lagi setelah 90 detik bermain).
  const hartaSiap = (s, h) => h.jenis !== 'pisang' ? !s.peti[h.id] : !(s.waktu - s.petik[h.id] < 90);
  function harta(put, spots, daftar) {
    return daftar.map(d => {
      const peti = d.jenis === 'peti', h = { ...d, o: put({ peti: 'peti', pisang: 'pohonPisang', mutiara: 'mutiara', edelweis: 'edelweis', wayang: 'wayang', sisik: 'sisik', benang: 'benang', penawar: 'penawar', kamboja: 'kamboja', tandaDamai: 'tandaDamai', songket: 'songket' }[d.jenis], d.x, d.y, peti ? [20, 10] : [10, 6]) };
      spots.push({ name: { peti: 'Peti', pisang: 'Pohon Pisang', mutiara: 'Kerang Mutiara', edelweis: 'Bunga Edelweis', wayang: 'Wayang Kulit', sisik: 'Sisik Emas', benang: 'Benang Ulos', penawar: 'Bahan Penawar', kamboja: 'Bunga Kamboja', tandaDamai: 'Tanda Damai', songket: 'Kain Songket' }[d.jenis], x: d.x, y: d.y + 2, range: 22, lewati: s => !hartaSiap(s, h), aksi(s, api) { api.ambil(h); return true; } });
      return h;
    });
  }

  return { papan, penghalang, harta, hartaSiap, T, grid, fill, placer, ground, kilau };
})();
