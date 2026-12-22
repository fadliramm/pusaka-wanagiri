// Semua gambar game dibuat di sini lewat kode (tanpa file gambar).
const Sprites = (() => {
  const OUTLINE = '#2b1a17';

  function canvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    return c;
  }

  // Pengacak dengan benih tetap, supaya gambar selalu sama tiap dibuka.
  function rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ---------- KARAKTER ----------
  // Tampak depan/belakang simetris: cukup tulis separuh kiri, lalu dicerminkan.
  const mirror = rows => rows.map(r => r + [...r].reverse().join(''));

  const HEAD_IKET = mirror(['........', '.....ooo', '....ohhh', '...ohhHH', '...ohhhh', '...otttt']);
  const HEAD_SANGGUL = mirror(['......oo', '.....ohH', '....ohhh', '...ohhHH', '...ohhhh', '...ohhhh']);
  const HEAD_CAPING = mirror(['.......o', '.....ooy', '...ooyyY', '..oyyyYy', '.oyyYyyy', 'oooooooo']);
  const SIDE_IKET = ['................', '.....oooooo.....', '....ohhhhhho....', '...ohhHHhhhho...', '..oohhhhhhhho...', '.otttttttttto...'];
  const SIDE_SANGGUL = ['................', '.....oooooo.....', '....ohhhhhho....', '.ooohhHHhhhho...', 'ohhohhhhhhhho...', 'ohhohhhhhhhho...'];

  const FACE = mirror(['...ohsss', '...osess', '...osess', '....osss', '.....oSs']);
  const NAPE = mirror(['...ohhhh', '...ohhhh', '...osshh', '....osss', '.....oSs']);
  const SIDE_FACE = ['..oohhsssssso...', '...ohhsssesso...', '...ohhsssesso...', '....osssssso....', '.....oSSsso.....'];

  const BODY = mirror(['...occcs', '..ococcc', '..ococcC', '..osobbb', '...okkkk', '...okKkk', '...okKkk']);
  const BODY_BACK = mirror(['...occcc', '..ococcc', '..ococcC', '..osobbb', '...okkkk', '...okKkk', '...okKkk']);
  const SIDE_BODY = ['....occcccco....', '....ocCCCcco....', '....ocCCCcco....', '....obssbbbo....', '....okkkkkko....', '....okKkkkko....', '....okKkkkko....'];

  const LEGS = [
    ['....ossoosso....', '....offooffo....', '.....oo..oo.....'],
    ['....offoosso....', '.....oo.offo....', '.........oo.....'],
    ['....ossoosso....', '....offooffo....', '.....oo..oo.....'],
    ['....ossooffo....', '....offo.oo.....', '.....oo.........'],
  ];
  const STAND = ['.....osssso.....', '.....offffo.....', '......oooo......'];
  const STRIDE = ['....ossoosso....', '...offo..offo...', '....oo....oo....'];
  const SIDE_LEGS = [STAND, STRIDE, STAND, STRIDE];
  const SIDE_HAND = ['....obssbbbo....', '....obbbssbo....', '....obssbbbo....', '....ossbbbbo....'];

  function paint(rows, pal) {
    const c = canvas(16, 21), g = c.getContext('2d');
    rows.forEach((row, y) => {
      for (let x = 0; x < 16; x++) {
        const col = pal[row[x]];
        if (col) { g.fillStyle = col; g.fillRect(x, y, 1, 1); }
      }
    });
    return c;
  }

  function flip(src) {
    const c = canvas(src.width, src.height), g = c.getContext('2d');
    g.translate(src.width, 0); g.scale(-1, 1); g.drawImage(src, 0, 0);
    return c;
  }

  function character(look) {
    const pal = Object.assign({
      o: OUTLINE, e: '#23130f', s: '#c98a5b', S: '#a86c44', f: '#5a3826',
      y: '#e0b964', Y: '#b98a3f',
    }, look.colors);
    const heads = {
      iket: [HEAD_IKET, SIDE_IKET], sanggul: [HEAD_SANGGUL, SIDE_SANGGUL], caping: [HEAD_CAPING, HEAD_CAPING],
    }[look.head];
    const out = { down: [], up: [], right: [], left: [] };
    for (let i = 0; i < 4; i++) {
      out.down.push(paint([...heads[0], ...FACE, ...BODY, ...LEGS[i]], pal));
      out.up.push(paint([...heads[0], ...NAPE, ...BODY_BACK, ...LEGS[i]], pal));
      const body = SIDE_BODY.slice(); body[3] = SIDE_HAND[i];
      const side = paint([...heads[1], ...SIDE_FACE, ...body, ...SIDE_LEGS[i]], pal);
      out.right.push(side);
      out.left.push(flip(side));
    }
    return out;
  }

  const chars = {
    jaka: character({ head: 'iket', colors: { h: '#7a2f2a', H: '#a8483a', t: '#e3b34f', c: '#2f5d7c', C: '#234760', b: '#e3b34f', k: '#8a5a35', K: '#5f3b22' } }),
    empu: character({ head: 'iket', colors: { h: '#3a3036', H: '#5b4c54', t: '#cfc6b4', c: '#6b4a3a', C: '#4e3429', b: '#b5472f', k: '#3f3a4a', K: '#2c2835', s: '#b67a4e', S: '#955f3a' } }),
    mbok: character({ head: 'sanggul', colors: { h: '#b9b2ab', H: '#dcd6cf', t: '#b9b2ab', c: '#7d4a72', C: '#5f3656', b: '#e0a85a', k: '#a5603a', K: '#713c22' } }),
    prajurit: character({ head: 'iket', colors: { h: '#23211f', H: '#45403b', t: '#c8372d', c: '#b98052', C: '#a06b42', b: '#e3b34f', k: '#a02f2a', K: '#701e1d' } }),
    saudagar: character({ head: 'iket', colors: { h: '#4a2f63', H: '#6d4a8c', t: '#e3b34f', c: '#b5472f', C: '#8a3222', b: '#e3b34f', k: '#2f5d5a', K: '#1f423f' } }),
    nyai: character({ head: 'sanggul', colors: { h: '#2a1c1e', H: '#4d3438', t: '#2a1c1e', c: '#3f8a72', C: '#2b6554', b: '#f0c24b', k: '#8a4a5e', K: '#643344', s: '#d29a6a', S: '#b0764c' } }),
    kusir: character({ head: 'caping', colors: { h: '#2a1c18', c: '#8a5a35', C: '#6b4226', b: '#d9a657', k: '#3c4a3a', K: '#2b362a' } }),
    kusir2: character({ head: 'caping', colors: { h: '#2a1c18', c: '#8a5a35', C: '#6b4226', b: '#d9a657', k: '#3c4a3a', K: '#2b362a' } }),
    nara: character({ head: 'iket', colors: { h: '#22405c', H: '#33608a', t: '#f3ecd8', c: '#f3ecd8', C: '#cfc4ac', b: '#22405c', k: '#22405c', K: '#162c42', s: '#a86c44', S: '#875334' } }),
    rubayah: character({ head: 'sanggul', colors: { h: '#8f4a5a', H: '#b0657a', t: '#8f4a5a', c: '#5d4a6e', C: '#443453', b: '#d9b56a', k: '#6e3a48', K: '#512833', s: '#b98052', S: '#99663f' } }),
    sari: character({ head: 'sanggul', colors: { h: '#d98a2f', H: '#f0ad55', t: '#d98a2f', c: '#c8433a', C: '#9c2f2a', b: '#f0c24b', k: '#2f6d7a', K: '#214f59' } }),
    uda: character({ head: 'iket', colors: { h: '#1f1c22', H: '#3b363f', t: '#d9a657', c: '#3f7a5a', C: '#2d5a42', b: '#d9a657', k: '#2b2833', K: '#1d1b24' } }),
    buyung: character({ head: 'iket', colors: { h: '#2a1c18', H: '#4d352c', t: '#2a1c18', c: '#e0a83f', C: '#b98228', b: '#7a2f2a', k: '#4a6a8a', K: '#35506b' } }),
    awak: character({ head: 'iket', colors: { h: '#59636d', H: '#77828c', t: '#8f9aa3', s: '#98a2aa', S: '#77828c', c: '#6d7882', C: '#56606a', b: '#4a525b', k: '#5f6973', K: '#4a525b', f: '#4a525b', e: '#8fe3e0' } }),
    kusir3: character({ head: 'caping', colors: { h: '#2a1c18', c: '#8a5a35', C: '#6b4226', b: '#d9a657', k: '#3c4a3a', K: '#2b362a' } }),
    arga: character({ head: 'iket', colors: { h: '#2b2a3a', H: '#45445c', t: '#c9a65a', c: '#2b2a3a', C: '#1d1c29', b: '#c9a65a', k: '#6e5138', K: '#4e3827', s: '#b67a4e', S: '#955f3a' } }),
    dayang: character({ head: 'sanggul', colors: { h: '#1f161c', H: '#4a3340', t: '#1f161c', c: '#f0e6d8', C: '#cdbfae', b: '#c8433a', k: '#a8483a', K: '#7a2f2a', s: '#dba676', S: '#ba8456' } }),
    ujang: character({ head: 'iket', colors: { h: '#8a3a2a', H: '#b5543d', t: '#f0c24b', c: '#5f7a43', C: '#475d32', b: '#f0c24b', k: '#4a3a52', K: '#33283a' } }),
    inah: character({ head: 'sanggul', colors: { h: '#5a4a48', H: '#7d6a66', t: '#5a4a48', c: '#3f6d8a', C: '#2d5068', b: '#e8d5a0', k: '#8a5a35', K: '#64402a' } }),
    lilis: character({ head: 'sanggul', colors: { h: '#2a1c1e', H: '#d9657a', t: '#d9657a', c: '#e59a4a', C: '#bd7630', b: '#fff6dd', k: '#5f8a5a', K: '#456a42' } }),
    kusir4: character({ head: 'caping', colors: { h: '#2a1c18', c: '#8a5a35', C: '#6b4226', b: '#d9a657', k: '#3c4a3a', K: '#2b362a' } }),
    patih: character({ head: 'iket', colors: { h: '#8a1f2a', H: '#b53a40', t: '#f0c24b', c: '#2b2833', C: '#1b1922', b: '#f0c24b', k: '#8a1f2a', K: '#5f141d', s: '#b67a4e', S: '#955f3a' } }),
    dalang: character({ head: 'iket', colors: { h: '#4e3222', H: '#7d5233', t: '#d9a657', c: '#e9dfc6', C: '#c4b797', b: '#6d4229', k: '#4e3222', K: '#33200f' } }),
    tanjung: character({ head: 'iket', colors: { h: '#1f5a5a', H: '#2f7d7a', t: '#f0c24b', c: '#d98a2f', C: '#a8651d', b: '#1f5a5a', k: '#5a2f63', K: '#3d1f45' } }),
    laras: character({ head: 'sanggul', colors: { h: '#1f161c', H: '#4a3340', t: '#1f161c', c: '#8a4a9c', C: '#683577', b: '#f0c24b', k: '#c98a3a', K: '#9a6424', s: '#d29a6a', S: '#b0764c' } }),
    raja: character({ head: 'iket', colors: { h: '#d9a02f', H: '#ffd766', t: '#c8372d', c: '#7a1f3a', C: '#571328', b: '#ffd766', k: '#d9a02f', K: '#a5741d' } }),
    jonggrang: character({ head: 'sanggul', colors: { h: '#1f161c', H: '#f0c24b', t: '#f0c24b', c: '#c8433a', C: '#982b28', b: '#ffd766', k: '#2f6d5a', K: '#1f4d3f', s: '#dba676', S: '#ba8456' } }),
    jonggrangBatu: character({ head: 'sanggul', colors: { h: '#7a7264', H: '#c2b89f', t: '#c2b89f', c: '#958c7c', C: '#776f61', b: '#b5ab96', k: '#857c6e', K: '#686154', s: '#a59c8c', S: '#857c6e', e: '#4a443c', f: '#5f584e' } }),
    arca: character({ head: 'iket', colors: { h: '#6d6455', H: '#8f8573', t: '#d9a657', c: '#7d7464', C: '#61594c', b: '#d9a657', k: '#6d6455', K: '#524b3f', s: '#a59c8c', S: '#857c6e', f: '#524b3f', e: '#ff5a3c' } }),
    wargaA: character({ head: 'sanggul', colors: { h: '#7a7264', H: '#948b7b', t: '#7a7264', c: '#8f8676', C: '#726a5c', b: '#a59c8c', k: '#7d7464', K: '#645c4f', s: '#a59c8c', S: '#857c6e', e: '#4a443c', f: '#5f584e' } }),
    wargaB: character({ head: 'iket', colors: { h: '#746c5e', H: '#8f8573', t: '#a59c8c', c: '#8a8171', C: '#6d6557', b: '#a59c8c', k: '#7d7464', K: '#645c4f', s: '#a59c8c', S: '#857c6e', e: '#4a443c', f: '#5f584e' } }),
    petani: character({ head: 'caping', colors: { h: '#2a1c18', c: '#5f7a43', C: '#475d32', b: '#d8c8a0', k: '#4a5570', K: '#343d52' } }),
    // Bab 5: Danau Toba
    samosir: character({ head: 'iket', colors: { h: '#b8322a', H: '#e8e0d0', t: '#1e1b22', c: '#e8dec8', C: '#c4b89e', b: '#b8322a', k: '#2b2833', K: '#19171e' } }),
    toba: character({ head: 'iket', colors: { h: '#242028', H: '#b8322a', t: '#f0e6d2', c: '#2e516e', C: '#1d364d', b: '#b8322a', k: '#29242e', K: '#18151c', s: '#b67a4e', S: '#955f3a' } }),
    ompung: character({ head: 'sanggul', colors: { h: '#c4beb6', H: '#e2dcd4', t: '#b8322a', c: '#8f2926', C: '#631b19', b: '#f0e6d2', k: '#29242e', K: '#18151c' } }),
    poltak: character({ head: 'iket', colors: { h: '#6b3b24', H: '#b8322a', t: '#f0e6d2', c: '#8a5d3b', C: '#613f26', b: '#d9a657', k: '#2c3d4f', K: '#1c2936' } }),
    pelautToba: character({ head: 'caping', colors: { h: '#2a1c18', c: '#356a8a', C: '#224961', b: '#f0e6d2', k: '#2c3642', K: '#1c232b' } }),
    tiur: character({ head: 'sanggul', colors: { h: '#221a1e', H: '#b8322a', t: '#f0e6d2', c: '#b8322a', C: '#87221d', b: '#f0e6d2', k: '#222633', K: '#141721', s: '#dba676', S: '#ba8456' } }),
    // Bab 6: Malam Leyak (Girah / Bali)
    ratna: character({ head: 'sanggul', colors: { h: '#201822', H: '#f2c55c', t: '#f2c55c', c: '#e8d8c0', C: '#c4b092', b: '#b83a32', k: '#5b2b6e', K: '#3b1b4a', s: '#e0ab7d', S: '#ba8456' } }),
    made: character({ head: 'iket', colors: { h: '#f0e8d8', H: '#d9cfc0', t: '#e3b34f', c: '#ede6d8', C: '#c4bca8', b: '#e3b34f', k: '#2a262c', K: '#19161b', s: '#bd8356', S: '#9c663f' } }),
    niluh: character({ head: 'sanggul', colors: { h: '#261a1e', H: '#fff6dd', t: '#f2c55c', c: '#d97a38', C: '#a85722', b: '#f2c55c', k: '#7d2a3b', K: '#541a27', s: '#dba676', S: '#ba8456' } }),
    komang: character({ head: 'iket', colors: { h: '#ede6d8', H: '#c9a65a', t: '#c9a65a', c: '#7a4534', C: '#542c20', b: '#e3b34f', k: '#2f2d38', K: '#1d1c24' } }),
    pelautBali: character({ head: 'caping', colors: { h: '#2a1c18', c: '#486e8a', C: '#2f4c63', b: '#f0e6d2', k: '#2d2830', K: '#1c1920' } }),
    barong: character({ head: 'iket', colors: { h: '#c8322b', H: '#ffd766', t: '#ffd766', c: '#f2ead8', C: '#d4c8ae', b: '#ffd766', k: '#b8322a', K: '#7d1e19', s: '#b8322a', S: '#7d1e19', e: '#ffe98a' } }),
    // Bab 7: Putri Fajar (Lombok - Sasak)
    mandalika: character({ head: 'sanggul', colors: { h: '#1f1620', H: '#ffd766', t: '#ffd766', c: '#f5d2c8', C: '#d4a398', b: '#ffd766', k: '#3a9eb0', K: '#236e7d', s: '#e6b285', S: '#bf875a' } }),
    pangeranBima: character({ head: 'iket', colors: { h: '#8f242e', H: '#ffd766', t: '#ffd766', c: '#a82b34', C: '#751b22', b: '#ffd766', k: '#2b2430', K: '#18141c' } }),
    pangeranRinjani: character({ head: 'iket', colors: { h: '#285e75', H: '#ffd766', t: '#ffd766', c: '#347d96', C: '#225669', b: '#ffd766', k: '#242b33', K: '#151a20' } }),
    pangeranSela: character({ head: 'iket', colors: { h: '#4a6b35', H: '#ffd766', t: '#ffd766', c: '#5c8742', C: '#3d5e2b', b: '#ffd766', k: '#2d2924', K: '#1b1815' } }),
    inaqSari: character({ head: 'sanggul', colors: { h: '#261a1c', H: '#c8372d', t: '#f2c55c', c: '#c8372d', C: '#8f231d', b: '#f2c55c', k: '#2a222b', K: '#18141a' } }),
    amaqLalu: character({ head: 'iket', colors: { h: '#593b24', H: '#d9a657', t: '#d9a657', c: '#8c603e', C: '#634229', b: '#f0e6d2', k: '#2c3038', K: '#1b1e24' } }),
    pelautLombok: character({ head: 'caping', colors: { h: '#2a1c18', c: '#388a96', C: '#24606b', b: '#f0e6d2', k: '#302b24', K: '#1d1a15' } }),
  };

  // ---------- ALAT GAMBAR ----------
  function rect(g, x, y, w, h, col) { g.fillStyle = col; g.fillRect(x | 0, y | 0, w | 0, h | 0); }

  function disc(g, cx, cy, rx, ry, col) {
    g.fillStyle = col;
    for (let y = -ry; y <= ry; y++) {
      const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry + 0.5))));
      g.fillRect(cx - w, cy + y, w * 2 + 1, 1);
    }
  }

  // Beri garis tepi gelap di sekeliling gambar.
  function outlined(src) {
    const w = src.width, h = src.height;
    const c = canvas(w + 2, h + 2), g = c.getContext('2d');
    for (const [dx, dy] of [[0, 1], [2, 1], [1, 0], [1, 2]]) g.drawImage(src, dx, dy);
    g.globalCompositeOperation = 'source-in';
    rect(g, 0, 0, w + 2, h + 2, OUTLINE);
    g.globalCompositeOperation = 'source-over';
    g.drawImage(src, 1, 1);
    return c;
  }

  function make(w, h, fn) {
    const c = canvas(w, h);
    fn(c.getContext('2d'), w, h);
    return outlined(c);
  }

  // ---------- BANGUNAN & BENDA ----------
  function joglo(roof, roofD, roofL, seed) {
    return make(80, 66, g => {
      const r = rng(seed);
      // dinding kayu
      rect(g, 8, 36, 64, 24, '#a87143');
      for (let x = 8; x < 72; x += 4) rect(g, x, 36, 1, 24, '#8a5833');
      rect(g, 8, 36, 64, 4, '#5f3a24');
      // jendela
      for (const x of [15, 54]) {
        rect(g, x, 43, 12, 10, '#5a3521'); rect(g, x + 1, 44, 10, 8, '#33211c');
        for (let i = 2; i < 10; i += 3) rect(g, x + i, 44, 1, 8, '#c08a52');
      }
      // pintu ukir
      rect(g, 32, 40, 16, 20, '#5a3521'); rect(g, 34, 42, 12, 18, '#7d4a2b');
      rect(g, 39, 42, 2, 18, '#4a2a1b');
      for (const x of [36, 42]) { rect(g, x, 45, 2, 4, '#d9a657'); rect(g, x, 52, 2, 4, '#d9a657'); }
      // tiang
      for (const x of [8, 27, 50, 69]) { rect(g, x, 36, 3, 24, '#6d4229'); rect(g, x, 36, 1, 24, '#94603b'); }
      // umpak batu
      rect(g, 5, 60, 70, 5, '#8f8a82'); rect(g, 5, 60, 70, 1, '#b5afa4');
      for (let x = 11; x < 74; x += 9) rect(g, x, 61, 1, 4, '#6f6a64');
      rect(g, 31, 62, 18, 4, '#a7a198'); rect(g, 31, 62, 18, 1, '#c5bfb3');
      // atap dua tingkat
      const roofRows = (y0, y1, w0, w1) => {
        for (let y = y0; y < y1; y++) {
          const t = (y - y0) / (y1 - y0 - 1), w = Math.round(w0 + (w1 - w0) * t * (0.7 + 0.3 * t));
          const x0 = 40 - (w >> 1);
          rect(g, x0, y, w, 1, y % 4 === 3 ? roofD : roof);
          for (let x = x0; x < x0 + w; x++) {
            if (y % 4 !== 3 && (x + (y >> 2) * 2) % 5 === 0) rect(g, x, y, 1, 1, roofD);
            else if (y % 4 === 0 && r() < 0.5) rect(g, x, y, 1, 1, roofL);
          }
          rect(g, x0, y, 2, 1, roofL); rect(g, x0 + w - 2, y, 2, 1, roofD);
        }
      };
      roofRows(3, 20, 28, 42);
      roofRows(20, 38, 46, 80);
      rect(g, 19, 19, 42, 1, OUTLINE);
      rect(g, 0, 37, 80, 1, OUTLINE);
      // bubungan
      rect(g, 25, 2, 30, 3, '#d9a657'); rect(g, 25, 4, 30, 1, '#a37233');
      rect(g, 24, 0, 3, 4, '#d9a657'); rect(g, 53, 0, 3, 4, '#d9a657');
    });
  }

  function leaves(g, blobs, cols, r) {
    for (const [x, y, rx, ry] of blobs) disc(g, x, y + 2, rx, ry, cols[0]);
    for (const [x, y, rx, ry] of blobs) disc(g, x, y, rx - 1, ry - 1, cols[1]);
    for (const [x, y, rx, ry] of blobs) disc(g, x - 2, y - 3, Math.round(rx * 0.6), Math.round(ry * 0.5), cols[2]);
    for (const [x, y, rx, ry] of blobs) {
      for (let i = 0; i < rx * ry * 0.35; i++) {
        const a = r() * 6.28, d = Math.sqrt(r()) * 0.85;
        const px = x + Math.cos(a) * rx * d, py = y + Math.sin(a) * ry * d;
        rect(g, px, py, 2, 1, cols[Math.sin(a) * d < -0.15 ? 3 : 0]);
      }
    }
  }

  const beringin = make(84, 86, g => {
    const r = rng(7);
    rect(g, 32, 44, 20, 38, '#6b4a34');
    for (let i = 0; i < 9; i++) rect(g, 32 + i * 2.3, 46 + r() * 6, 1, 34, i % 2 ? '#523626' : '#87614a');
    for (const [x, w] of [[26, 7], [51, 7], [29, 4], [50, 4]]) rect(g, x, 77, w, 6, '#5d3f2c');
    // akar gantung
    for (const x of [14, 19, 25, 58, 64, 70]) rect(g, x, 48, 1, 12 + r() * 14, '#7a5a41');
    leaves(g, [[18, 38, 17, 14], [66, 38, 17, 14], [42, 40, 22, 15], [27, 22, 19, 15], [57, 22, 19, 15], [42, 15, 18, 14]],
      ['#2c5233', '#3f7040', '#548a48', '#74a854'], r);
    // kain poleng di batang
    for (let x = 32; x < 52; x++) for (let y = 62; y < 69; y++)
      rect(g, x, y, 1, 1, ((x >> 1) + (y >> 1)) % 2 ? '#efe6d2' : '#2d2927');
  });

  function pohon(seed, cols) {
    return make(40, 48, g => {
      const r = rng(seed);
      rect(g, 17, 30, 6, 17, '#6b4a34'); rect(g, 18, 30, 1, 17, '#8a6448'); rect(g, 15, 45, 10, 2, '#5a3d2b');
      leaves(g, [[11, 24, 10, 9], [28, 24, 10, 9], [20, 27, 12, 8], [20, 12, 13, 11]], cols, r);
    });
  }

  const kelapa = make(48, 60, g => {
    for (let y = 18; y < 59; y++) {
      const x = 23 + Math.round(Math.sin((y - 18) / 26) * 3) - 1;
      rect(g, x, y, 4, 1, y % 4 === 0 ? '#6a4c35' : '#94704e'); rect(g, x, y, 1, 1, '#b48d65');
    }
    rect(g, 20, 57, 9, 2, '#6a4c35');
    const fronds = [[-21, 6], [21, 6], [-19, -5], [19, -5], [-10, -13], [10, -13], [-13, 15], [13, 15]];
    fronds.forEach(([dx, dy], i) => {
      for (let t = 0; t <= 1; t += 0.03) {
        const x = 24 + dx * t, y = 17 + dy * t + (t * t * 7) - Math.sin(t * 3.14) * 6;
        const len = Math.round(Math.sin(Math.min(1, t * 1.2 + 0.15) * 3.0) * 5) + 1;
        rect(g, x, y, 2, len, i % 2 ? '#3f7a3f' : '#4c8a45');
        rect(g, x, y, 2, 1, '#86b558');
      }
    });
    disc(g, 21, 20, 2, 2, '#b9772f'); disc(g, 27, 20, 2, 2, '#9a5f26'); disc(g, 24, 22, 2, 2, '#c98a3c');
  });

  // Separuh gapura candi bentar (sisi lurus di kanan).
  const gapuraKiri = make(40, 76, g => {
    const steps = [[30, 0, 6], [27, 6, 6], [24, 12, 8], [20, 20, 9], [16, 29, 10], [11, 39, 12], [6, 51, 14], [1, 65, 11]];
    for (const [x, y, h] of steps) {
      for (let j = 0; j < h; j++) {
        rect(g, x, y + j, 40 - x, 1, '#a9503a');
        if (j % 4 === 3) rect(g, x, y + j, 40 - x, 1, '#7f3528');
        else for (let i = x + ((j >> 2) % 2 ? 2 : 5); i < 40; i += 7) rect(g, i, y + j, 1, 1, '#7f3528');
      }
      rect(g, x - 1, y, 41 - x, 2, '#cf7a55'); rect(g, x - 1, y + 2, 41 - x, 1, '#6d2c22');
    }
    rect(g, 38, 2, 2, 74, '#8a3d2d');
    // panel ukiran
    rect(g, 21, 42, 12, 8, '#7f3528'); rect(g, 23, 44, 8, 4, '#dba25a'); rect(g, 25, 45, 4, 2, '#7f3528');
    rect(g, 32, 0, 5, 2, '#e3b34f');
  });

  const sumur = make(28, 34, g => {
    rect(g, 3, 8, 2, 18, '#6d4229'); rect(g, 23, 8, 2, 18, '#6d4229');
    for (let y = 0; y < 9; y++) rect(g, 13 - y * 1.5, y, 2 + y * 3, 1, y % 3 === 2 ? '#7a5a2f' : '#b58e4d');
    rect(g, 13, 9, 1, 9, '#d8c8a0'); rect(g, 11, 15, 5, 4, '#7d4a2b');
    disc(g, 14, 22, 12, 4, '#a7a198'); disc(g, 14, 22, 9, 2, '#23414b');
    rect(g, 2, 23, 25, 9, '#8f8a82'); disc(g, 14, 23, 12, 3, '#a7a198'); disc(g, 14, 22, 9, 2, '#23414b');
    for (let i = 0; i < 4; i++) rect(g, 4 + i * 6, 27 + (i % 2) * 2, 5, 1, '#6f6a64');
    rect(g, 2, 31, 25, 1, '#6f6a64');
  });

  const tungku = make(30, 38, g => {
    rect(g, 10, 0, 10, 16, '#7c4334'); rect(g, 9, 0, 12, 3, '#a35c46');
    rect(g, 2, 14, 26, 23, '#96503d');
    for (let y = 17; y < 37; y += 4) { rect(g, 2, y, 26, 1, '#6d3528'); for (let x = 5 + (y % 8 ? 3 : 0); x < 28; x += 6) rect(g, x, y - 3, 1, 3, '#6d3528'); }
    rect(g, 1, 13, 28, 3, '#b87058');
    disc(g, 15, 27, 7, 5, '#2b1512'); rect(g, 8, 27, 15, 9, '#2b1512');
    rect(g, 9, 30, 13, 6, '#c8401f'); rect(g, 11, 28, 9, 7, '#ee8a2c'); rect(g, 13, 30, 5, 5, '#ffd76a');
  });

  const paron = make(18, 15, g => {
    rect(g, 4, 8, 10, 6, '#6d4a31'); rect(g, 4, 8, 10, 1, '#8f6545');
    rect(g, 1, 2, 16, 3, '#77808a'); rect(g, 1, 2, 16, 1, '#b4bec7'); rect(g, 5, 5, 8, 3, '#59616b');
    rect(g, 7, 0, 7, 1, '#ff9a3c');
  });

  const gentong = make(12, 14, g => {
    disc(g, 6, 8, 5, 5, '#a85e3b'); rect(g, 3, 1, 7, 2, '#c77d54'); rect(g, 4, 3, 5, 1, '#7c4029');
    rect(g, 3, 5, 2, 5, '#cc8761'); rect(g, 2, 8, 9, 1, '#7c4029');
  });

  const obor = make(8, 26, g => {
    rect(g, 3, 9, 2, 16, '#8f6b3c'); rect(g, 3, 13, 2, 1, '#5d4323'); rect(g, 3, 19, 2, 1, '#5d4323');
    rect(g, 1, 6, 6, 4, '#5d4323');
  });

  const pagar = make(16, 13, g => {
    for (const x of [1, 7, 13]) { rect(g, x, 0, 2, 13, '#c0a05a'); rect(g, x, 4, 2, 1, '#83682f'); }
    rect(g, 0, 3, 16, 2, '#d8bb72'); rect(g, 0, 8, 16, 2, '#b3924d');
  });

  const palang = make(32, 15, g => {
    rect(g, 1, 0, 3, 15, '#83682f'); rect(g, 28, 0, 3, 15, '#83682f');
    rect(g, 0, 3, 32, 3, '#d8bb72'); rect(g, 0, 9, 32, 3, '#c0a05a');
    for (let x = 5; x < 28; x += 8) rect(g, x, 3, 3, 3, '#b5372d');
  });

  const semak = make(20, 14, g => leaves(g, [[6, 8, 5, 4], [13, 8, 5, 4], [10, 5, 5, 4]], ['#33603a', '#4a7c42', '#5e944a', '#8cba5c'], rng(3)));

  const batu = make(14, 10, g => { disc(g, 7, 5, 6, 4, '#8b8780'); disc(g, 5, 3, 3, 2, '#b3aea4'); rect(g, 4, 8, 8, 1, '#6a6660'); });

  const ayam = [0, 1].map(i => make(12, 11, g => {
    rect(g, 2, 4, 7, 4, '#c8713a'); rect(g, 0, 2, 3, 4, '#3c5a4a'); rect(g, 3, 5, 4, 2, '#a4532a');
    rect(g, 7, 1 + i, 3, 4, '#dd9650'); rect(g, 7, i, 2, 1, '#d8372d'); rect(g, 10, 3 + i, 1, 1, '#f0c14f'); rect(g, 9, 2 + i, 1, 1, '#23130f');
    rect(g, 4, 8, 1, 2, '#e0a83f'); rect(g, 6, 8, 1, 2, '#e0a83f');
  }));

  const semakHutan = make(20, 14, g => leaves(g, [[6, 8, 5, 4], [13, 8, 5, 4], [10, 5, 5, 4]], ['#1f3f35', '#2d5640', '#3c6b47', '#5a8a50'], rng(3)));

  const candi = make(120, 104, g => {
    const r = rng(8);
    const tier = (y, w, h) => {
      const x = 60 - w / 2;
      for (let j = 0; j < h; j++) {
        rect(g, x, y + j, w, 1, j % 5 === 4 ? '#5b5f5e' : '#82867f');
        if (j % 5 !== 4) for (let i = x + ((y + j) / 5 | 0) % 2 * 5 + 3; i < x + w; i += 10) rect(g, i, y + j, 1, 1, '#5b5f5e');
        if (j % 5 === 0) for (let i = x; i < x + w; i += 3) if (r() < 0.4) rect(g, i, y + j, 3, 1, '#a3a79d');
      }
      rect(g, x + w - 4, y, 4, h, '#666a68');
      rect(g, x - 2, y, w + 4, 3, '#a9ada2'); rect(g, x - 2, y + 3, w + 4, 1, '#4d5150');
    };
    rect(g, 57, 0, 6, 8, '#a9ada2'); rect(g, 58, 0, 2, 8, '#c6c9bd');
    tier(8, 18, 9); tier(17, 34, 10); tier(27, 50, 12); tier(39, 68, 12); tier(51, 84, 36); tier(87, 102, 8); tier(95, 116, 9);
    for (const [y, a, b] of [[12, 34, 82], [22, 26, 90], [34, 17, 99]]) for (const x of [a, b]) { rect(g, x, y, 4, 6, '#a9ada2'); rect(g, x + 1, y - 3, 2, 3, '#a9ada2'); }
    // pintu dan kepala kala
    rect(g, 46, 60, 28, 28, '#a9ada2'); rect(g, 49, 64, 22, 24, '#3c3f45'); rect(g, 59, 64, 2, 24, '#24262b');
    for (const x of [51, 63]) { rect(g, x, 68, 6, 6, '#565a60'); rect(g, x + 2, 70, 2, 2, '#c8372d'); }
    rect(g, 48, 52, 24, 9, '#8f938a'); rect(g, 51, 54, 5, 4, '#efe6d2'); rect(g, 64, 54, 5, 4, '#efe6d2');
    rect(g, 53, 55, 2, 2, '#23130f'); rect(g, 65, 55, 2, 2, '#23130f');
    for (let x = 50; x < 71; x += 3) rect(g, x, 60, 2, 2, '#efe6d2');
    // tangga
    for (let i = 0; i < 4; i++) { rect(g, 44 - i, 88 + i * 4, 32 + i * 2, 4, '#74787a'); rect(g, 44 - i, 88 + i * 4, 32 + i * 2, 1, '#b9bdb2'); }
    // lumut
    for (let i = 0; i < 90; i++) { const x = 4 + r() * 110, y = 40 + r() * 62; if (g.getImageData(x | 0, y | 0, 1, 1).data[3] && (x < 44 || x > 76)) rect(g, x, y, 2, 1, r() < 0.5 ? '#4f7a4b' : '#6b9558'); }
  });

  const arca = make(20, 32, g => {
    rect(g, 1, 26, 18, 6, '#6a6e6c'); rect(g, 1, 26, 18, 1, '#a9ada2');
    rect(g, 4, 13, 12, 13, '#858981'); rect(g, 3, 20, 14, 6, '#777b75'); rect(g, 5, 14, 3, 6, '#a3a79d');
    disc(g, 10, 8, 5, 5, '#8f938a'); rect(g, 5, 2, 10, 3, '#a9ada2'); rect(g, 8, 0, 4, 2, '#a9ada2');
    rect(g, 7, 7, 2, 2, '#23130f'); rect(g, 11, 7, 2, 2, '#23130f'); rect(g, 7, 11, 6, 1, '#efe6d2');
    rect(g, 16, 8, 3, 18, '#5b5f5e'); rect(g, 15, 6, 5, 6, '#777b75'); rect(g, 4, 21, 4, 1, '#4f7a4b'); rect(g, 3, 27, 5, 1, '#6b9558');
  });

  // ---------- MUSUH ----------
  const TUYUL = mirror(['...ooo', '..osss', '.ossll', '.osssl', '.oseEs', '.oseEs', '.ossss', '..osmm', '...oss', '..osss', '.osoSs', '.osobb', '..obBb']);
  const tuyul = [['...osoooso..', '...oo..oo...'], ['..oso..oo...', '..oo........'], ['...osoooso..', '...oo..oo...'], ['...oo..oso..', '........oo..']].map(kaki => {
    const c = canvas(12, 15), g = c.getContext('2d');
    const pal = { o: OUTLINE, s: '#a9b89a', S: '#8a9a7e', l: '#cdd9bd', e: '#f7e36b', E: '#8f1f1f', m: '#3a1a1a', b: '#efe6d2', B: '#c9bd9f' };
    [...TUYUL, ...kaki].forEach((row, y) => [...row].forEach((k, x) => { if (pal[k]) rect(g, x, y, 1, 1, pal[k]); }));
    return c;
  });

  const leak = [0, 1].map(f => make(26, 32, g => {
    // rambut kusut
    disc(g, 13, 11, 12, 10, '#d9d2c4'); disc(g, 13, 12, 10, 9, '#b5ab9a');
    for (let i = 0; i < 6; i++) { rect(g, 1 + i, 14, 1, 7 + ((i + f) % 3) * 2, '#d9d2c4'); rect(g, 24 - i, 14, 1, 7 + ((i + f + 1) % 3) * 2, '#d9d2c4'); }
    // wajah
    disc(g, 13, 12, 8, 7, '#b8342a'); disc(g, 12, 10, 6, 4, '#d4523a');
    rect(g, 6, 3, 15, 3, '#e3b34f'); rect(g, 12, 1, 3, 3, '#ffe08a'); rect(g, 12, 4, 3, 1, '#2f5d7c');
    for (const x of [7, 15]) { rect(g, x, 8, 5, 5, '#fff6dd'); rect(g, x + 2, 10, 2, 2, '#23130f'); rect(g, x, 7, 5, 1, '#3a1513'); }
    rect(g, 7, 15, 13, 3, '#3a1513'); for (let x = 8; x < 19; x += 2) rect(g, x, 15, 1, 1, '#fff6dd');
    rect(g, 7, 14, 2, 4, '#fff6dd'); rect(g, 18, 14, 2, 4, '#fff6dd');
    rect(g, 11, 17, 5, 5 + f * 2, '#e8705a'); rect(g, 13, 17, 1, 5 + f, '#b8342a');
    // ekor api
    for (const [x, h] of [[7, 5], [18, 6], [9, 8], [16, 9]]) { rect(g, x, 19, 2, h + (f ? 1 : -1), '#e2581f'); rect(g, x, 19, 1, h - 3, '#ffb03b'); }
  }));

  // ---------- BUTO IJO ----------
  const butoGambar = (f, muka) => make(66, 66, g => {
    const K = '#6f9e3a', D = '#4c7430', L = '#93c04f', H = '#241d1c';
    // rambut gimbal
    disc(g, 33, 16, 19, 14, H); for (let i = 0; i < 9; i++) rect(g, 14 + i * 4.4, 18, 3, 12 + (i * 5 + f * 2) % 7, H);
    for (let i = 0; i < 7; i++) rect(g, 17 + i * 5, 5 + Math.abs(3 - i), 1, 7, '#4a3d38');
    // kaki
    const a = f ? 2 : 0;
    rect(g, 18, 50, 11, 13 - a, D); rect(g, 37, 50, 11, 11 + a, D);
    rect(g, 15, 60 - a, 15, 4, K); rect(g, 36, 58 + a, 15, 4, K);
    for (let i = 0; i < 3; i++) { rect(g, 16 + i * 5, 62 - a, 2, 2, '#e8dcb5'); rect(g, 38 + i * 5, 60 + a, 2, 2, '#e8dcb5'); }
    // badan dan perut
    disc(g, 33, 40, 18, 14, K); disc(g, 33, 43, 13, 10, L); disc(g, 33, 45, 1, 1, D);
    rect(g, 20, 33, 10, 1, D); rect(g, 36, 33, 10, 1, D);
    // lengan
    const l = f ? 3 : 0;
    disc(g, 12, 35, 7, 6, K); disc(g, 54, 35, 7, 6, K);
    rect(g, 6, 36, 9, 14 + l, K); rect(g, 51, 36, 9, 17 - l, K); rect(g, 6, 36, 2, 14 + l, L); rect(g, 58, 36, 2, 17 - l, D);
    disc(g, 10, 51 + l, 6, 4, K); disc(g, 56, 54 - l, 6, 4, K);
    rect(g, 6, 42, 9, 2, '#d9a657'); rect(g, 51, 42, 9, 2, '#d9a657');
    // kain
    rect(g, 17, 50, 32, 8, '#8f2f2a'); rect(g, 17, 49, 32, 2, '#d9a657');
    for (let x = 17; x < 49; x += 4) rect(g, x, 57, 2, 2, '#8f2f2a'); rect(g, 29, 51, 8, 11, '#b5472f'); rect(g, 32, 51, 2, 11, '#d9a657');
    // kepala
    disc(g, 33, 19, 13, 12, K); disc(g, 31, 14, 9, 5, L);
    disc(g, 19, 20, 3, 4, K); disc(g, 47, 20, 3, 4, K); rect(g, 18, 24, 3, 3, '#d9a657'); rect(g, 46, 24, 3, 3, '#d9a657');
    if (muka === 'lemas') { for (const x of [23, 36]) { rect(g, x, 17, 7, 2, D); rect(g, x, 19, 7, 1, OUTLINE); } }
    else for (const x of [23, 36]) { rect(g, x, 14, 7, 6, '#fff6dd'); rect(g, x + 2, 16, 3, 3, '#a8201a'); rect(g, x + 3, 17, 1, 1, OUTLINE); }
    if (muka !== 'lemas') { rect(g, 22, 12, 8, 2, H); rect(g, 36, 12, 8, 2, H); rect(g, 28, 13, 3, 2, H); rect(g, 35, 13, 3, 2, H); }
    disc(g, 33, 21, 4, 2, D); rect(g, 31, 20, 2, 1, L);
    const m = muka === 'raung' ? 7 : 3;
    rect(g, 25, 25, 17, m, '#3a1513'); if (m > 3) rect(g, 29, 29, 9, 2, '#d8584a');
    for (const x of [25, 39]) rect(g, x, 22, 3, 5, '#fff6dd'); for (let x = 29; x < 38; x += 3) rect(g, x, 25, 2, 1, '#fff6dd');
  });
  const buto = { jalan: [butoGambar(0), butoGambar(1)], raung: butoGambar(0, 'raung'), lemas: butoGambar(0, 'lemas') };

  // ---------- ISI CANDI ----------
  const pilar = make(18, 40, g => {
    rect(g, 1, 33, 16, 6, '#6a6e76'); rect(g, 1, 33, 16, 1, '#a3a7ad'); rect(g, 3, 6, 12, 27, '#80858b'); rect(g, 4, 6, 2, 27, '#a3a7ad'); rect(g, 12, 6, 3, 27, '#5c6068');
    rect(g, 1, 0, 16, 6, '#8f949a'); rect(g, 1, 0, 16, 2, '#b4b8bd'); rect(g, 3, 14, 12, 2, '#c08f45'); rect(g, 3, 24, 12, 2, '#c08f45');
  });
  const arcaDorong = make(16, 28, g => {
    rect(g, 0, 20, 16, 8, '#8f7446'); rect(g, 0, 20, 16, 2, '#c9a765'); rect(g, 3, 10, 10, 10, '#a08555'); rect(g, 1, 15, 14, 5, '#8f7446');
    disc(g, 8, 6, 4, 4, '#b3965f'); rect(g, 5, 0, 6, 3, '#d6b775'); rect(g, 6, 6, 1, 1, '#2b1a17'); rect(g, 9, 6, 1, 1, '#2b1a17'); rect(g, 6, 13, 4, 3, '#d6b775'); rect(g, 6, 23, 4, 2, '#5f4b2b');
  });
  const pintuBatu = make(32, 34, g => {
    rect(g, 0, 0, 32, 34, '#7b7f86'); rect(g, 0, 0, 32, 2, '#a9adb3'); rect(g, 15, 2, 2, 32, '#3f424b');
    for (const x of [3, 19]) { rect(g, x, 5, 10, 24, '#5f636b'); rect(g, x + 1, 6, 8, 22, '#6d7179'); rect(g, x + 3, 12, 4, 8, '#c08f45'); rect(g, x + 4, 14, 2, 4, '#8f2f2a'); }
  });
  const altar = make(28, 22, g => {
    rect(g, 0, 16, 28, 6, '#6a6e76'); rect(g, 0, 16, 28, 1, '#a3a7ad'); rect(g, 4, 7, 20, 9, '#80858b'); rect(g, 1, 3, 26, 5, '#8f2f2a'); rect(g, 1, 3, 26, 1, '#d9a657'); rect(g, 1, 7, 26, 1, '#d9a657');
  });
  const keris = make(7, 24, g => {
    for (let y = 0; y < 16; y++) rect(g, 2 + Math.round(Math.sin(y * 1.1)), y, y < 3 ? 1 : 2, 1, y % 3 ? '#e8edf0' : '#9fb3c4');
    rect(g, 0, 16, 7, 2, '#e3b34f'); rect(g, 2, 18, 3, 6, '#7a4a28'); rect(g, 2, 22, 3, 1, '#e3b34f');
  });
  const prasasti = make(22, 26, g => {
    rect(g, 2, 3, 18, 20, '#777b83'); rect(g, 4, 0, 14, 3, '#777b83'); rect(g, 4, 0, 14, 1, '#a9adb3'); rect(g, 0, 22, 22, 4, '#5c6068');
    for (let y = 5; y < 20; y += 3) for (let x = 5; x < 17; x += 3) rect(g, x, y, (x + y) % 2 ? 2 : 1, 1, '#d9b56a');
  });
  const pancuran = make(26, 30, g => {
    rect(g, 6, 0, 14, 22, '#80858b'); rect(g, 6, 0, 14, 2, '#a9adb3'); disc(g, 13, 8, 4, 4, '#9a9ea4'); rect(g, 11, 7, 1, 2, '#2b1a17'); rect(g, 15, 7, 1, 2, '#2b1a17');
    rect(g, 12, 11, 3, 10, '#8fd0dc'); rect(g, 0, 20, 26, 10, '#6a6e76'); rect(g, 0, 20, 26, 1, '#a9adb3'); rect(g, 2, 21, 22, 4, '#4aa3b5'); rect(g, 6, 22, 7, 1, '#c5eef2');
  });
  const genta = make(16, 24, g => {
    rect(g, 0, 0, 2, 24, '#6d4229'); rect(g, 14, 0, 2, 24, '#6d4229'); rect(g, 0, 0, 16, 3, '#8f5a38'); rect(g, 7, 3, 2, 2, '#d9a657');
    rect(g, 5, 5, 6, 3, '#d9a657'); rect(g, 4, 8, 8, 6, '#c08f45'); rect(g, 3, 14, 10, 2, '#e3b34f'); rect(g, 5, 8, 1, 6, '#f2d68a'); rect(g, 7, 16, 2, 2, '#8f6430');
  });
  const oborCandi = make(10, 24, g => {
    rect(g, 3, 6, 4, 14, '#80858b'); rect(g, 3, 6, 1, 14, '#a9adb3'); rect(g, 0, 2, 10, 5, '#c08f45'); rect(g, 0, 2, 10, 1, '#f2d68a'); rect(g, 1, 20, 8, 4, '#5c6068');
  });

  const bekal = {
    timun: make(10, 10, g => { for (let i = 0; i < 7; i++) rect(g, 1 + i, 7 - i, 3, 3, '#5f9a3b'); for (let i = 0; i < 6; i++) rect(g, 1 + i, 7 - i, 1, 1, '#b5dd72'); }),
    garam: make(10, 10, g => { rect(g, 1, 4, 8, 6, '#b58a5a'); rect(g, 2, 2, 6, 3, '#ffffff'); rect(g, 3, 1, 3, 1, '#ffffff'); rect(g, 1, 4, 8, 1, '#8a6238'); }),
    terasi: make(10, 10, g => { rect(g, 1, 3, 8, 6, '#6b3038'); rect(g, 1, 3, 8, 2, '#95505a'); rect(g, 0, 5, 10, 2, '#5f9a3b'); }),
  };

  // ---------- PASAR & PENGINAPAN ----------
  const lapak = make(52, 48, g => {
    for (const x of [2, 47]) { rect(g, x, 10, 3, 37, '#6d4229'); rect(g, x, 10, 1, 37, '#94603b'); }
    for (let y = 0; y < 13; y++) { const w = 44 + Math.min(8, y); for (let x = 26 - w / 2; x < 26 + w / 2; x++) rect(g, x, y, 1, 1, (x >> 2) % 2 ? (y > 9 ? '#d9cdb0' : '#f3ecd8') : (y > 9 ? '#8f2f2a' : '#b5372d')); }
    for (let x = 0; x < 52; x += 4) if ((x >> 2) % 2 === 0) rect(g, x + 1, 13, 2, 2, '#8f2f2a');
    rect(g, 0, 32, 52, 15, '#8a5833'); rect(g, 0, 32, 52, 3, '#b98052'); for (let x = 6; x < 52; x += 8) rect(g, x, 35, 1, 12, '#6d4229');
    // dagangan di meja
    for (const x of [4, 7, 10]) rect(g, x, 29, 3, 3, '#f0c24b'); rect(g, 5, 27, 5, 2, '#dba83a');
    disc(g, 18, 29, 3, 3, '#6fab42'); rect(g, 17, 27, 2, 1, '#b5dd72');
    rect(g, 36, 27, 4, 5, '#7a4a28'); rect(g, 37, 25, 2, 2, '#d9a657'); rect(g, 42, 28, 6, 4, '#5f9a3b'); rect(g, 43, 27, 4, 1, '#8fc24d');
    rect(g, 14, 37, 24, 8, '#d9b56a'); rect(g, 16, 39, 3, 4, '#8f2f2a'); rect(g, 21, 39, 3, 4, '#8f2f2a'); rect(g, 26, 39, 3, 4, '#8f2f2a'); rect(g, 31, 39, 3, 4, '#8f2f2a');
  });
  const papanInap = make(20, 26, g => {
    rect(g, 9, 12, 2, 14, '#6d4229'); rect(g, 0, 0, 20, 14, '#8a5833'); rect(g, 1, 1, 18, 12, '#33405f'); rect(g, 0, 0, 20, 1, '#c4955f');
    disc(g, 9, 7, 4, 4, '#ffe08a'); disc(g, 11, 6, 3, 3, '#33405f'); rect(g, 15, 3, 1, 1, '#fff6dd'); rect(g, 16, 9, 1, 1, '#fff6dd');
  });
  const pisangan = buah => make(38, 42, g => {
    rect(g, 16, 16, 6, 25, '#8a9a4a'); rect(g, 16, 16, 2, 25, '#aeba66'); rect(g, 20, 20, 2, 21, '#6d7a38'); rect(g, 14, 39, 10, 2, '#5f6b30');
    [[-17, 4], [17, 4], [-14, -9], [14, -9], [-5, -14], [6, -14], [-13, 14], [13, 14]].forEach(([dx, dy], i) => {
      for (let t = 0; t <= 1; t += 0.05) { const x = 18 + dx * t, y = 16 + dy * t + t * t * 6 - Math.sin(t * 3.14) * 4, w = Math.round(Math.sin(t * 2.7 + 0.35) * 5) + 1; rect(g, x, y - w / 2, 2, w, i % 2 ? '#4c8a45' : '#5b9a4c'); rect(g, x, y, 2, 1, '#93c65d'); }
    });
    if (buah) { rect(g, 23, 19, 2, 4, '#6d7a38'); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) rect(g, 20 + j * 2, 22 + i * 3, 2, 3, (i + j) % 2 ? '#f0c24b' : '#dba83a'); }
  });
  const petiGambar = buka => make(20, 18, g => {
    rect(g, 0, 7, 20, 11, '#8a5833'); rect(g, 0, 16, 20, 2, '#5f3a24'); for (const x of [2, 15]) rect(g, x, 7, 3, 11, '#d9a657');
    if (buka) { rect(g, 0, 0, 20, 5, '#6d4229'); rect(g, 1, 5, 18, 5, '#2b1a17'); }
    else { rect(g, 0, 2, 20, 7, '#a56a3e'); rect(g, 0, 2, 20, 1, '#c98a5b'); for (const x of [2, 15]) rect(g, x, 2, 3, 7, '#f2c55c'); rect(g, 8, 7, 4, 4, '#f2c55c'); rect(g, 9, 9, 2, 1, '#2b1a17'); }
  });
  const barang = {
    pisang: make(12, 12, g => { for (let i = 0; i < 9; i++) { const y = Math.round(9 - Math.pow((i - 1) / 8, 2) * 7); rect(g, i + 1, y - 2, 2, 4, '#f0c24b'); rect(g, i + 1, y + 1, 2, 1, '#c9922f'); } rect(g, 9, 0, 2, 2, '#6d7a38'); }),
    kelapa: make(12, 12, g => { disc(g, 6, 7, 5, 4, '#6fab42'); disc(g, 5, 6, 3, 2, '#93c65d'); rect(g, 3, 2, 7, 2, '#f3ecd8'); rect(g, 8, 0, 1, 4, '#d8372d'); }),
    nasi: make(12, 12, g => { for (let y = 0; y < 10; y++) rect(g, 6 - (y >> 1) - 1, y + 1, (y >> 1) * 2 + 2, 1, y % 3 ? '#5f9a3b' : '#4c7f33'); rect(g, 1, 9, 10, 2, '#4c7f33'); rect(g, 5, 4, 2, 2, '#d9b56a'); }),
    jamu: make(12, 12, g => { rect(g, 4, 0, 4, 2, '#8a5833'); rect(g, 4, 2, 4, 2, '#d8c8a0'); rect(g, 2, 4, 8, 8, '#c9762f'); rect(g, 3, 5, 2, 5, '#eba85a'); rect(g, 5, 6, 4, 4, '#f3ecd8'); rect(g, 6, 7, 2, 2, '#5f9a3b'); }),
    ubi: make(12, 12, g => { disc(g, 6, 7, 5, 4, '#7d3f5a'); disc(g, 5, 6, 3, 2, '#a85a78'); rect(g, 6, 5, 5, 4, '#f0b04a'); rect(g, 7, 5, 3, 1, '#ffd98a'); rect(g, 3, 0, 1, 2, '#cfc6b4'); rect(g, 7, 0, 1, 2, '#cfc6b4'); }),
    wedang: make(12, 12, g => { rect(g, 1, 4, 8, 7, '#d9cdb0'); rect(g, 1, 4, 8, 2, '#b5702f'); rect(g, 9, 5, 2, 4, '#d9cdb0'); rect(g, 2, 8, 6, 1, '#3b8596'); rect(g, 3, 0, 1, 3, '#cfc6b4'); rect(g, 6, 1, 1, 2, '#cfc6b4'); }),
    terompah: make(12, 12, g => { for (const x of [0, 6]) { rect(g, x, 1, 5, 10, '#a56a3e'); rect(g, x, 1, 5, 1, '#d09a62'); rect(g, x, 4, 5, 2, '#7a2f2a'); rect(g, x, 9, 5, 2, '#6d4229'); } }),
    sate: make(12, 12, g => { for (const y of [1, 5, 9]) { rect(g, 0, y + 1, 12, 1, '#d9b56a'); for (const x of [3, 6, 9]) { rect(g, x, y, 2, 3, '#8f4a22'); rect(g, x, y, 2, 1, '#c97a3a'); } } }),
    rompi: make(12, 12, g => { rect(g, 1, 1, 10, 10, '#4a5a8a'); rect(g, 4, 0, 4, 5, '#d9b56a'); rect(g, 1, 1, 2, 10, '#6d80b5'); for (const x of [2, 8]) rect(g, x, 6, 2, 2, '#f0c24b'); rect(g, 1, 10, 10, 1, '#f0c24b'); }),
    ikan: make(12, 12, g => { rect(g, 0, 10, 12, 1, '#8f6b3c'); disc(g, 5, 5, 4, 3, '#b9702f'); rect(g, 9, 2, 2, 7, '#8f5120'); rect(g, 2, 4, 1, 1, OUTLINE); for (const x of [4, 6]) rect(g, x, 3, 1, 5, '#7a3f18'); }),
    jimat: make(12, 12, g => { rect(g, 2, 0, 1, 5, '#d9a657'); rect(g, 9, 0, 1, 5, '#d9a657'); rect(g, 3, 0, 6, 1, '#d9a657'); disc(g, 6, 7, 4, 4, '#efc9d0'); for (const x of [3, 6, 9]) rect(g, x, 5, 1, 5, '#c98a9a'); rect(g, 5, 4, 3, 1, '#fff6dd'); }),
    tas: make(12, 12, g => { rect(g, 3, 0, 6, 1, '#8a5833'); rect(g, 2, 1, 1, 4, '#8a5833'); rect(g, 9, 1, 1, 4, '#8a5833'); for (let y = 4; y < 12; y++) for (let x = 0; x < 12; x++) rect(g, x, y, 1, 1, ((x >> 1) + (y >> 1)) % 2 ? '#d9b56a' : '#b98a3f'); }),
  };

  // ---------- PESISIR ----------
  const pedati = make(58, 40, g => {
    for (let y = 0; y < 15; y++) { const w = 26 + Math.round(Math.sqrt(y) * 3); rect(g, 38 - w / 2, y, w, 1, y % 4 === 3 ? '#8e7138' : '#b99a55'); }
    rect(g, 18, 15, 38, 5, '#5a3521'); rect(g, 16, 20, 41, 8, '#8a5833'); rect(g, 16, 20, 41, 1, '#b98052'); rect(g, 0, 24, 17, 2, '#6d4229');
    for (const [x, y] of [[38, 29]]) { disc(g, x, y, 10, 10, '#5f3a24'); disc(g, x, y, 8, 8, '#b98052'); disc(g, x, y, 6, 6, '#8a5833'); rect(g, x - 8, y, 17, 1, '#5f3a24'); rect(g, x, y - 8, 1, 17, '#5f3a24'); disc(g, x, y, 2, 2, '#d9a657'); }
    // sapi
    rect(g, 3, 20, 13, 9, '#d8c8b0'); rect(g, 3, 27, 13, 2, '#b5a289'); rect(g, 0, 16, 6, 7, '#d8c8b0'); rect(g, 0, 14, 1, 3, '#6d4229'); rect(g, 5, 14, 1, 3, '#6d4229'); rect(g, 1, 18, 1, 1, OUTLINE); rect(g, 0, 21, 3, 2, '#c99a86');
    for (const x of [4, 7, 12, 14]) rect(g, x, 29, 2, 10, '#b5a289');
  });
  const lapakLaut = make(52, 48, g => {
    for (const x of [2, 47]) { rect(g, x, 10, 3, 37, '#6d4229'); rect(g, x, 10, 1, 37, '#94603b'); }
    for (let y = 0; y < 13; y++) { const w = 44 + Math.min(8, y); for (let x = 26 - w / 2; x < 26 + w / 2; x++) rect(g, x, y, 1, 1, (x >> 2) % 2 ? (y > 9 ? '#d9cdb0' : '#f3ecd8') : (y > 9 ? '#2b6070' : '#3b8596')); }
    for (let x = 0; x < 52; x += 4) if ((x >> 2) % 2 === 0) rect(g, x + 1, 13, 2, 2, '#2b6070');
    rect(g, 0, 32, 52, 15, '#8a5833'); rect(g, 0, 32, 52, 3, '#b98052'); for (let x = 6; x < 52; x += 8) rect(g, x, 35, 1, 12, '#6d4229');
    for (const x of [4, 10]) { rect(g, x, 29, 6, 3, '#8fb3c4'); rect(g, x + 5, 28, 2, 5, '#6a90a3'); rect(g, x + 1, 30, 1, 1, OUTLINE); }
    disc(g, 38, 29, 3, 3, '#6fab42'); disc(g, 44, 29, 3, 3, '#5f9a3b'); rect(g, 20, 37, 13, 8, '#d9b56a'); rect(g, 22, 40, 7, 3, '#3b8596'); rect(g, 29, 39, 2, 5, '#3b8596');
  });
  const perahu = make(56, 26, g => {
    for (let y = 0; y < 11; y++) rect(g, 3 + y, 10 + y, 50 - y * 2, 1, y < 2 ? '#f3ecd8' : y < 4 ? '#3b8596' : y % 3 ? '#a56a3e' : '#7d4a2b');
    rect(g, 0, 7, 6, 4, '#c8433a'); rect(g, 50, 7, 6, 4, '#c8433a'); rect(g, 10, 8, 36, 3, '#5a3521'); for (const x of [16, 27, 38]) rect(g, x, 7, 3, 4, '#b98052');
    rect(g, 6, 23, 44, 2, '#d8bb72'); rect(g, 14, 19, 2, 5, '#8f6b3c'); rect(g, 40, 19, 2, 5, '#8f6b3c');
  });
  const jemuran = make(38, 24, g => {
    for (const x of [0, 35]) rect(g, x, 0, 3, 24, '#8f6b3c'); rect(g, 0, 3, 38, 2, '#b3924d');
    for (let i = 0; i < 5; i++) { const x = 5 + i * 6; rect(g, x, 5, 4, 8, '#8fb3c4'); rect(g, x, 5, 1, 8, '#c5dbe4'); rect(g, x - 1, 13, 6, 2, '#6a90a3'); rect(g, x + 1, 6, 1, 1, OUTLINE); }
  });
  const kabut = (() => {
    const c = canvas(56, 60), g = c.getContext('2d'), r = rng(4);
    for (let i = 0; i < 26; i++) { g.globalAlpha = 0.28; disc(g, 12 + r() * 32 | 0, 10 + r() * 40 | 0, 7 + r() * 6 | 0, 5 + r() * 4 | 0, r() < 0.5 ? '#e4ecee' : '#c5d2d8'); }
    return c;
  })();
  const nelayanBatu = character({ head: 'caping', colors: { h: '#59636d', y: '#98a2aa', Y: '#77828c', s: '#98a2aa', S: '#77828c', c: '#7f8a93', C: '#66717b', b: '#8f9aa3', k: '#6d7882', K: '#56606a', f: '#4a525b', e: '#3a424a' } }).down[0];
  const bakau = make(44, 52, g => {
    const r = rng(17);
    for (const [x, d] of [[8, 1], [13, 1], [29, -1], [34, -1], [18, 0], [24, 0]]) for (let y = 34; y < 51; y++) rect(g, x + (d ? Math.round(d * (50 - y) * 0.45) : 0), y, 2, 1, y % 4 ? '#5a4636' : '#7b624c');
    rect(g, 18, 24, 7, 14, '#5a4636'); rect(g, 18, 24, 2, 14, '#7b624c');
    leaves(g, [[11, 20, 10, 9], [32, 20, 10, 9], [21, 24, 13, 8], [21, 10, 14, 9]], ['#23463c', '#33614c', '#447a57', '#6b9e68'], r);
  });
  const kapal = make(128, 104, g => {
    // tiang dan layar compang-camping
    for (const x of [38, 84]) { rect(g, x, 0, 4, 62, '#5f6973'); rect(g, x, 0, 1, 62, '#8f9aa3'); }
    for (const [x, w] of [[20, 40], [66, 40]]) for (let y = 8; y < 44; y++) { const b = Math.round(Math.sin(y / 11) * 4), robek = (y * 7 + x) % 13 < 3 && y > 24 ? 8 : 0; rect(g, x - b / 2, y, w + b - robek, 1, y % 9 === 8 ? '#77828c' : '#a5aeb5'); }
    rect(g, 30, 20, 6, 7, OUTLINE); rect(g, 88, 14, 5, 9, OUTLINE);
    // lambung batu
    for (let y = 0; y < 42; y++) { const x0 = Math.round(y * 0.35), w = 126 - Math.round(y * 0.7); rect(g, x0 + 1, 60 + y, w, 1, y < 3 ? '#a5aeb5' : y % 6 === 5 ? '#4a525b' : '#6d7882'); if (y % 6 !== 5) for (let x = x0 + 4 + (y / 6 | 0) % 2 * 8; x < x0 + w; x += 16) rect(g, x, 60 + y, 1, 1, '#4a525b'); }
    rect(g, 0, 52, 20, 10, '#7f8a93'); rect(g, 108, 48, 19, 14, '#7f8a93'); rect(g, 108, 48, 19, 2, '#a5aeb5'); rect(g, 0, 52, 20, 2, '#a5aeb5');
    for (const x of [22, 36, 84, 98]) { rect(g, x, 70, 8, 7, '#2b3138'); rect(g, x + 1, 71, 6, 5, '#171b20'); }
    // pintu
    rect(g, 52, 70, 24, 32, '#8f9aa3'); rect(g, 55, 74, 18, 28, '#1b2229'); rect(g, 58, 78, 12, 24, '#0f1519'); rect(g, 60, 72, 8, 3, '#d9a657');
    const r = rng(6); for (let i = 0; i < 70; i++) { const x = 6 + r() * 114, y = 76 + r() * 24; if ((x < 50 || x > 78) && g.getImageData(x | 0, y | 0, 1, 1).data[3]) rect(g, x, y, 3, 1, r() < 0.5 ? '#3f6e63' : '#58907f'); }
  });
  const tiangKapal = make(16, 60, g => { rect(g, 4, 0, 8, 58, '#6d4e38'); rect(g, 4, 0, 2, 58, '#94704e'); rect(g, 10, 0, 2, 58, '#4e3627'); for (const y of [12, 30, 46]) rect(g, 3, y, 10, 3, '#b3924d'); rect(g, 1, 54, 14, 5, '#4c5560'); rect(g, 1, 54, 14, 1, '#8a96a1'); });
  const petiKemas = make(20, 20, g => { rect(g, 0, 0, 20, 20, '#8a6844'); rect(g, 0, 0, 20, 6, '#a98559'); rect(g, 0, 6, 20, 1, '#5a432d'); for (let i = 0; i < 12; i++) rect(g, 3 + i, 7 + i, 2, 1, '#6b4f35'); rect(g, 0, 7, 2, 13, '#6b4f35'); rect(g, 18, 7, 2, 13, '#6b4f35'); rect(g, 0, 18, 20, 2, '#6b4f35'); });
  const pintuKayu = make(32, 34, g => { rect(g, 0, 0, 32, 34, '#6d4e38'); for (let x = 0; x < 32; x += 6) rect(g, x, 0, 1, 34, '#4e3627'); for (const y of [5, 25]) { rect(g, 0, y, 32, 4, '#4c5560'); rect(g, 0, y, 32, 1, '#8a96a1'); } rect(g, 15, 0, 2, 34, '#2b1a17'); disc(g, 11, 17, 2, 2, '#d9a657'); disc(g, 21, 17, 2, 2, '#d9a657'); });
  const lonceng = make(18, 32, g => { rect(g, 1, 0, 2, 32, '#6d4e38'); rect(g, 15, 0, 2, 32, '#6d4e38'); rect(g, 0, 0, 18, 3, '#94704e'); rect(g, 8, 3, 2, 3, '#4c5560'); rect(g, 6, 6, 6, 3, '#e3b34f'); rect(g, 5, 9, 8, 7, '#c9952f'); rect(g, 5, 9, 2, 7, '#f2d68a'); rect(g, 3, 16, 12, 2, '#e3b34f'); disc(g, 9, 19, 1, 1, '#8f6430'); });
  const kemudi = make(26, 32, g => {
    rect(g, 10, 16, 6, 16, '#6d4e38'); rect(g, 6, 29, 14, 3, '#4e3627');
    for (let a = 0; a < 6.28; a += 0.78) for (let i = 3; i < 13; i++) rect(g, 13 + Math.cos(a) * i, 12 + Math.sin(a) * i, 2, 2, '#94704e');
    for (let a = 0; a < 6.28; a += 0.1) rect(g, 13 + Math.cos(a) * 8, 12 + Math.sin(a) * 8, 2, 2, '#b98052'); disc(g, 13, 12, 2, 2, '#e3b34f');
  });
  const meriamKanan = make(30, 20, g => { rect(g, 8, 4, 21, 8, '#39424c'); rect(g, 8, 4, 21, 2, '#6a7580'); rect(g, 26, 3, 3, 10, '#4c5560'); disc(g, 8, 8, 5, 5, '#39424c'); rect(g, 3, 11, 18, 5, '#7d4a2b'); disc(g, 6, 16, 3, 3, '#5a3521'); disc(g, 17, 16, 3, 3, '#5a3521'); rect(g, 6, 1, 1, 3, '#d9b56a'); });
  const jangkar = make(18, 20, g => { rect(g, 8, 4, 3, 14, '#8a96a1'); disc(g, 9, 3, 3, 3, '#8a96a1'); disc(g, 9, 3, 1, 1, '#2b3138'); rect(g, 4, 7, 11, 2, '#8a96a1'); rect(g, 2, 12, 2, 4, '#8a96a1'); rect(g, 15, 12, 2, 4, '#8a96a1'); rect(g, 3, 15, 13, 3, '#6a7580'); });
  const kerang = buka => make(14, 12, g => { disc(g, 6, 8, 6, 3, '#d9a5b0'); for (let x = 1; x < 13; x += 3) rect(g, x, 7, 1, 4, '#b57a88'); if (buka) { rect(g, 1, 0, 12, 3, '#efc9d0'); rect(g, 1, 4, 12, 3, '#6b3f4a'); } else disc(g, 6, 5, 6, 4, '#efc9d0'); if (!buka) { rect(g, 5, 3, 3, 3, '#ffffff'); rect(g, 6, 5, 2, 1, '#c5dbe4'); } });

  const kepiting = [0, 1].map(f => make(24, 16, g => {
    for (const x of [2, 5]) { rect(g, x, 10 + (f ? 1 : 0), 4, 1, '#a8361a'); rect(g, x, 11 + (f ? 1 : 0), 1, 3, '#a8361a'); rect(g, 20 - x, 10 + (f ? 0 : 1), 4, 1, '#a8361a'); rect(g, 23 - x, 11 + (f ? 0 : 1), 1, 3, '#a8361a'); }
    disc(g, 12, 9, 8, 5, '#d8532f'); disc(g, 11, 7, 5, 2, '#ef7f4f'); rect(g, 8, 12, 8, 1, '#f3c9a0');
    disc(g, 2, 4 + f, 2, 3, '#d8532f'); disc(g, 21, 5 - f, 2, 3, '#d8532f'); rect(g, 2, 1 + f, 1, 3, OUTLINE); rect(g, 21, 2 - f, 1, 3, OUTLINE);
    for (const x of [9, 14]) { rect(g, x, 1, 1, 4, '#a8361a'); rect(g, x - 1, 0, 3, 2, '#fff6dd'); rect(g, x, 0, 1, 2, OUTLINE); }
  }));

  const nakhodaGambar = (f, lemas) => make(66, 66, g => {
    const K = '#8593a0', D = '#5d6873', L = '#a9b3bb', a = f ? 2 : 0;
    rect(g, 21, 48, 10, 15 - a, D); rect(g, 35, 48, 10, 13 + a, D); rect(g, 18, 59 - a, 13, 5, '#39424c'); rect(g, 35, 57 + a, 13, 5, '#39424c');
    // jubah
    for (let y = 0; y < 26; y++) { const w = 30 + Math.round(y * 0.5); rect(g, 33 - w / 2, 28 + y, w, 1, '#3f5563'); }
    rect(g, 26, 29, 14, 24, K); rect(g, 26, 29, 3, 24, '#c9a65a'); rect(g, 37, 29, 3, 24, '#c9a65a'); rect(g, 24, 44, 18, 4, '#39424c'); rect(g, 31, 43, 4, 6, '#e3b34f');
    // batu pamor di dada
    disc(g, 33, 36, 3, 3, lemas ? '#5d6873' : '#4fd0d8'); if (!lemas) rect(g, 32, 34, 2, 2, '#dffcff');
    const l = f ? 2 : 0;
    rect(g, 11, 30, 9, 19 + l, '#3f5563'); rect(g, 46, 30, 9, 21 - l, '#3f5563'); rect(g, 10, 29, 11, 4, '#c9a65a'); rect(g, 45, 29, 11, 4, '#c9a65a');
    disc(g, 15, 51 + l, 4, 3, K); disc(g, 50, 53 - l, 4, 3, K);
    // kepala, janggut, topi
    disc(g, 33, 19, 11, 10, K); disc(g, 30, 16, 6, 4, L); for (let i = 0; i < 9; i++) rect(g, 24 + i * 2, 24, 2, 5 + (i * 3 + f) % 4, D); rect(g, 27, 24, 13, 2, D);
    if (lemas) { rect(g, 26, 18, 5, 1, OUTLINE); rect(g, 36, 18, 5, 1, OUTLINE); } else for (const x of [26, 36]) { rect(g, x, 16, 5, 4, '#1d232a'); rect(g, x + 1, 17, 3, 2, '#8ff0ee'); }
    disc(g, 33, 21, 2, 2, D); rect(g, 29, 25, 9, 2, '#1d232a');
    for (let y = 0; y < 9; y++) { const w = 16 + y * 3; rect(g, 33 - w / 2, 2 + y, w, 1, '#2b3844'); } rect(g, 13, 10, 40, 3, '#2b3844'); rect(g, 13, 12, 40, 1, '#c9a65a'); rect(g, 30, 4, 6, 5, '#d9cdb0'); rect(g, 31, 5, 1, 2, OUTLINE); rect(g, 34, 5, 1, 2, OUTLINE);
    for (const [x, y] of [[28, 33], [29, 34], [30, 40], [36, 30], [50, 38], [13, 40], [39, 21], [40, 22]]) rect(g, x, y, 1, 3, '#39424c');
  });
  const nakhoda = { jalan: [nakhodaGambar(0), nakhodaGambar(1)], lemas: nakhodaGambar(0, true) };

  // ---------- GUNUNG & KAWAH ----------
  const pinus = make(34, 58, g => {
    const r = rng(8); rect(g, 15, 44, 5, 13, '#5f4230'); rect(g, 15, 44, 1, 13, '#87614a');
    for (const [y0, y1, w] of [[28, 48, 32], [16, 34, 26], [3, 21, 18]]) for (let y = y0; y < y1; y++) {
      const t = (y - y0) / (y1 - y0), l = Math.max(1, Math.round(w * t)) + (y % 3 === 2 ? 2 : 0), x = 17 - (l >> 1);
      rect(g, x, y, l, 1, t > 0.82 ? '#1d4038' : '#2c5a49'); rect(g, x, y, Math.ceil(l * 0.35), 1, t > 0.82 ? '#2c5a49' : '#3d7257');
      if (r() < 0.6) rect(g, x + r() * l * 0.7, y, 3, 1, '#5b9268');
    }
  });
  const teh = make(38, 14, g => { leaves(g, [[7, 7, 7, 5], [19, 6, 8, 5], [30, 7, 7, 5]], ['#2f5a35', '#417a3e', '#5a9a48', '#93c25e'], rng(14)); });
  const menhir = make(24, 42, g => {
    for (let y = 0; y < 41; y++) { const w = (y < 4 ? 11 + y * 2 : 19) + Math.round(Math.sin(y / 5) * 1.5) + (y >> 4); rect(g, 12 - w / 2, y, w, 1, '#80858a'); rect(g, 12 - w / 2, y, 5, 1, '#a3a8aa'); rect(g, 12 + w / 2 - 5, y, 5, 1, '#5f656c'); }
    for (let a = 0; a < 11; a += 0.25) rect(g, 12 + Math.cos(a) * a * 0.5, 16 + Math.sin(a) * a * 0.5, 1, 1, '#4f555c'); for (const y of [26, 30]) for (let x = 7; x < 17; x++) rect(g, x, y + Math.round(Math.sin(x * 1.2)), 1, 1, '#4f555c');
    for (const [x, y] of [[3, 34], [6, 37], [17, 33], [14, 38]]) rect(g, x, y, 4, 2, '#5f8a5a');
  });
  const guaKawah = make(150, 82, g => {
    // perahu raksasa yang terbalik, sudah menjadi gunung batu
    for (let y = 0; y < 82; y++) { const w = Math.round(146 * Math.sqrt(Math.min(1, (y + 5) / 62))); rect(g, 75 - w / 2, y, w, 1, y % 9 === 8 ? '#4f4a4d' : y % 9 === 0 ? '#8d8380' : '#6d6566'); }
    const r = rng(20);
    for (let i = 0; i < 90; i++) { const y = 6 + r() * 72, w = 140 * Math.sqrt(Math.min(1, (y + 5) / 62)); rect(g, 75 + (r() - 0.5) * w * 0.94, y, 1 + r() * 5, 1, r() < 0.5 ? '#4f4a4d' : '#8d8380'); }
    rect(g, 66, 0, 18, 3, '#a79a93'); rect(g, 73, 0, 4, 44, '#7d7371');
    for (let i = 0; i < 16; i++) rect(g, 8 + r() * 130, 60 + r() * 18, 6, 2, '#587a55');
    disc(g, 75, 62, 21, 22, '#3a3134'); rect(g, 54, 62, 43, 20, '#3a3134'); disc(g, 75, 64, 16, 17, '#8a3018'); rect(g, 59, 64, 33, 18, '#8a3018'); disc(g, 75, 68, 12, 13, '#3d1512'); rect(g, 63, 68, 25, 14, '#3d1512');
    for (const x of [52, 96]) { rect(g, x, 44, 5, 38, '#8d8380'); rect(g, x, 44, 1, 38, '#b5aaa2'); }
  });
  const tumang = make(26, 24, g => {
    const K = '#8f959b', D = '#666d75', L = '#b9bfc2';
    rect(g, 1, 19, 24, 4, D); rect(g, 1, 19, 24, 1, K);
    rect(g, 7, 9, 12, 10, K); rect(g, 7, 9, 12, 2, L); rect(g, 7, 17, 4, 3, K); rect(g, 15, 17, 4, 3, K); rect(g, 19, 7, 2, 7, K);
    rect(g, 2, 3, 9, 8, K); rect(g, 2, 3, 9, 2, L); rect(g, 0, 7, 4, 3, K); rect(g, 3, 0, 2, 4, D); rect(g, 8, 0, 2, 4, D); rect(g, 4, 6, 1, 1, OUTLINE); rect(g, 0, 7, 1, 1, OUTLINE); rect(g, 6, 11, 6, 2, '#c8433a');
  });
  const edelweis = ada => make(14, 14, g => { for (const [x, y] of [[4, 8], [7, 6], [10, 9]]) rect(g, x, y, 1, 14 - y, '#6f8f68'); rect(g, 2, 11, 3, 1, '#8fae84'); rect(g, 8, 11, 4, 1, '#8fae84'); if (ada) for (const [x, y] of [[4, 6], [8, 3], [11, 7]]) { rect(g, x - 2, y, 5, 1, '#fffaf0'); rect(g, x, y - 2, 1, 5, '#fffaf0'); rect(g, x - 1, y - 1, 3, 3, '#efe6d2'); rect(g, x, y, 1, 1, '#e3b34f'); } });
  const cermin = arah => make(18, 28, g => {
    rect(g, 8, 18, 3, 8, '#8f6430'); rect(g, 4, 25, 11, 3, '#6d4229'); disc(g, 9, 9, 8, 8, '#c9952f'); disc(g, 9, 9, 6, 6, '#8fd0d2');
    for (let i = -4; i <= 4; i++) rect(g, 9 + i, 9 - i * arah, 2, 2, '#ffffff'); rect(g, 8, 0, 3, 1, '#f2d68a');
  });
  const tuas = on => make(18, 18, g => { rect(g, 1, 12, 16, 6, '#5f5558'); rect(g, 1, 12, 16, 1, '#8d8380'); for (let i = 0; i < 9; i++) rect(g, 9 + (on ? i * 0.7 : -i * 0.7), 12 - i, 2, 2, '#b98052'); disc(g, on ? 15 : 3, 3, 2, 2, on ? '#7fd06a' : '#d8432f'); });
  const suryaPintu = make(32, 36, g => { rect(g, 0, 0, 32, 36, '#5f5558'); rect(g, 0, 0, 32, 2, '#8d8380'); rect(g, 0, 33, 32, 3, '#3a3134'); for (let a = 0; a < 6.28; a += 0.52) for (let i = 8; i < 13; i++) rect(g, 16 + Math.cos(a) * i, 17 + Math.sin(a) * i, 2, 2, '#c9952f'); disc(g, 16, 17, 6, 6, '#e3b34f'); disc(g, 16, 17, 3, 3, '#8f6430'); });
  const pintuLava = make(32, 34, g => { rect(g, 0, 0, 32, 34, '#4b4145'); rect(g, 0, 0, 32, 2, '#7d7371'); for (const x of [4, 12, 20, 28]) { rect(g, x - 1, 3, 3, 31, '#2c2528'); rect(g, x, 3, 1, 31, '#d8582a'); } rect(g, 0, 15, 32, 4, '#7d7371'); });

  const lutung = [0, 1].map(f => make(20, 22, g => {
    const K = '#4a4450', L = '#6d6675';
    for (let i = 0; i < 9; i++) rect(g, 1 + Math.sin(i / 2 + f) * 1.5, 6 + i, 2, 2, K);
    rect(g, 6, 9, 9, 8, K); rect(g, 7, 10, 3, 6, L); rect(g, 5, 16, 4, 4 + f, K); rect(g, 12, 17 - f, 4, 4, K); rect(g, 13, 9 - f * 3, 5, 3, K); rect(g, 4, 11, 3, 6, K);
    disc(g, 10, 5, 5, 5, K); rect(g, 7, 0, 6, 2, L); rect(g, 8, 4, 6, 4, '#d9b08a'); rect(g, 9, 4, 1, 2, OUTLINE); rect(g, 12, 4, 1, 2, OUTLINE); rect(g, 10, 7, 3, 1, '#8f5a42');
  }));
  const banaspati = [0, 1].map(f => make(24, 28, g => {
    disc(g, 12, 17, 10, 9, '#c2401c'); for (const [x, h] of [[4, 7], [8, 13], [12, 16], [16, 12], [20, 6]]) for (let i = 0; i < h; i++) rect(g, x - 2 + Math.sin(i / 2 + f * 2) * 1.6, 13 - i, Math.max(1, 5 - i * 0.35), 1, i > h * 0.6 ? '#ffb03b' : '#e2581f');
    disc(g, 12, 18, 7, 7, '#ef7a2a'); disc(g, 12, 19, 5, 5, '#ffc04a');
    for (const x of [7, 14]) { rect(g, x, 15, 4, 4, '#3d1512'); rect(g, x + 1, 16, 2, 2, '#fff6dd'); } rect(g, 7, 21, 11, 4, '#3d1512'); for (const x of [8, 11, 14]) rect(g, x, 21, 2, 2, '#fff6dd');
  }));

  const penjagaGambar = (f, lemas) => make(66, 66, g => {
    const K = '#5a4a4c', D = '#3f3337', L = '#7d6a69', A = lemas ? '#8a5a4a' : '#ff8a2f', B = lemas ? '#6d4a42' : '#ffd766', a = f ? 2 : 0, l = f ? 2 : 0;
    // rambut panjang
    rect(g, 20, 10, 27, 24, '#1f161c');
    rect(g, 20, 48, 11, 15 - a, D); rect(g, 35, 48, 11, 13 + a, D); rect(g, 17, 59 - a, 14, 5, K); rect(g, 35, 57 + a, 14, 5, K);
    for (let y = 0; y < 24; y++) { const w = 36 - Math.round(y * 0.5); rect(g, 33 - w / 2, 27 + y, w, 1, K); rect(g, 33 - w / 2, 27 + y, 5, 1, L); }
    // kain dan sabuk
    rect(g, 21, 45, 24, 12, '#7a2f2a'); for (let x = 22; x < 45; x += 5) { rect(g, x, 49, 2, 2, '#d9a657'); rect(g, x + 2, 53, 2, 2, '#d9a657'); } rect(g, 20, 44, 26, 3, '#d9a657');
    // lengan
    rect(g, 8, 28, 10, 20 + l, K); rect(g, 8, 28, 3, 20 + l, L); rect(g, 48, 28, 10, 22 - l, K); rect(g, 7, 34, 12, 3, '#d9a657'); rect(g, 47, 34, 12, 3, '#d9a657');
    disc(g, 12, 51 + l, 6, 5, L); disc(g, 53, 53 - l, 6, 5, L);
    // retakan berpijar
    for (const [x, y, w, h] of [[24, 32, 1, 6], [25, 37, 5, 1], [30, 38, 1, 4], [41, 30, 1, 5], [37, 35, 4, 1], [12, 40, 1, 7], [52, 41, 1, 7], [22, 51, 1, 8], [42, 52, 1, 7], [10, 50, 5, 1], [51, 52, 5, 1]]) rect(g, x, y, w, h, A);
    disc(g, 33, 33, 3, 3, A); rect(g, 32, 31, 2, 3, B);
    // kepala dengan iket
    disc(g, 33, 17, 10, 10, K); disc(g, 30, 15, 5, 4, L);
    if (lemas) { rect(g, 26, 17, 5, 1, OUTLINE); rect(g, 36, 17, 5, 1, OUTLINE); } else for (const x of [26, 36]) { rect(g, x, 15, 5, 4, '#1f1417'); rect(g, x + 1, 16, 3, 2, B); }
    rect(g, 31, 19, 4, 3, D); rect(g, 28, 24, 11, 2, '#1f1417'); if (!lemas) { rect(g, 24, 13, 7, 2, D); rect(g, 36, 13, 7, 2, D); }
    rect(g, 22, 6, 23, 6, '#7a2f2a'); rect(g, 24, 3, 18, 4, '#7a2f2a'); rect(g, 22, 10, 23, 2, '#d9a657'); rect(g, 44, 7, 6, 3, '#7a2f2a'); rect(g, 47, 9, 3, 6, '#7a2f2a');
  });
  const penjaga = { jalan: [penjagaGambar(0), penjagaGambar(1)], lemas: penjagaGambar(0, true) };

  // ---------- KOTARAJA ----------
  const gerbangIstana = make(160, 104, g => {
    const atap = (cx, y0, h, w0, w1) => { for (let y = 0; y < h; y++) { const w = Math.round(w0 + (w1 - w0) * Math.pow(y / h, 1.5)); rect(g, cx - w / 2, y0 + y, w, 1, y % 4 === 3 ? '#6b2430' : '#94343c'); for (let x = 0; x < w; x += 6) rect(g, cx - w / 2 + x + (y >> 2) % 2 * 3, y0 + y, 1, 1, '#6b2430'); } rect(g, cx - w1 / 2, y0 + h - 1, w1, 2, '#e3b34f'); };
    rect(g, 0, 50, 160, 54, '#b0614a'); for (let y = 54; y < 100; y += 5) { rect(g, 0, y, 160, 1, '#8c4637'); for (let x = (y / 5 | 0) % 2 * 5; x < 160; x += 10) rect(g, x, y - 4, 1, 4, '#8c4637'); }
    rect(g, 0, 48, 160, 4, '#e3b34f'); rect(g, 0, 98, 160, 6, '#8f8a82'); rect(g, 0, 98, 160, 1, '#b5afa4');
    rect(g, 42, 34, 76, 70, '#7d4a2b'); for (const x of [42, 56, 98, 112]) { rect(g, x, 34, 6, 66, '#c8372d'); rect(g, x, 34, 2, 66, '#e25a4a'); rect(g, x, 60, 6, 3, '#e3b34f'); rect(g, x, 94, 6, 6, '#e3b34f'); }
    atap(80, 20, 18, 60, 104); atap(80, 4, 18, 26, 66); rect(g, 77, 0, 6, 6, '#ffd766'); rect(g, 79, 0, 2, 2, '#fff6dd');
    rect(g, 64, 56, 32, 48, '#4a2a1b'); for (const x of [66, 81]) { rect(g, x, 58, 13, 46, '#a56a3e'); rect(g, x, 58, 13, 1, '#d09a62'); disc(g, x + 6, 74, 4, 5, '#e3b34f'); disc(g, x + 6, 74, 2, 3, '#94343c'); rect(g, x + 2, 90, 9, 2, '#e3b34f'); }
    for (const x of [18, 136]) { rect(g, x, 64, 8, 20, '#e3b34f'); rect(g, x + 1, 66, 6, 14, '#94343c'); rect(g, x + 2, 84, 1, 5, '#e3b34f'); rect(g, x + 5, 84, 1, 5, '#e3b34f'); }
  });
  const tembok = make(48, 46, g => { rect(g, 0, 6, 48, 40, '#b0614a'); for (let y = 10; y < 42; y += 5) { rect(g, 0, y, 48, 1, '#8c4637'); for (let x = (y / 5 | 0) % 2 * 5; x < 48; x += 10) rect(g, x, y - 4, 1, 4, '#8c4637'); } rect(g, 0, 4, 48, 4, '#d9cdb0'); rect(g, 0, 41, 48, 5, '#8f8a82'); for (const x of [4, 20, 36]) { rect(g, x, 0, 8, 5, '#d9cdb0'); rect(g, x + 2, 0, 4, 2, '#f3ecd8'); } });
  const candiKecil = make(38, 58, g => {
    const K = '#7a766c', L = '#9d978a', D = '#575349';
    for (const [y, h, w] of [[50, 8, 38], [42, 8, 32], [24, 18, 24], [18, 6, 28], [12, 6, 20], [7, 5, 12], [2, 5, 6]]) { rect(g, 19 - w / 2, y, w, h, K); rect(g, 19 - w / 2, y, w, 1, L); rect(g, 19 - w / 2, y + h - 1, w, 1, D); rect(g, 19 - w / 2, y, 2, h, L); }
    rect(g, 18, 0, 2, 3, L); rect(g, 14, 28, 10, 14, D); rect(g, 15, 30, 8, 12, '#2c2a26'); for (const x of [5, 13, 22, 30]) rect(g, x, 52, 3, 3, D);
    for (const [x, y] of [[8, 45], [26, 20], [10, 26], [28, 53]]) rect(g, x, y, 4, 2, '#5f7a4c');
  });
  const kelir = make(64, 44, g => { rect(g, 0, 0, 64, 44, '#6d4229'); rect(g, 3, 3, 58, 30, '#fff0c4'); disc(g, 32, 16, 13, 11, '#ffe08a'); rect(g, 0, 33, 64, 11, '#8a1f2a'); rect(g, 0, 33, 64, 2, '#e3b34f');
    for (const [x, d] of [[18, 1], [44, -1]]) { rect(g, x, 12, 4, 14, '#2b1a17'); disc(g, x + 2, 9, 3, 3, '#2b1a17'); rect(g, x + 2 + d * 3, 8, 3, 1, '#2b1a17'); for (let i = 0; i < 9; i++) rect(g, x + 2 + d * i, 14 + (i > 4 ? 8 - i : i), 1, 1, '#2b1a17'); rect(g, x - 1, 25, 6, 5, '#2b1a17'); }
    for (let y = 0; y < 22; y++) rect(g, 32 - (11 - Math.abs(y - 12) * 0.6) / 2, 8 + y, 11 - Math.abs(y - 12) * 0.6, 1, '#7d5233'); });
  const pilarIstana = make(16, 52, g => { rect(g, 2, 4, 12, 44, '#a02f2a'); rect(g, 2, 4, 3, 44, '#cf5044'); rect(g, 11, 4, 3, 44, '#701e1d'); for (const y of [0, 24, 44]) { rect(g, 0, y, 16, 5, '#e3b34f'); rect(g, 0, y, 16, 1, '#ffe9a8'); } rect(g, 0, 48, 16, 4, '#5f5a66'); });
  const mejaUkir = make(50, 26, g => { rect(g, 0, 4, 50, 8, '#a56a3e'); rect(g, 0, 4, 50, 1, '#d09a62'); rect(g, 2, 12, 46, 12, '#6d4229'); for (let x = 6; x < 46; x += 8) { rect(g, x, 15, 5, 6, '#e3b34f'); rect(g, x + 1, 16, 3, 4, '#8a1f2a'); } disc(g, 25, 3, 5, 3, '#3b8596'); rect(g, 12, 1, 6, 4, '#e3b34f'); });
  const guci = make(22, 30, g => { disc(g, 11, 17, 10, 11, '#d9dfe2'); rect(g, 6, 2, 11, 6, '#d9dfe2'); rect(g, 4, 0, 15, 3, '#f7fafa'); for (let x = 2; x < 21; x += 3) { rect(g, x, 15 + (x % 2) * 2, 2, 2, '#2f6d9c'); rect(g, x, 20, 2, 1, '#2f6d9c'); } rect(g, 5, 27, 13, 3, '#8a95a0'); rect(g, 4, 11, 2, 8, '#ffffff'); });
  const pintuIstana = make(32, 36, g => { rect(g, 0, 0, 32, 36, '#701e1d'); for (const x of [1, 17]) { rect(g, x, 2, 14, 34, '#a02f2a'); rect(g, x, 2, 14, 1, '#cf5044'); disc(g, x + 7, 15, 4, 6, '#e3b34f'); disc(g, x + 7, 15, 2, 4, '#a02f2a'); rect(g, x + 2, 29, 10, 2, '#e3b34f'); } rect(g, 0, 0, 32, 3, '#e3b34f'); });
  const cerminJiwa = make(26, 44, g => { rect(g, 1, 4, 24, 36, '#e3b34f'); disc(g, 13, 5, 7, 5, '#e3b34f'); rect(g, 4, 8, 18, 28, '#2b2447'); for (let i = 0; i < 12; i++) rect(g, 7 + i * 0.7, 28 - i * 1.5, 3, 1, '#8f7fd0'); rect(g, 3, 40, 5, 4, '#a5741d'); rect(g, 18, 40, 5, 4, '#a5741d'); });
  const wayang = ada => make(14, 20, g => { if (!ada) { rect(g, 3, 17, 9, 2, '#8d7a5c'); return; } rect(g, 7, 10, 1, 10, '#d9cdb0'); rect(g, 4, 8, 6, 8, '#a02f2a'); rect(g, 3, 14, 8, 2, '#e3b34f'); disc(g, 7, 4, 3, 3, '#2b1a17'); rect(g, 10, 4, 3, 1, '#2b1a17'); rect(g, 4, 0, 5, 2, '#e3b34f'); for (let i = 0; i < 5; i++) { rect(g, 9 + i, 9 + i, 1, 2, '#e3b34f'); rect(g, 4 - i, 9 + i, 1, 2, '#e3b34f'); } });

  const durgaGambar = (f, lemas) => make(66, 66, g => {
    const J = '#2a2338', L = '#443a5c', D = '#191424', E = '#b58ad8', a = f ? 1 : 0;
    // jubah lebar
    for (let y = 0; y < 36; y++) { const w = 22 + Math.round(y * 0.75) + (y > 30 ? (f ? 2 : 0) : 0); rect(g, 33 - w / 2, 27 + y, w, 1, J); rect(g, 33 - w / 2, 27 + y, 4, 1, L); rect(g, 33 + w / 2 - 4, 27 + y, 4, 1, D); }
    for (let x = 10; x < 57; x += 6) rect(g, x + a, 62, 3, 3, J);
    rect(g, 30, 28, 7, 34, D); rect(g, 29, 28, 1, 34, '#c9a65a'); rect(g, 37, 28, 1, 34, '#c9a65a');
    for (let y = 33; y < 60; y += 8) { rect(g, 31, y, 5, 2, '#c9a65a'); rect(g, 33, y - 1, 1, 4, '#c9a65a'); }
    // lengan terangkat
    const t = lemas ? 14 : 0;
    for (const d of [-1, 1]) { for (let i = 0; i < 13; i++) rect(g, 33 + d * (11 + i) - 3, 30 + t - (lemas ? -i * 0.4 : i * 0.6) + a, 7, 8, d < 0 ? L : J); disc(g, 33 + d * 26, 26 + t * 1.9 + a, 4, 3, '#b88a68'); }
    // kepala
    disc(g, 33, 18, 9, 10, '#b88a68'); rect(g, 25, 12, 3, 12, '#8f6448'); rect(g, 26, 22, 15, 5, '#d8d2c4'); for (let i = 0; i < 11; i++) rect(g, 33 - (11 - i) / 2, 26 + i, 11 - i, 1, '#d8d2c4'); rect(g, 30, 23, 7, 1, '#5a2a2a');
    if (lemas) { rect(g, 27, 17, 4, 1, OUTLINE); rect(g, 35, 17, 4, 1, OUTLINE); } else for (const x of [26, 35]) { rect(g, x, 15, 5, 4, '#1a1016'); rect(g, x + 1, 16, 3, 2, '#ff5a6e'); }
    rect(g, 25, 13, 6, 2, '#d8d2c4'); rect(g, 35, 13, 6, 2, '#d8d2c4'); rect(g, 32, 18, 3, 3, '#8f6448');
    // ikat kepala tinggi
    for (let y = 0; y < 11; y++) { const w = 12 + Math.round(y * 0.9); rect(g, 33 - w / 2, y + 1, w, 1, y % 4 === 3 ? D : J); } rect(g, 22, 10, 23, 3, '#c9a65a'); disc(g, 33, 9, 2, 3, lemas ? '#5a4a6a' : E);
  });
  const durga = { jalan: [durgaGambar(0), durgaGambar(1)], lemas: durgaGambar(0, true) };

  // ---------- BAB 5: DANAU JANJI (2D PIKSEL) ----------
  const rumahBatak = make(74, 66, g => {
    // Tiang panggung kayu
    for (const x of [12, 24, 46, 58]) { rect(g, x, 44, 5, 22, '#6d4229'); rect(g, x, 44, 2, 22, '#96613e'); }
    rect(g, 10, 44, 54, 4, '#4e3222');
    // Dinding ukiran gorga merah-hitam-putih
    rect(g, 12, 28, 50, 17, '#7d4c30');
    rect(g, 12, 28, 50, 4, '#b8322a'); rect(g, 12, 32, 50, 2, '#f0e6d2'); rect(g, 12, 34, 50, 2, '#241f26');
    for (let x = 16; x < 60; x += 8) { rect(g, x, 37, 4, 4, '#b8322a'); rect(g, x + 1, 38, 2, 2, '#f0e6d2'); }
    // Jendela hangat
    rect(g, 20, 35, 6, 6, '#3a2117'); rect(g, 21, 36, 4, 4, '#ffd766');
    rect(g, 48, 35, 6, 6, '#3a2117'); rect(g, 49, 36, 4, 4, '#ffd766');
    // Atap pelana melengkung ijuk gelap khas Rumah Bolon
    for (let y = 0; y < 28; y++) {
      const lengkung = Math.round(Math.pow(Math.max(0, 12 - y), 1.35) * 0.45);
      const x0 = Math.max(2, 16 - Math.round(y * 0.55) - lengkung);
      const x1 = Math.min(72, 58 + Math.round(y * 0.55) + lengkung);
      rect(g, x0, 4 + y, x1 - x0, 1, y % 4 === 0 ? '#2b272e' : y < 8 ? '#4a454f' : '#3a353d');
    }
    // Puncak melengkung kiri & kanan + hiasan ulos
    rect(g, 4, 2, 6, 6, '#2b272e'); rect(g, 64, 2, 6, 6, '#2b272e');
    rect(g, 18, 24, 38, 3, '#b8322a'); rect(g, 20, 25, 34, 1, '#f0e6d2');
  });
  const lumbungBatak = make(54, 54, g => {
    for (const x of [10, 40]) { rect(g, x, 36, 4, 18, '#6d4229'); rect(g, x, 36, 1, 18, '#96613e'); }
    rect(g, 9, 24, 36, 14, '#8c5a36');
    rect(g, 9, 24, 36, 3, '#b8322a'); rect(g, 9, 27, 36, 1, '#f0e6d2');
    rect(g, 23, 30, 8, 7, '#3a2117');
    for (let y = 0; y < 22; y++) {
      const l = Math.round(Math.max(0, 9 - y) * 0.7);
      rect(g, Math.max(2, 12 - Math.round(y * 0.45) - l), 4 + y, Math.min(50, 30 + Math.round(y * 0.9) + l * 2), 1, y % 3 === 0 ? '#2b272e' : '#3f3a44');
    }
  });
  const solu = make(56, 22, g => {
    for (let y = 0; y < 12; y++) {
      const m = y > 6 ? (y - 6) * 3 : 0;
      rect(g, 3 + m, 8 + y, 50 - m * 2, 1, y < 3 ? '#96613e' : '#5e3921');
    }
    rect(g, 1, 5, 5, 5, '#b8322a'); rect(g, 50, 5, 5, 5, '#b8322a');
    rect(g, 14, 10, 28, 2, '#d9b57e'); rect(g, 18, 12, 20, 2, '#f0e6d2');
  });
  const pinusToba = make(34, 52, g => {
    rect(g, 14, 38, 6, 14, '#5e3c28'); rect(g, 15, 38, 2, 14, '#82553a');
    for (const [y, w, h, c1, c2] of [[28, 30, 12, '#2d6152', '#1d4239'], [18, 24, 12, '#3a7865', '#265446'], [9, 18, 11, '#4c9178', '#336b58'], [2, 12, 9, '#64ad8f', '#427d68']]) {
      for (let j = 0; j < h; j++) { const ww = Math.max(2, Math.round(w * (j + 2) / (h + 1))); rect(g, 17 - (ww >> 1), y + j, ww, 1, j > h - 3 ? c2 : c1); }
    }
  });
  const pintuAirGambar = buka => make(30, 32, g => {
    // Tiang batu & kayu pintu air
    rect(g, 1, 2, 6, 30, '#5a636e'); rect(g, 23, 2, 6, 30, '#5a636e');
    rect(g, 0, 0, 30, 5, '#6d4229'); rect(g, 0, 0, 30, 2, '#96613e');
    if (buka) {
      // Pintu terangkat + air mengalir di bawah
      rect(g, 7, 5, 16, 10, '#8a5a36'); rect(g, 7, 9, 16, 2, '#3a2117');
      rect(g, 7, 15, 16, 17, '#3b8da1'); for (let x = 9; x < 22; x += 4) rect(g, x, 17, 2, 12, '#8fe3e8');
      disc(g, 15, 3, 2, 2, '#7fd87a');
    } else {
      // Pintu tertutup rapat
      rect(g, 7, 5, 16, 26, '#7a4d2c');
      for (let y = 9; y < 30; y += 6) rect(g, 7, y, 16, 2, '#4a2b17');
      rect(g, 14, 5, 2, 26, '#3a2117');
      disc(g, 15, 3, 2, 2, '#e8684a');
    }
  });
  const pintuAirTutup = pintuAirGambar(false), pintuAirBuka = pintuAirGambar(true);
  const guaDanau = make(94, 68, g => {
    for (let y = 0; y < 68; y++) {
      const m = Math.max(0, Math.round((24 - y) * 1.1));
      rect(g, m, y, 94 - m * 2, 1, y < 14 ? '#556e7a' : y < 40 ? '#3f5661' : '#2d404a');
    }
    disc(g, 47, 52, 22, 26, '#13212c');
    rect(g, 25, 50, 44, 18, '#13212c');
    // Tirai air berkilau di bibir gua
    for (let x = 28; x < 66; x += 6) rect(g, x, 28, 2, 36, '#5bbad0');
    rect(g, 18, 60, 14, 6, '#3f7854'); rect(g, 62, 58, 16, 6, '#3f7854');
  });
  const sisik = ada => make(16, 16, g => {
    if (!ada) { disc(g, 8, 12, 4, 2, '#4f6d7a'); return; }
    disc(g, 8, 8, 6, 6, '#e3a93a'); disc(g, 8, 7, 4, 4, '#ffe98a'); rect(g, 6, 4, 2, 2, '#ffffff');
  });
  const benang = ada => make(16, 16, g => {
    if (!ada) { rect(g, 4, 12, 8, 2, '#5c4b42'); return; }
    rect(g, 3, 4, 10, 9, '#b8322a'); rect(g, 3, 7, 10, 2, '#f0e6d2'); rect(g, 3, 10, 10, 2, '#241f26');
    rect(g, 5, 2, 6, 2, '#d9a657');
  });
  const silumanIkan = [0, 1].map(f => make(20, 22, g => {
    const y = f ? -2 : 0;
    // Ekor & sirip
    rect(g, 7, 16 + y, 6, 5, '#2b6c85'); rect(g, 4, 18 + y, 4, 3, '#4ea8bd'); rect(g, 12, 18 + y, 4, 3, '#4ea8bd');
    // Badan siluman ikan biru-perak
    disc(g, 10, 11 + y, 7, 7, '#3a8ea6'); disc(g, 10, 10 + y, 5, 5, '#6ec5d6');
    rect(g, 8, 2 + y, 4, 4, '#ffd766');
    rect(g, 6, 8 + y, 2, 2, '#e8ffff'); rect(g, 12, 8 + y, 2, 2, '#e8ffff');
  }));
  const nagaGambar = (f, state) => make(64, 64, g => {
    const lemas = state === 'lemas', raung = state === 'raung', dy = lemas ? 10 : f ? -2 : 0;
    // Tubuh naga air melingkar
    disc(g, 32, 42 + dy, 24, 15, '#1d6978'); disc(g, 32, 40 + dy, 20, 11, '#2f96a6');
    for (let x = 14; x < 50; x += 6) rect(g, x, 34 + dy, 3, 4, '#ffd766');
    // Leher & kepala naga
    rect(g, 24, 16 + dy, 16, 22, '#2a8596'); rect(g, 28, 18 + dy, 8, 20, '#8fe3e8');
    disc(g, 32, 16 + dy, 14, 11, '#267c8c'); disc(g, 32, 15 + dy, 10, 8, '#46b0bf');
    // Tanduk emas & surai air
    rect(g, 18, 4 + dy, 4, 9, '#f2c55c'); rect(g, 42, 4 + dy, 4, 9, '#f2c55c');
    rect(g, 14, 14 + dy, 6, 12, '#7fd8e8'); rect(g, 44, 14 + dy, 6, 12, '#7fd8e8');
    if (lemas) { rect(g, 24, 15 + dy, 5, 2, OUTLINE); rect(g, 35, 15 + dy, 5, 2, OUTLINE); }
    else { rect(g, 24, 13 + dy, 4, 4, '#ffe98a'); rect(g, 36, 13 + dy, 4, 4, '#ffe98a'); }
    if (raung) rect(g, 27, 21 + dy, 10, 5, '#5ad6eb');
  });
  const naga = { jalan: [nagaGambar(0, 'jalan'), nagaGambar(1, 'jalan')], raung: nagaGambar(0, 'raung'), lemas: nagaGambar(0, 'lemas') };

  // ---------- BAB 6: MALAM LEYAK (2D PIKSEL) ----------
  const rumahBali = make(74, 62, g => {
    rect(g, 8, 52, 58, 10, '#7a7570'); rect(g, 8, 52, 58, 2, '#a39d94');
    rect(g, 12, 30, 50, 22, '#b86144'); for (let y = 34; y < 52; y += 5) rect(g, 12, y, 50, 1, '#8c442f');
    rect(g, 30, 34, 14, 18, '#5a321e'); rect(g, 32, 36, 10, 16, '#8a522e'); rect(g, 36, 36, 2, 16, '#d9a657');
    rect(g, 16, 36, 9, 8, '#3a2117'); rect(g, 17, 37, 7, 6, '#ffd766');
    rect(g, 49, 36, 9, 8, '#3a2117'); rect(g, 50, 37, 7, 6, '#ffd766');
    for (let y = 0; y < 28; y++) {
      const w = Math.min(72, 18 + Math.round(y * 2.1));
      rect(g, 37 - (w >> 1), 4 + y, w, 1, y % 4 === 0 ? '#242026' : '#3a343d');
    }
    rect(g, 34, 0, 6, 5, '#e3b34f');
  });
  const candiBentar = kiri => make(34, 64, g => {
    for (let y = 0; y < 64; y++) {
      const w = Math.max(8, Math.round(10 + y * 0.36));
      const x = kiri ? 34 - w : 0;
      rect(g, x, y, w, 1, y % 6 === 0 ? '#8c4637' : '#b86448');
      if (y % 10 === 2) rect(g, x, y, w, 2, '#d9a657');
    }
    rect(g, kiri ? 26 : 0, 0, 8, 64, '#7d3a2c');
  });
  const candiBentarKiri = candiBentar(true), candiBentarKanan = candiBentar(false);
  const meru = make(46, 76, g => {
    rect(g, 8, 62, 30, 14, '#7d7873'); rect(g, 12, 48, 22, 14, '#b86144'); rect(g, 18, 52, 10, 10, '#2b1a17');
    for (const [y, w, h] of [[38, 44, 12], [26, 36, 12], [15, 28, 11], [6, 20, 9]]) {
      for (let j = 0; j < h; j++) { const ww = Math.max(6, Math.round(w * (j + 3) / (h + 2))); rect(g, 23 - (ww >> 1), y + j, ww, 1, j % 3 === 0 ? '#242026' : '#3b3540'); }
      rect(g, 23 - (w >> 1) + 2, y + h - 1, w - 4, 1, '#e3b34f');
    }
    rect(g, 22, 1, 2, 6, '#ffd766');
  });
  const baleKulkul = make(38, 60, g => {
    rect(g, 6, 42, 26, 18, '#b86144'); rect(g, 6, 42, 26, 2, '#e3b34f');
    for (const x of [9, 26]) rect(g, x, 20, 3, 22, '#6b3e26');
    rect(g, 16, 24, 6, 14, '#8a522e'); rect(g, 18, 26, 2, 10, '#3a2117'); // kentongan kayu
    for (let y = 0; y < 18; y++) { const w = 10 + Math.round(y * 1.5); rect(g, 19 - (w >> 1), 3 + y, w, 1, y % 3 === 0 ? '#262229' : '#3f3845'); }
    rect(g, 18, 0, 2, 4, '#ffd766');
  });
  const penjor = make(26, 62, g => {
    rect(g, 10, 14, 3, 48, '#b89452'); rect(g, 11, 8, 5, 7, '#d9b566'); rect(g, 15, 4, 7, 5, '#e8ca7a');
    for (let y = 12; y < 44; y += 6) rect(g, 13, y, 7, 3, y % 12 ? '#f7efe0' : '#f2c55c');
    rect(g, 6, 54, 11, 8, '#7a7570');
  });
  const lenteraBaliGambar = nyala => make(18, 28, g => {
    rect(g, 5, 18, 8, 10, '#78736e'); rect(g, 3, 25, 12, 3, '#57524e');
    rect(g, 4, 8, 10, 10, '#5a5552');
    rect(g, 6, 10, 6, 6, nyala ? '#ffe08a' : '#262129');
    if (nyala) rect(g, 7, 11, 4, 4, '#fffaf0');
    rect(g, 2, 5, 14, 3, '#6b6661'); rect(g, 6, 2, 6, 3, '#8a847d');
  });
  const lenteraBaliMati = lenteraBaliGambar(false), lenteraBaliNyala = lenteraBaliGambar(true);
  const penawar = ada => make(16, 16, g => {
    if (!ada) { rect(g, 5, 12, 6, 2, '#5a504a'); return; }
    disc(g, 8, 9, 5, 5, '#59b86c'); disc(g, 8, 8, 3, 3, '#a8f29e'); rect(g, 7, 2, 2, 4, '#e3b34f');
  });
  const kamboja = ada => make(16, 16, g => {
    if (!ada) { rect(g, 5, 12, 6, 2, '#5e564a'); return; }
    disc(g, 8, 8, 5, 5, '#fffaf0'); disc(g, 8, 8, 2, 2, '#f2c55c');
  });
  const celuluk = [0, 1].map(f => make(20, 24, g => {
    const y = f ? -2 : 0;
    rect(g, 5, 12 + y, 10, 10, '#2a2230'); rect(g, 6, 14 + y, 8, 3, '#f0e6d2');
    disc(g, 10, 8 + y, 7, 6, '#e6dcc8'); rect(g, 4, 2 + y, 12, 3, '#261e2b');
    rect(g, 6, 7 + y, 3, 3, '#ff5a6e'); rect(g, 11, 7 + y, 3, 3, '#ff5a6e');
    rect(g, 7, 11 + y, 6, 2, '#2b1a17');
  }));
  const rangdaGambar = (f, state) => make(64, 66, g => {
    const lemas = state === 'lemas', raung = state === 'raung', dy = lemas ? 8 : f ? -2 : 0;
    // Kain putih & poleng berkibar
    for (let y = 0; y < 30; y++) { const w = 26 + Math.round(y * 0.7); rect(g, 32 - (w >> 1), 32 + y + dy, w, 1, y % 4 < 2 ? '#e8e0d2' : '#2a2430'); }
    // Rambut putih panjang megah
    rect(g, 10, 14 + dy, 12, 34, '#e6e0d4'); rect(g, 42, 14 + dy, 12, 34, '#e6e0d4');
    // Mahkota emas
    rect(g, 20, 4 + dy, 24, 9, '#d9a657'); rect(g, 26, 0 + dy, 12, 6, '#ffd766');
    // Topeng Rangda berwibawa
    disc(g, 32, 20 + dy, 13, 11, '#b8322a'); disc(g, 32, 19 + dy, 10, 8, '#d9483b');
    if (lemas) { rect(g, 24, 18 + dy, 5, 2, OUTLINE); rect(g, 35, 18 + dy, 5, 2, OUTLINE); }
    else { rect(g, 24, 16 + dy, 5, 4, '#ffe98a'); rect(g, 35, 16 + dy, 5, 4, '#ffe98a'); }
    rect(g, 26, 25 + dy, 12, 4, '#fffaf0');
    if (raung) rect(g, 28, 28 + dy, 8, 9, '#c8322b');
  });
  const rangda = { jalan: [rangdaGambar(0, 'jalan'), rangdaGambar(1, 'jalan')], raung: rangdaGambar(0, 'raung'), lemas: rangdaGambar(0, 'lemas') };

  // ---------- BAB 7: PUTRI FAJAR (2D PIKSEL) ----------
  const rumahSasak = make(74, 64, g => {
    rect(g, 8, 54, 58, 10, '#8a7a64');
    rect(g, 14, 38, 46, 18, '#a67b4f'); for (let x = 16; x < 58; x += 5) rect(g, x, 38, 1, 18, '#7a5736');
    rect(g, 31, 42, 12, 14, '#4a2b17'); rect(g, 33, 44, 8, 12, '#7d4a2b');
    // Atap alang-alang tinggi mengerucut khas Bale Tani Sasak
    for (let y = 0; y < 40; y++) {
      const w = Math.min(72, 10 + Math.round(Math.pow(y / 39, 0.85) * 64));
      rect(g, 37 - (w >> 1), 3 + y, w, 1, y % 4 === 0 ? '#8c6d38' : y % 2 ? '#b89452' : '#c9a661');
    }
    rect(g, 35, 0, 4, 4, '#6b4d24');
  });
  const lumbungSasak = make(52, 62, g => {
    for (const x of [11, 37]) rect(g, x, 42, 4, 20, '#6b4226');
    rect(g, 10, 40, 32, 5, '#8a5a36');
    // Atap lengkung kubah tinggi khas Lumbung Sasak
    for (let y = 0; y < 38; y++) {
      const w = Math.round(Math.sin(Math.min(1, y / 30) * Math.PI * 0.65) * 44) + 6;
      rect(g, 26 - (w >> 1), 3 + y, w, 1, y % 4 === 0 ? '#8c6d38' : '#bf9b58');
    }
    rect(g, 21, 22, 10, 12, '#3a2117'); rect(g, 23, 24, 6, 8, '#7d4a2b');
  });
  const perahuCadik = make(62, 26, g => {
    rect(g, 6, 12, 50, 8, '#e8e0d0'); rect(g, 10, 18, 42, 4, '#3a8ea6');
    rect(g, 2, 10, 8, 6, '#c8372d'); rect(g, 52, 10, 8, 6, '#c8372d');
    // Cadik bambu kiri-kanan
    rect(g, 12, 4, 38, 2, '#b89452'); rect(g, 16, 6, 2, 8, '#8a6634'); rect(g, 44, 6, 2, 8, '#8a6634');
    rect(g, 14, 22, 34, 2, '#b89452');
  });
  const batuKarang = make(32, 26, g => {
    disc(g, 16, 16, 14, 9, '#5e6b73'); disc(g, 13, 12, 10, 7, '#7d8c94'); disc(g, 20, 14, 8, 6, '#48545c');
    rect(g, 8, 20, 16, 3, '#3b7d70');
  });
  const alatTenun = make(36, 28, g => {
    for (const x of [4, 30]) rect(g, x, 6, 3, 22, '#6b4226');
    rect(g, 4, 8, 29, 3, '#8a5a36'); rect(g, 4, 22, 29, 3, '#8a5a36');
    rect(g, 9, 11, 18, 11, '#c8372d'); rect(g, 9, 14, 18, 2, '#ffd766'); rect(g, 9, 18, 18, 2, '#2a222b');
  });
  const tandaDamai = ada => make(16, 16, g => {
    if (!ada) { disc(g, 8, 12, 4, 2, '#7a7568'); return; }
    disc(g, 8, 8, 6, 6, '#3a9eb0'); disc(g, 8, 8, 4, 4, '#ffd766'); rect(g, 7, 5, 2, 6, '#fffaf0');
  });
  const songket = ada => make(16, 16, g => {
    if (!ada) { rect(g, 4, 12, 8, 2, '#5c4b42'); return; }
    rect(g, 3, 4, 10, 9, '#c8372d'); rect(g, 3, 6, 10, 2, '#ffd766'); rect(g, 3, 10, 10, 2, '#f7efe0');
  });
  const bajangLaut = [0, 1].map(f => make(20, 24, g => {
    const y = f ? -2 : 0;
    disc(g, 10, 14 + y, 8, 7, '#2d7d8a'); disc(g, 10, 12 + y, 6, 6, '#5cc9d6');
    rect(g, 6, 3 + y, 8, 5, '#e8fafa');
    rect(g, 6, 9 + y, 2, 2, '#ffd766'); rect(g, 12, 9 + y, 2, 2, '#ffd766');
  }));
  const ombakGambar = (f, state) => make(66, 66, g => {
    const lemas = state === 'lemas', raung = state === 'raung', dy = lemas ? 10 : f ? -2 : 0;
    // Gelombang laut berbentuk panglima berbaju zirah karang & ombak
    disc(g, 33, 44 + dy, 26, 16, '#1f6e80'); disc(g, 33, 42 + dy, 22, 12, '#3ba6b8');
    rect(g, 18, 20 + dy, 30, 24, '#2a8599'); rect(g, 22, 22 + dy, 22, 18, '#6fe6f5');
    // Mahkota karang & trisula air
    rect(g, 20, 6 + dy, 26, 8, '#f2c55c'); rect(g, 24, 2 + dy, 4, 6, '#ffe98a'); rect(g, 38, 2 + dy, 4, 6, '#ffe98a');
    disc(g, 33, 18 + dy, 12, 10, '#2c7e91');
    if (lemas) { rect(g, 25, 17 + dy, 5, 2, OUTLINE); rect(g, 36, 17 + dy, 5, 2, OUTLINE); }
    else { rect(g, 25, 15 + dy, 4, 4, '#ffe98a'); rect(g, 37, 15 + dy, 4, 4, '#ffe98a'); }
    if (raung) rect(g, 10, 32 + dy, 46, 6, '#d9ffff');
  });
  const ombak = { jalan: [ombakGambar(0, 'jalan'), ombakGambar(1, 'jalan')], raung: ombakGambar(0, 'raung'), lemas: ombakGambar(0, 'lemas') };

  // ---------- BAB 8: MATAHARI DITELAN (2D PIKSEL) ----------
  const lesung = make(56, 22, g => {
    rect(g, 4, 8, 48, 12, '#7d4a2b'); rect(g, 6, 8, 44, 3, '#a86e42');
    rect(g, 10, 10, 36, 5, '#4a2a18');
    for (const x of [16, 28, 40]) rect(g, x, 0, 2, 13, '#c99552'); // alu penumbuk
  });
  const gongBesar = make(42, 46, g => {
    rect(g, 4, 4, 4, 42, '#6b3a22'); rect(g, 34, 4, 4, 42, '#6b3a22');
    rect(g, 2, 2, 38, 6, '#8f2924'); rect(g, 4, 3, 34, 2, '#ffd766');
    disc(g, 21, 25, 13, 13, '#b88224'); disc(g, 21, 25, 10, 10, '#e3b34f'); disc(g, 21, 25, 4, 4, '#fff0b0');
  });
  const gerbangKala = make(88, 72, g => {
    rect(g, 4, 8, 80, 64, '#474352'); rect(g, 8, 12, 72, 60, '#5a5466');
    rect(g, 24, 34, 40, 38, '#161221');
    // Ukiran kepala Kala emas di ambang atas
    disc(g, 44, 20, 20, 12, '#3d374a'); disc(g, 44, 19, 16, 9, '#d9a657');
    rect(g, 34, 15, 5, 5, '#ff5a3c'); rect(g, 49, 15, 5, 5, '#ff5a3c');
    rect(g, 36, 24, 16, 4, '#fffaf0');
  });
  const tanggaBatu = make(48, 34, g => {
    for (let i = 0; i < 4; i++) {
      rect(g, 2 + i * 2, i * 8, 44 - i * 4, 8, i % 2 ? '#6e7282' : '#858a9c');
      rect(g, 2 + i * 2, i * 8, 44 - i * 4, 2, '#c4c9d9');
    }
    rect(g, 2, 0, 4, 34, '#d9a657'); rect(g, 42, 0, 4, 34, '#d9a657');
  });
  const awan = make(54, 24, g => {
    disc(g, 16, 15, 12, 7, '#5a6380'); disc(g, 36, 15, 13, 7, '#5a6380'); disc(g, 26, 11, 14, 9, '#7a84a3');
    disc(g, 25, 9, 10, 6, '#b0b8d4');
  });
  const lenteraKalaGambar = nyala => make(18, 28, g => {
    rect(g, 5, 18, 8, 10, '#4f4c5c'); rect(g, 3, 25, 12, 3, '#32303d');
    rect(g, 4, 7, 10, 11, '#d9a657');
    rect(g, 6, 9, 6, 7, nyala ? '#ffe88a' : '#1b1826');
    if (nyala) rect(g, 7, 10, 4, 5, '#ffffff');
    rect(g, 3, 4, 12, 3, '#ffd766');
  });
  const lenteraKalaMati = lenteraKalaGambar(false), lenteraKalaNyala = lenteraKalaGambar(true);
  const bayangKala = [0, 1].map(f => make(22, 24, g => {
    const y = f ? -2 : 0;
    disc(g, 11, 13 + y, 8, 8, '#1e182e'); disc(g, 11, 11 + y, 6, 6, '#362a52');
    rect(g, 6, 4 + y, 10, 3, '#f2c55c');
    rect(g, 6, 9 + y, 3, 3, '#ffe08a'); rect(g, 13, 9 + y, 3, 3, '#ffe08a');
  }));
  const kalaGambar = (f, state) => make(68, 68, g => {
    const lemas = state === 'lemas', raung = state === 'raung', dy = lemas ? 8 : f ? -2 : 0;
    // Cincin gerhana emas di belakang Batara Kala
    disc(g, 34, 28 + dy, 30, 26, '#f2c55c'); disc(g, 34, 28 + dy, 25, 22, '#141020');
    // Wajah agung Batara Kala bergaya ukiran candi Nusantara
    disc(g, 34, 30 + dy, 20, 18, '#3d284f'); disc(g, 34, 29 + dy, 16, 15, '#593b73');
    // Mahkota emas bertingkat
    rect(g, 16, 6 + dy, 36, 9, '#d9a657'); rect(g, 24, 1 + dy, 20, 7, '#ffd766');
    // Mata gerhana
    if (lemas) { rect(g, 22, 25 + dy, 7, 2, '#ffe08a'); rect(g, 39, 25 + dy, 7, 2, '#ffe08a'); }
    else { rect(g, 22, 22 + dy, 7, 6, '#ffe98a'); rect(g, 39, 22 + dy, 7, 6, '#ffe98a'); rect(g, 24, 24 + dy, 3, 2, '#b81d18'); rect(g, 41, 24 + dy, 3, 2, '#b81d18'); }
    // Mulut & taring (terbuka lebar saat raung/menelan matahari)
    rect(g, 22, 34 + dy, 24, raung ? 12 : 7, '#1a0c1f');
    if (raung) disc(g, 34, 40 + dy, 6, 5, '#ffd766');
    rect(g, 24, 34 + dy, 3, 5, '#fffaf0'); rect(g, 41, 34 + dy, 3, 5, '#fffaf0');
  });
  const kala = { jalan: [kalaGambar(0, 'jalan'), kalaGambar(1, 'jalan')], raung: kalaGambar(0, 'raung'), lemas: kalaGambar(0, 'lemas') };

  // ---------- ISYARAT LAYAR ----------
  const melati = (penuh, emas) => make(11, 11, g => {
    const a = emas ? '#ffd766' : penuh ? '#fffaf0' : '#5b4a4a', b = penuh ? '#d9cfc0' : '#4a3b3b';
    for (const [x, y] of [[4, 0], [4, 7], [0, 3], [8, 3]]) { rect(g, x, y, 3, 4, a); rect(g, x, y + 3, 3, 1, b); }
    for (const [x, y] of [[2, 2], [7, 2], [2, 7], [7, 7]]) rect(g, x, y, 2, 2, a);
    rect(g, 3, 3, 5, 5, a); rect(g, 4, 4, 3, 3, penuh ? '#f2c55c' : '#4a3b3b');
  });
  const koin = make(7, 7, g => { disc(g, 3, 3, 3, 3, '#e3a93a'); rect(g, 1, 1, 3, 1, '#ffe08a'); rect(g, 3, 2, 1, 3, '#8f5f1c'); });
  const kantong = make(12, 12, g => { disc(g, 6, 7, 5, 4, '#a5603a'); rect(g, 4, 0, 5, 3, '#c98a5b'); rect(g, 3, 3, 7, 1, '#e3b34f'); rect(g, 5, 6, 3, 3, '#e3b34f'); });

  // Helper pewarnaan lintas-browser (pengganti ctx.filter agar cepat & konsisten di semua browser)
  const _cacheWarna = new WeakMap();
  function warnai(img, warna) {
    let peta = _cacheWarna.get(img);
    if (!peta) _cacheWarna.set(img, peta = {});
    if (peta[warna]) return peta[warna];
    const c = canvas(img.width, img.height), g = c.getContext('2d');
    g.drawImage(img, 0, 0);
    g.globalCompositeOperation = 'source-atop';
    g.fillStyle = warna;
    g.fillRect(0, 0, c.width, c.height);
    return peta[warna] = c;
  }
  const _cacheAbu = new WeakMap();
  function abu(img) {
    if (_cacheAbu.has(img)) return _cacheAbu.get(img);
    const c = canvas(img.width, img.height), g = c.getContext('2d');
    g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height), p = d.data;
    for (let i = 0; i < p.length; i += 4) if (p[i + 3]) {
      const v = Math.min(255, Math.round((p[i] * 0.299 + p[i + 1] * 0.587 + p[i + 2] * 0.114) * 1.35 + 22));
      p[i] = p[i + 1] = p[i + 2] = v;
    }
    g.putImageData(d, 0, 0);
    _cacheAbu.set(img, c);
    return c;
  }

  function perbaruiJaka(k) {
    if (!k || typeof SpritesHD === 'undefined') return;
    const O = SpritesHD.KUSTOM_OPSI;
    const f = (kat, id) => O[kat].find(o => o.id === id) || O[kat][0];
    const r = f('rambut', k.rambut), a = f('aksesoris', k.aksesoris), b = f('baju', k.baju), cw = f('celanaWarna', k.celanaWarna), sp = f('sepatu', k.sepatu);
    const head = a.id === 'caping' ? 'caping' : (r.pola === 'sanggul' || a.id === 'pita' || a.id === 'bando') ? 'sanggul' : 'iket';
    chars.jaka = character({
      head,
      colors: {
        h: a.id === 'polos' || head === 'sanggul' ? r.warna : a.warna,
        H: a.id === 'polos' || head === 'sanggul' ? r.warna : a.warna,
        t: b.trim, c: b.c, C: b.g, b: b.trim, k: cw.c, K: cw.g, f: sp.c,
      },
    });
  }

  barang.koin = koin;

  return {
    warnai, abu, perbaruiJaka,
    naga, silumanIkan, sisikAda: sisik(true), sisikAmbil: sisik(false), benangAda: benang(true), benangAmbil: benang(false), pintuAirTutup, pintuAirBuka,
    rangda, celuluk, lenteraBaliMati, lenteraBaliNyala, penawarAda: penawar(true), penawarAmbil: penawar(false), kambojaAda: kamboja(true), kambojaAmbil: kamboja(false),
    ombak, bajangLaut, tandaDamaiAda: tandaDamai(true), tandaDamaiAmbil: tandaDamai(false), songketAda: songket(true), songketAmbil: songket(false),
    kala, bayangKala, lenteraKalaMati, lenteraKalaNyala,
    durga, wayangAda: wayang(true), wayangAmbil: wayang(false), penjaga, lutung, banaspati, edelweisAda: edelweis(true), edelweisPetik: edelweis(false), tuasMati: tuas(false), tuasNyala: tuas(true), cermin: [cermin(1), cermin(-1)],
    buto, keris, bekal, barang, kepiting, nakhoda, jangkar, kerangBuka: kerang(true), kerangTutup: kerang(false),
    pisangBuah: pisangan(true), pisangKosong: pisangan(false), petiBuka: petiGambar(true), petiTutup: petiGambar(false),
    canvas, rng, flip, chars, ayam, tuyul, leak, melati: melati(true), melatiKosong: melati(false), melatiEmas: melati(true, true), koin, kantong,
    obj: {
      rumahBatak, lumbungBatak, solu, pinusToba, pintuAir: pintuAirTutup, guaDanau, sisik: sisik(true), benang: benang(true),
      rumahBali, candiBentarKiri, candiBentarKanan, meru, baleKulkul, penjor, lenteraBali: lenteraBaliMati, penawar: penawar(true), kamboja: kamboja(true),
      rumahSasak, lumbungSasak, perahuCadik, batuKarang, alatTenun, tandaDamai: tandaDamai(true), songket: songket(true),
      lesung, gongBesar, gerbangKala, tanggaBatu, awan, lenteraKala: lenteraKalaMati,
      rumahMerah: joglo('#a8573a', '#7f3b2a', '#c97a52', 1),
      rumahCokelat: joglo('#8a6242', '#64432d', '#ad8159', 2),
      rumahJerami: joglo('#b99a55', '#8e7138', '#dabd78', 3),
      beringin,
      pohonA: pohon(11, ['#2f5a35', '#447a41', '#5b9448', '#83b557']),
      pohonB: pohon(23, ['#3d5f2f', '#5c8238', '#7a9e42', '#a6c05a']),
      pohonC: pohon(31, ['#1c3b33', '#28503c', '#386345', '#557f50']),
      pohonD: pohon(47, ['#24433a', '#335c4a', '#457356', '#669366']),
      semakHutan, candi, arca, pilar, arcaDorong, pintuBatu, altar, prasasti, pancuran, genta, oborCandi, lapak, papanInap, pedati, lapakLaut, perahu, jemuran, gerbangIstana, tembok, candiKecil, kelir, pilarIstana, mejaUkir, guci, pintuIstana, cerminJiwa, wayang: wayang(true), arcaA: chars.wargaA.down[0], arcaB: chars.wargaB.down[0], butoTamu: buto.jalan[0], pinus, teh, menhir, guaKawah, tumang, edelweis: edelweis(true), cermin: cermin(1), tuas: tuas(false), suryaPintu, pintuLava, kabut, nelayanBatu, bakau, kapal, tiangKapal, petiKemas, pintuKayu, lonceng, kemudi,
      meriamKanan, meriamKiri: flip(meriamKanan), mutiara: kerang(false), rumahBiru: joglo('#4a7d8c', '#335c69', '#6fa3ae', 4), pohonPisang: pisangan(true), peti: petiGambar(false),
      kelapa, gapuraKiri, gapuraKanan: flip(gapuraKiri),
      sumur, tungku, paron, gentong, obor, pagar, palang, semak, batu,
    },
  };
})();
