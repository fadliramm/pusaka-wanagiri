// Kompositor peta HD (2x resolusi) memakai tekstur hand-painted asli untuk seluruh 12 peta.
const PetaHD = (() => {
  function bangunTanahDesa() {
    const tGrass = SpritesHD.imgs.tex_grass;
    const tDirt = SpritesHD.imgs.tex_dirt;
    const tBrick = SpritesHD.imgs.tex_brick;
    if (!tGrass || !tDirt || !tBrick) return null;

    const SC = 2, W = Desa.W, H = Desa.H, T = Desa.T * SC;
    const PX = W * T, PY = H * T;
    const c = document.createElement('canvas'); c.width = PX; c.height = PY;
    const g = c.getContext('2d');

    const patGrass = g.createPattern(tGrass, 'repeat');
    const patDirt = g.createPattern(tDirt, 'repeat');
    const patBrick = g.createPattern(tBrick, 'repeat');

    g.fillStyle = patGrass;
    g.fillRect(0, 0, PX, PY);

    const fill = (fn, x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) fn(x, y); };
    const grid = () => Array.from({ length: H }, () => new Uint8Array(W));
    const path = grid(), water = grid(), brick = grid(), sawah = grid();
    const mark = m => (x, y) => { if (y >= 0 && y < H && x >= 0 && x < W) m[y][x] = 1; };
    fill(mark(path), 20, 0, 21, 31);
    fill(mark(path), 4, 17, 42, 18);
    fill(mark(path), 8, 14, 8, 17);
    fill(mark(path), 9, 15, 15, 16);
    fill(mark(path), 26, 11, 26, 12); fill(mark(path), 21, 12, 26, 12);
    fill(mark(path), 9, 25, 9, 26); fill(mark(path), 9, 26, 20, 26);
    fill(mark(path), 26, 26, 26, 27); fill(mark(path), 21, 27, 26, 27);
    fill(mark(path), 13, 8, 13, 9); fill(mark(path), 13, 9, 20, 9);
    fill(mark(brick), 16, 14, 25, 20);
    for (let y = 0; y < H; y++) { const x = 31 + Math.round(Math.sin(y / 5)); fill(mark(water), x, y, x + 2, y); }
    for (const y of [5, 10, 22, 27]) for (const x of [36, 40]) fill(mark(sawah), x, y, x + 2, y + 3);

    const dirtMask = document.createElement('canvas'); dirtMask.width = PX; dirtMask.height = PY;
    const dm = dirtMask.getContext('2d');
    dm.fillStyle = '#000';
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (path[y][x]) {
      dm.beginPath(); dm.arc((x + 0.5) * T, (y + 0.5) * T, T * 0.72, 0, Math.PI * 2); dm.fill();
    }
    const dirtLayer = document.createElement('canvas'); dirtLayer.width = PX; dirtLayer.height = PY;
    const dl = dirtLayer.getContext('2d');
    dl.filter = 'blur(4px)'; dl.drawImage(dirtMask, 0, 0); dl.filter = 'none';
    dl.globalCompositeOperation = 'source-in';
    dl.fillStyle = patDirt; dl.fillRect(0, 0, PX, PY);
    g.save(); g.globalAlpha = 0.22; g.filter = 'blur(5px)'; g.drawImage(dirtMask, 0, 2); g.restore();
    g.drawImage(dirtLayer, 0, 0);

    const bx = 16 * T, by = 14 * T, bw = 10 * T, bh = 7 * T;
    g.fillStyle = '#5c4636';
    g.beginPath(); g.roundRect(bx - 5, by - 5, bw + 10, bh + 10, 10); g.fill();
    g.save();
    g.beginPath(); g.roundRect(bx, by, bw, bh, 6); g.clip();
    g.fillStyle = patBrick; g.fillRect(bx, by, bw, bh);
    g.restore();

    for (const sy of [5, 10, 22, 27]) for (const sx of [36, 40]) {
      const x = sx * T, y = sy * T, w = 3 * T, h = 4 * T;
      g.fillStyle = '#735737'; g.beginPath(); g.roundRect(x - 5, y - 5, w + 10, h + 10, 6); g.fill();
      g.fillStyle = '#9c7b4e'; g.beginPath(); g.roundRect(x - 3, y - 4, w + 6, h + 6, 5); g.fill();
      const wg = g.createLinearGradient(x, y, x, y + h);
      wg.addColorStop(0, '#3e7d82'); wg.addColorStop(0.5, '#4f9694'); wg.addColorStop(1, '#396f75');
      g.fillStyle = wg; g.fillRect(x, y, w, h);
      for (let j = 10; j < h - 4; j += 12) for (let i = 8; i < w - 4; i += 11) {
        g.strokeStyle = '#4e8a32'; g.lineWidth = 2.2;
        g.beginPath(); g.moveTo(x + i, y + j); g.quadraticCurveTo(x + i - 3, y + j - 6, x + i - 5, y + j - 9); g.stroke();
        g.strokeStyle = '#8cc44d'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(x + i + 2, y + j); g.quadraticCurveTo(x + i + 4, y + j - 7, x + i + 7, y + j - 10); g.stroke();
      }
    }

    g.save();
    const traceRiver = extraW => {
      g.beginPath();
      for (let y = -1; y <= H + 1; y++) {
        const cx = (32.5 + Math.sin(y / 5)) * T;
        if (y === -1) g.moveTo(cx, y * T); else g.lineTo(cx, y * T);
      }
      g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = T * 3.1 + extraW;
    };
    traceRiver(18); g.strokeStyle = '#695238'; g.stroke();
    traceRiver(10); g.strokeStyle = '#8a7352'; g.stroke();
    traceRiver(2);  g.strokeStyle = '#255a6e'; g.stroke();
    traceRiver(-10);
    const rGrad = g.createLinearGradient(30 * T, 0, 35 * T, 0);
    rGrad.addColorStop(0, '#2a6b7d'); rGrad.addColorStop(0.5, '#4aa3b0'); rGrad.addColorStop(1, '#265c70');
    g.strokeStyle = rGrad; g.stroke();
    g.strokeStyle = 'rgba(218, 245, 245, 0.35)'; g.lineWidth = 3;
    for (let y = 12; y < PY; y += 26) {
      const cx = (32.5 + Math.sin(y / (5 * T))) * T;
      g.beginPath(); g.moveTo(cx - 24, y); g.quadraticCurveTo(cx, y + 6, cx + 22, y); g.stroke();
    }
    g.restore();

    const jx = 30 * T - 10, jy = 17 * T - 6, jw = 5 * T + 20, jh = 2 * T + 12;
    g.fillStyle = 'rgba(18, 32, 40, 0.42)';
    g.beginPath(); g.roundRect(jx + 6, jy + 12, jw - 12, jh, 8); g.fill();
    for (const ax of [jx - 4, jx + jw - 18]) {
      g.fillStyle = '#73706a'; g.strokeStyle = '#382a20'; g.lineWidth = 3;
      g.beginPath(); g.roundRect(ax, jy - 2, 22, jh + 4, 5); g.fill(); g.stroke();
    }
    g.fillStyle = '#523420'; g.beginPath(); g.roundRect(jx + 10, jy, jw - 20, jh, 4); g.fill();
    for (let x = jx + 14; x < jx + jw - 18; x += 11) {
      const pg = g.createLinearGradient(x, jy, x, jy + jh);
      pg.addColorStop(0, '#c4945e'); pg.addColorStop(0.5, '#a67644'); pg.addColorStop(1, '#7d5430');
      g.fillStyle = pg; g.fillRect(x, jy + 4, 9, jh - 8);
    }
    for (const ry of [jy - 2, jy + jh - 6]) {
      g.fillStyle = '#7a4f2d'; g.strokeStyle = '#382115'; g.lineWidth = 2.5;
      g.beginPath(); g.roundRect(jx + 8, ry, jw - 16, 8, 3); g.fill(); g.stroke();
      for (let x = jx + 14; x <= jx + jw - 18; x += 34) {
        g.fillStyle = '#a87848'; g.fillRect(x - 3, ry - 3, 7, 13); g.strokeRect(x - 3, ry - 3, 7, 13);
      }
    }

    return c;
  }

  // Untuk 11 peta lainnya: haluskan peta 2x + lapisi sapuan kuas hand-painted asli sesuai tema wilayah!
  function bangunTanahUmum(m) {
    const tGrass = SpritesHD.imgs.tex_grass;
    const tDirt = SpritesHD.imgs.tex_dirt;
    const tBrick = SpritesHD.imgs.tex_brick;
    if (!tGrass || !tDirt || !tBrick || !m.gambar) return null;

    const PX = m.PX * 2, PY = m.PY * 2;
    const c = document.createElement('canvas'); c.width = PX; c.height = PY;
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';
    g.drawImage(m.gambar, 0, 0, PX, PY);

    // Pilih sapuan kuas utama yang paling cocok dengan permukaan tiap wilayah
    const texUtama = m.dungeon ? (m.id === 'kapal' || m.id === 'seger' ? tDirt : tBrick)
      : (m.id === 'karang' || m.id === 'bakau' || m.id === 'lereng' || m.id === 'sade' || m.id === 'bukit') ? tDirt
      : (m.id === 'kotaraja' || m.id === 'jalanlangit') ? tBrick : tGrass;

    g.save();
    g.globalCompositeOperation = 'soft-light';
    g.globalAlpha = m.dungeon ? 0.52 : 0.48;
    g.fillStyle = g.createPattern(texUtama, 'repeat');
    g.fillRect(0, 0, PX, PY);

    // Tambahan tekstur halus kedua agar variasi tanah/batu makin kaya
    g.globalCompositeOperation = 'overlay';
    g.globalAlpha = 0.16;
    g.fillStyle = g.createPattern(m.dungeon ? tDirt : tGrass, 'repeat');
    g.fillRect(0, 0, PX, PY);
    g.restore();

    return c;
  }

  function bangunTanah(m) {
    if (!m) return null;
    if (m.id === 'desa') return bangunTanahDesa();
    return bangunTanahUmum(m);
  }

  return { bangunTanah, bangunTanahDesa };
})();
