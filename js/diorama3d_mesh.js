// Pembangun geometri 3D prosedural untuk mode 2.5D Diorama Pusaka Wanagiri.
// Setiap vertex: [x, y, z, nx, ny, nz, r, g, b, sway] (10 float).
const DioramaMesh = (() => {
  const hex = h => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];

  function buatBuilder() {
    const data = [];
    const tri = (ax, ay, az, bx, by, bz, cx, cy, cz, col, swA = 0, swB = swA, swC = swA) => {
      const ux = bx - ax, uy = by - ay, uz = bz - az;
      const vx = cx - ax, vy = cy - ay, vz = cz - az;
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const l = Math.hypot(nx, ny, nz) || 1;
      nx /= l; ny /= l; nz /= l;
      const [r, g, b] = typeof col === 'string' ? hex(col) : col;
      data.push(
        ax, ay, az, nx, ny, nz, r, g, b, swA,
        bx, by, bz, nx, ny, nz, r, g, b, swB,
        cx, cy, cz, nx, ny, nz, r, g, b, swC
      );
    };
    const quad = (a, b, c, d, col, swBot = 0, swTop = swBot) => {
      tri(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2], col, swBot, swBot, swTop);
      tri(a[0], a[1], a[2], c[0], c[1], c[2], d[0], d[1], d[2], col, swBot, swTop, swTop);
    };
    const box = (x, y, z, w, h, d, col, swBot = 0, swTop = swBot, colTop) => {
      const c = typeof col === 'string' ? hex(col) : col;
      const ct = colTop ? (typeof colTop === 'string' ? hex(colTop) : colTop) : [Math.min(1, c[0] * 1.12), Math.min(1, c[1] * 1.12), Math.min(1, c[2] * 1.12)];
      const cs = [c[0] * 0.88, c[1] * 0.88, c[2] * 0.88];
      const hw = w / 2, hd = d / 2, y1 = y + h;
      const x0 = x - hw, x1 = x + hw, z0 = z - hd, z1 = z + hd;
      // Depan (+z), Belakang (-z), Kanan (+x), Kiri (-x), Atas (+y)
      quad([x0, y, z1], [x1, y, z1], [x1, y1, z1], [x0, y1, z1], c, swBot, swTop);
      quad([x1, y, z0], [x0, y, z0], [x0, y1, z0], [x1, y1, z0], cs, swBot, swTop);
      quad([x1, y, z1], [x1, y, z0], [x1, y1, z0], [x1, y1, z1], cs, swBot, swTop);
      quad([x0, y, z0], [x0, y, z1], [x0, y1, z1], [x0, y1, z0], cs, swBot, swTop);
      quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], ct, swTop, swTop);
    };
    // Piramida terpancung (untuk atap Joglo, atap Candi, batang pohon)
    const frustum = (x, y, z, w0, d0, w1, d1, h, col, swBot = 0, swTop = swBot, colTop) => {
      const c = typeof col === 'string' ? hex(col) : col;
      const ct = colTop ? (typeof colTop === 'string' ? hex(colTop) : colTop) : [Math.min(1, c[0] * 1.12), Math.min(1, c[1] * 1.12), Math.min(1, c[2] * 1.12)];
      const cs = [c[0] * 0.9, c[1] * 0.9, c[2] * 0.9];
      const y1 = y + h;
      const ax0 = x - w0 / 2, ax1 = x + w0 / 2, az0 = z - d0 / 2, az1 = z + d0 / 2;
      const bx0 = x - w1 / 2, bx1 = x + w1 / 2, bz0 = z - d1 / 2, bz1 = z + d1 / 2;
      quad([ax0, y, az1], [ax1, y, az1], [bx1, y1, bz1], [bx0, y1, bz1], c, swBot, swTop);
      quad([ax1, y, az0], [ax0, y, az0], [bx0, y1, bz0], [bx1, y1, bz0], cs, swBot, swTop);
      quad([ax1, y, az1], [ax1, y, az0], [bx1, y1, bz0], [bx1, y1, bz1], cs, swBot, swTop);
      quad([ax0, y, az0], [ax0, y, az1], [bx0, y1, bz1], [bx0, y1, bz0], cs, swBot, swTop);
      if (w1 > 0.1 && d1 > 0.1) quad([bx0, y1, bz1], [bx1, y1, bz1], [bx1, y1, bz0], [bx0, y1, bz0], ct, swTop, swTop);
    };
    // Silinder / kerucut poligonal (batang, pilar, tajuk pinus, gentong, guci)
    const cyl = (x, y, z, r0, r1, h, seg, col, swBot = 0, swTop = swBot) => {
      const c = typeof col === 'string' ? hex(col) : col;
      const ct = [Math.min(1, c[0] * 1.12), Math.min(1, c[1] * 1.12), Math.min(1, c[2] * 1.12)];
      const y1 = y + h;
      for (let i = 0; i < seg; i++) {
        const a0 = (i / seg) * Math.PI * 2, a1 = ((i + 1) / seg) * Math.PI * 2;
        const c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
        quad(
          [x + c0 * r0, y, z + s0 * r0], [x + c1 * r0, y, z + s1 * r0],
          [x + c1 * r1, y1, z + s1 * r1], [x + c0 * r1, y1, z + s0 * r1],
          c, swBot, swTop
        );
        if (r1 > 0.2) tri(x, y1, z, x + c1 * r1, y1, z + s1 * r1, x + c0 * r1, y1, z + s0 * r1, ct, swTop, swTop, swTop);
      }
    };
    // Tajuk dedaunan bulat 3D bergaya diorama (2 lapis frustum segi-8)
    const puff3d = (x, y, z, rx, ry, rz, col, colAtas, sw = 1.0) => {
      const c = typeof col === 'string' ? hex(col) : col;
      const ca = colAtas ? (typeof colAtas === 'string' ? hex(colAtas) : colAtas) : [Math.min(1, c[0] * 1.18), Math.min(1, c[1] * 1.18), Math.min(1, c[2] * 1.18)];
      const cb = [c[0] * 0.78, c[1] * 0.78, c[2] * 0.78];
      frustum(x, y, z, rx * 1.1, rz * 1.1, rx * 1.75, rz * 1.75, ry * 0.55, cb, sw * 0.6, sw);
      frustum(x, y + ry * 0.55, z, rx * 1.75, rz * 1.75, rx * 1.35, rz * 1.35, ry * 0.65, c, sw, sw * 1.15);
      frustum(x, y + ry * 1.2, z, rx * 1.35, rz * 1.35, rx * 0.45, rz * 0.45, ry * 0.42, ca, sw * 1.15, sw * 1.3, ca);
    };
    return { data, tri, quad, box, frustum, cyl, puff3d };
  }

  // ---------- MODEL 3D OBJEK NUSANTARA ----------
  function joglo(B, x, z, atap, atapGelap, dinding, kayu) {
    // Pondasi batu
    B.box(x, 0, z - 12, 74, 4, 34, '#7d7a74');
    // Dinding rumah
    B.box(x, 4, z - 13, 66, 20, 28, dinding);
    // Soko guru (tiang sudut)
    for (const sx of [-31, -12, 12, 31]) for (const sz of [1, -26]) B.box(x + sx, 4, z + sz, 3.2, 21, 3.2, kayu);
    // Pintu kayu & ambang
    B.box(x, 4, z + 1.2, 14, 16, 2, '#5a3522');
    B.box(x, 11, z + 2.3, 1.2, 14, 0.8, '#3a2117');
    B.box(x - 2.5, 11, z + 2.3, 1.5, 1.5, 1, '#f2c55c');
    B.box(x + 2.5, 11, z + 2.3, 1.5, 1.5, 1, '#f2c55c');
    // Jendela menyala hangat
    for (const jx of [-21, 21]) {
      B.box(x + jx, 10, z + 1.2, 11, 9, 1.5, '#4e2e1d');
      B.box(x + jx, 11.2, z + 1.8, 8.6, 6.6, 1, '#ffd982');
      B.box(x + jx, 11, z + 2.3, 1.2, 7, 0.6, '#4e2e1d');
      B.box(x + jx, 14, z + 2.3, 9, 1.2, 0.6, '#4e2e1d');
    }
    // Atap Joglo 2 tingkat (teritisan + brunjung)
    B.frustum(x, 23, z - 13, 84, 46, 52, 26, 13, atap, 0, 0, atapGelap);
    B.frustum(x, 36, z - 13, 52, 26, 14, 6, 17, atapGelap, 0, 0, atap);
    // Wuwungan (mahkota bubungan)
    B.box(x, 53, z - 13, 16, 2.5, 5, '#e3b34f');
    B.box(x - 7, 55.5, z - 13, 2, 3, 2, '#ffd766');
    B.box(x + 7, 55.5, z - 13, 2, 3, 2, '#ffd766');
  }

  function tambahObjek3D(B, o, mapId) {
    const cx = o.x + o.img.width / 2;
    const cz = o.base;
    const n = o.name;

    if (n === 'rumahMerah') { joglo(B, cx, cz, '#b2563a', '#8c3d29', '#d8b98a', '#6b3e26'); return true; }
    if (n === 'rumahCokelat') { joglo(B, cx, cz, '#8d6442', '#68462c', '#cfa97a', '#523420'); return true; }
    if (n === 'rumahJerami') { joglo(B, cx, cz, '#c4a356', '#9b7c39', '#d6bc8c', '#6a4b2a'); return true; }
    if (n === 'rumahBiru') { joglo(B, cx, cz, '#4b8091', '#355f6e', '#e3d5b8', '#4f4842'); return true; }

    if (n === 'beringin') {
      B.cyl(cx, 0, cz - 4, 8, 6.5, 22, 8, '#694932');
      // Kain poleng hitam-putih melingkar di batang
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        B.box(cx + Math.cos(a) * 7.6, 5 + (i % 2) * 3.5, cz - 4 + Math.sin(a) * 7.6, 3.5, 3.5, 3.5, i % 2 ? '#f3ecd8' : '#252124');
        B.box(cx + Math.cos(a) * 7.6, 8.5 - (i % 2) * 3.5, cz - 4 + Math.sin(a) * 7.6, 3.5, 3.5, 3.5, i % 2 ? '#252124' : '#f3ecd8');
      }
      // Akar gantung
      for (const [ax, az] of [[-12, 2], [13, 1], [-15, -7], [15, -6]]) B.box(cx + ax, 0, cz + az, 1.8, 22, 1.8, '#5a3d29', 0, 0.4);
      // Tajuk beringin megah berlapis
      B.puff3d(cx, 20, cz - 4, 24, 16, 20, '#3d7039', '#6da64c', 0.9);
      B.puff3d(cx - 14, 18, cz - 2, 14, 11, 13, '#336132', '#5c9142', 1.1);
      B.puff3d(cx + 14, 18, cz - 3, 14, 11, 13, '#336132', '#5c9142', 1.1);
      B.puff3d(cx, 32, cz - 5, 16, 11, 14, '#568d44', '#86bd58', 1.3);
      return true;
    }

    if (n === 'pohonA' || n === 'pohonB' || n === 'pohonC' || n === 'pohonD') {
      const pal = {
        pohonA: ['#5f3f2a', '#3c703b', '#6da44b'],
        pohonB: ['#68462c', '#537d35', '#8ab450'],
        pohonC: ['#40312a', '#244d38', '#42734e'],
        pohonD: ['#47352c', '#2e5745', '#52805b'],
      }[n];
      B.cyl(cx, 0, cz - 2, 3.6, 2.8, 16, 6, pal[0]);
      B.puff3d(cx, 13, cz - 2, 12.5, 11, 11, pal[1], pal[2], 1.1);
      B.puff3d(cx - 5, 17, cz - 1, 7.5, 7, 7, pal[1], pal[2], 1.25);
      B.puff3d(cx + 5, 16, cz - 3, 7.5, 7, 7, pal[1], pal[2], 1.25);
      return true;
    }

    if (n === 'kelapa') {
      for (let i = 0; i < 6; i++) B.cyl(cx + i * 0.9, i * 5.2, cz - 2, 2.8 - i * 0.22, 2.5 - i * 0.22, 5.5, 6, i % 2 ? '#8c6443' : '#735034', i * 0.12, (i + 1) * 0.14);
      const tx = cx + 5.2, ty = 31, tz = cz - 2;
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3 + 0.2, dx = Math.cos(a), dz = Math.sin(a);
        B.box(tx + dx * 6, ty + 1, tz + dz * 6, 4.5, 2.2, 4.5, '#4b8a3b', 1.2, 1.5);
        B.box(tx + dx * 12, ty - 1.2, tz + dz * 12, 4.2, 1.8, 4.2, '#6ea848', 1.5, 1.9);
        B.box(tx + dx * 16, ty - 4, tz + dz * 16, 3.2, 1.5, 3.2, '#83b856', 1.8, 2.2);
      }
      B.box(tx - 1.5, ty - 2, tz + 1.5, 3, 3, 3, '#5c7d32', 1, 1);
      B.box(tx + 1.8, ty - 2, tz - 1, 3, 3, 3, '#6d8a35', 1, 1);
      return true;
    }

    if (n === 'pinus') {
      B.cyl(cx, 0, cz - 2, 3, 2.2, 12, 6, '#5c3c2a');
      B.cyl(cx, 9, cz - 2, 13, 3, 12, 7, '#2d573a', 0.4, 0.9);
      B.cyl(cx, 18, cz - 2, 10.5, 2.2, 11, 7, '#3a6e46', 0.8, 1.2);
      B.cyl(cx, 26, cz - 2, 7.5, 0.3, 10, 7, '#518a55', 1.1, 1.6);
      return true;
    }

    if (n === 'bakau') {
      for (const [ax, az] of [[-6, 3], [6, 3], [-5, -5], [5, -5]]) B.frustum(cx + ax * 0.5, 0, cz + az * 0.5, 2.5, 2.5, 2, 2, 10, '#4f402e');
      B.cyl(cx, 8, cz - 2, 3.8, 3, 10, 6, '#594733');
      B.puff3d(cx, 15, cz - 2, 13, 10, 12, '#32593a', '#5a8248', 1.0);
      return true;
    }

    if (n === 'semak' || n === 'semakHutan') {
      const c1 = n === 'semak' ? '#497a38' : '#2c5439', c2 = n === 'semak' ? '#74a84a' : '#4a7a50';
      B.puff3d(cx, 0, cz - 2, 7.5, 5.5, 6.5, c1, c2, 0.6);
      return true;
    }
    if (n === 'teh') {
      B.box(cx, 0, cz - 3, 32, 7, 10, '#4e7a3a', 0, 0.4, '#79a84c');
      return true;
    }
    if (n === 'batu') {
      B.frustum(cx, 0, cz - 2, 13, 9, 8, 5, 7, '#7d7f7c', 0, 0, '#9fa19b');
      return true;
    }
    if (n === 'menhir') {
      B.frustum(cx, 0, cz - 4, 18, 11, 11, 7, 34, '#6b6762', 0, 0, '#918d86');
      B.box(cx, 16, cz + 1.8, 6, 8, 1.5, '#c08f45');
      return true;
    }

    if (n === 'tungku') {
      B.box(cx, 0, cz - 8, 28, 18, 18, '#964939', 0, 0, '#b55e4a');
      B.frustum(cx, 18, cz - 8, 26, 16, 12, 10, 10, '#854032');
      B.box(cx, 28, cz - 8, 10, 14, 10, '#6e362c');
      // Lubang bara menyala
      B.box(cx, 2, cz + 1.2, 12, 10, 2, '#2b1410');
      B.box(cx, 3, cz + 1.8, 9, 7, 1.5, '#ff8e2b');
      B.box(cx, 4, cz + 2.2, 5, 4, 1, '#ffe694');
      return true;
    }
    if (n === 'paron') {
      B.box(cx, 0, cz - 3, 10, 5, 8, '#5a3a26');
      B.frustum(cx, 5, cz - 3, 10, 6, 15, 7, 4.5, '#525861', 0, 0, '#808892');
      return true;
    }

    if (n === 'sumur' || n === 'pancuran') {
      B.cyl(cx, 0, cz - 5, 12, 12.5, 9, 10, '#8a867e');
      B.cyl(cx, 8.6, cz - 5, 9.2, 9.2, 0.8, 10, '#3e97ab');
      B.box(cx - 11, 8, cz - 5, 2.5, 16, 2.5, '#6b4226');
      B.box(cx + 11, 8, cz - 5, 2.5, 16, 2.5, '#6b4226');
      B.frustum(cx, 22, cz - 5, 28, 16, 18, 2, 8, '#9c4c36');
      return true;
    }

    if (n === 'gapuraKiri' || n === 'gapuraKanan') {
      B.box(cx, 0, cz - 8, 34, 10, 18, '#a8573d');
      B.box(cx, 10, cz - 8, 28, 12, 16, '#b86246');
      B.box(cx, 22, cz - 8, 22, 10, 14, '#a8573d');
      B.frustum(cx, 32, cz - 8, 20, 12, 8, 6, 12, '#8c4430', 0, 0, '#d9a657');
      return true;
    }

    if (n === 'gerbangIstana') {
      B.box(cx, 0, cz - 12, 156, 24, 22, '#a8533f');
      B.box(cx, 24, cz - 12, 158, 3, 24, '#e3b34f');
      // Menara gerbang tengah
      B.box(cx, 0, cz - 12, 68, 38, 26, '#8a232e');
      B.box(cx, 0, cz + 1.5, 30, 26, 2.5, '#4a2618');
      B.box(cx, 2, cz + 2.5, 26, 22, 1.5, '#b07442');
      B.frustum(cx, 38, cz - 12, 92, 38, 56, 22, 13, '#96323a');
      B.frustum(cx, 51, cz - 12, 58, 24, 18, 8, 15, '#78222c');
      B.box(cx, 66, cz - 12, 6, 6, 6, '#ffd766');
      return true;
    }
    if (n === 'tembok') {
      B.box(cx, 0, cz - 6, 48, 26, 14, '#a85742', 0, 0, '#d9cdb0');
      for (const bx of [-16, 0, 16]) B.box(cx + bx, 26, cz - 6, 8, 4, 14, '#d9cdb0');
      return true;
    }

    if (n === 'candi') {
      B.box(cx, 0, cz - 20, 118, 12, 42, '#73767a');
      B.box(cx, 12, cz - 20, 96, 16, 36, '#65686d');
      B.box(cx, 28, cz - 20, 74, 16, 30, '#5a5e64');
      B.frustum(cx, 44, cz - 20, 62, 26, 28, 14, 18, '#6f7378');
      B.frustum(cx, 62, cz - 20, 24, 12, 4, 4, 16, '#84888d', 0, 0, '#c9952f');
      // Pintu candi
      B.box(cx, 0, cz + 1.5, 26, 28, 4, '#24202b');
      B.box(cx, 28, cz + 2, 32, 5, 6, '#9a8c72');
      return true;
    }
    if (n === 'candiKecil') {
      B.box(cx, 0, cz - 6, 34, 8, 16, '#7a766c');
      B.box(cx, 8, cz - 6, 26, 14, 14, '#6e6a61');
      B.frustum(cx, 22, cz - 6, 24, 12, 12, 8, 12, '#7d796f');
      B.frustum(cx, 34, cz - 6, 12, 8, 2, 2, 12, '#969186');
      B.box(cx, 8, cz + 1.2, 8, 12, 2, '#2a2626');
      return true;
    }

    if (n === 'pilar' || n === 'pilarIstana' || n === 'tiangKapal') {
      const col = n === 'pilarIstana' ? '#a02f2a' : n === 'tiangKapal' ? '#6b4c35' : '#73767d';
      const cap = n === 'pilarIstana' ? '#e3b34f' : '#96999f';
      B.box(cx, 0, cz - 4, 15, 5, 13, cap);
      B.box(cx, 5, cz - 4, 12, 34, 10, col);
      B.box(cx, 39, cz - 4, 15, 4, 13, cap);
      return true;
    }

    if (n === 'altar') {
      B.box(cx, 0, cz - 6, 30, 6, 16, '#6e7278');
      B.box(cx, 6, cz - 6, 22, 10, 12, '#858a90', 0, 0, '#c9952f');
      return true;
    }
    if (n === 'prasasti') {
      B.box(cx, 0, cz - 3, 18, 4, 9, '#63666c');
      B.frustum(cx, 4, cz - 3, 15, 6, 12, 5, 18, '#7d8187', 0, 0, '#c08f45');
      return true;
    }

    if (n === 'pintuBatu' || n === 'pintuKayu' || n === 'pintuLava' || n === 'suryaPintu' || n === 'pintuIstana' || n === 'palang') {
      if (n === 'palang') {
        B.box(cx - 14, 0, cz - 2, 4, 12, 4, '#6b4226');
        B.box(cx + 14, 0, cz - 2, 4, 12, 4, '#6b4226');
        B.box(cx, 7, cz - 2, 36, 4, 3, '#a87848');
        return true;
      }
      const c = n === 'pintuKayu' ? '#7a5233' : n === 'pintuLava' ? '#5c3630' : n === 'suryaPintu' ? '#8c6836' : n === 'pintuIstana' ? '#9e2b2b' : '#6b6f75';
      const trim = n === 'pintuLava' ? '#ff8a2f' : '#e3b34f';
      B.box(cx, 0, cz - 5, 32, 30, 11, c);
      B.box(cx, 28, cz - 5, 34, 3, 12, trim);
      B.box(cx, 14, cz + 0.8, 10, 10, 1.5, trim);
      return true;
    }

    if (n === 'lapak' || n === 'lapakLaut') {
      B.box(cx, 0, cz - 5, 48, 10, 14, '#8a5a35', 0, 0, '#c4955f');
      for (const px of [-21, 21]) for (const pz of [-11, 1]) B.box(cx + px, 10, cz + pz, 2.5, 16, 2.5, '#613c24');
      const atap = n === 'lapakLaut' ? '#3b7e94' : '#b84232';
      B.frustum(cx, 24, cz - 5, 56, 22, 48, 14, 8, atap, 0, 0, '#f0e2c4');
      // Dagangan warna-warni di meja
      B.box(cx - 12, 10, cz - 4, 8, 4, 6, '#e3b34f');
      B.box(cx, 10, cz - 4, 8, 4, 6, '#7fb341');
      B.box(cx + 12, 10, cz - 4, 8, 4, 6, '#d9654a');
      return true;
    }

    if (n === 'pedati') {
      B.box(cx, 5, cz - 6, 44, 8, 18, '#8a5a35');
      B.frustum(cx, 13, cz - 6, 44, 18, 34, 10, 14, '#c7a466', 0, 0, '#dfc085');
      for (const wx of [-12, 12]) { B.cyl(cx + wx, 0, cz + 3.5, 5.5, 5.5, 2, 8, '#54341e'); B.cyl(cx + wx, 0, cz - 15.5, 5.5, 5.5, 2, 8, '#54341e'); }
      return true;
    }

    if (n === 'kapal') {
      B.frustum(cx, 0, cz - 16, 114, 34, 126, 40, 22, '#626b73', 0, 0, '#7e8891');
      B.box(cx - 32, 22, cz - 16, 32, 14, 28, '#555e66');
      B.cyl(cx + 10, 22, cz - 16, 3.2, 2.2, 44, 6, '#4d545c');
      B.box(cx + 10, 38, cz - 14, 36, 18, 2, '#99a3ab', 0.4, 0.9);
      return true;
    }
    if (n === 'perahu') {
      B.frustum(cx, 0, cz - 4, 34, 10, 42, 13, 6, '#7a5233', 0, 0, '#a87848');
      return true;
    }
    if (n === 'guaKawah') {
      // Batu raksasa perahu terbalik (Tangkuban Perahu)
      B.frustum(cx, 0, cz - 16, 136, 36, 106, 26, 26, '#5c4b4e');
      B.frustum(cx, 26, cz - 16, 106, 26, 56, 12, 22, '#4a3d40', 0, 0, '#6e5c5c');
      // Mulut gua menyala lava
      B.box(cx, 0, cz + 1.5, 34, 24, 4, '#241214');
      B.box(cx, 2, cz + 2.2, 24, 16, 2, '#ff7a24');
      return true;
    }

    if (n === 'obor' || n === 'oborCandi') {
      B.cyl(cx, 0, cz - 2, 2.4, 2, 16, 6, n === 'oborCandi' ? '#6d7075' : '#6b4226');
      B.box(cx, 15, cz - 2, 6, 3, 6, '#3a2520');
      return true;
    }

    if (n === 'peti') {
      const terbuka = o.img === Sprites.petiBuka;
      B.box(cx, 0, cz - 4, 18, 9, 12, '#7d4d2c');
      B.box(cx, 4, cz + 2.2, 4, 3, 1, '#f2c55c');
      if (!terbuka) B.box(cx, 9, cz - 4, 19, 4, 13, '#9c633a', 0, 0, '#d9a657');
      else B.box(cx, 10, cz - 9, 19, 6, 3, '#633c22');
      return true;
    }

    if (n === 'gentong' || n === 'guci') {
      const col = n === 'guci' ? '#dce2e5' : '#8a5236';
      B.cyl(cx, 0, cz - 2, 5, 6.2, 7, 8, col);
      B.cyl(cx, 7, cz - 2, 6.2, 4.2, 5, 8, col);
      return true;
    }
    if (n === 'petiKemas') { B.box(cx, 0, cz - 5, 18, 14, 13, '#7a583b', 0, 0, '#9c7552'); return true; }
    if (n === 'pagar') { B.box(cx, 0, cz - 2, 16, 9, 3, '#8a5a35'); return true; }
    if (n === 'mejaUkir') { B.box(cx, 0, cz - 5, 48, 11, 14, '#7d4a2b', 0, 0, '#c9952f'); return true; }
    if (n === 'kelir') {
      B.box(cx, 0, cz - 4, 60, 8, 10, '#8a1f2a', 0, 0, '#e3b34f');
      B.box(cx, 8, cz - 4, 56, 26, 3, '#fff0c4');
      B.box(cx - 29, 8, cz - 4, 3, 28, 4, '#6d4229');
      B.box(cx + 29, 8, cz - 4, 3, 28, 4, '#6d4229');
      return true;
    }
    if (n === 'arcaDorong' || n === 'arca') {
      B.box(cx, 0, cz - 5, 16, 6, 14, '#63676e');
      B.frustum(cx, 6, cz - 5, 13, 10, 10, 8, 14, '#7d8188');
      B.cyl(cx, 20, cz - 5, 4.5, 4, 7, 7, '#8e9298');
      return true;
    }
    if (n === 'cerminJiwa') {
      B.box(cx, 0, cz - 4, 24, 34, 4, '#d9a657');
      B.box(cx, 4, cz - 1.5, 18, 26, 1.5, '#47367d');
      return true;
    }
    if (n === 'meriamKanan' || n === 'meriamKiri') {
      const d = n === 'meriamKanan' ? 1 : -1;
      B.box(cx, 0, cz - 4, 16, 6, 10, '#6e4930');
      B.box(cx + d * 4, 5, cz - 4, 20, 6, 6, '#38414a', 0, 0, '#5a6570');
      return true;
    }
    if (n === 'lonceng') {
      B.box(cx - 6, 0, cz - 2, 2, 18, 2, '#6b4226'); B.box(cx + 6, 0, cz - 2, 2, 18, 2, '#6b4226');
      B.box(cx, 17, cz - 2, 16, 2.5, 3, '#6b4226');
      B.cyl(cx, 7, cz - 2, 4.8, 2.5, 9, 8, o.kilau > 0 ? '#fff0a0' : '#d9a657');
      return true;
    }
    if (n === 'kemudi') { B.box(cx, 0, cz - 3, 6, 16, 6, '#6b4226'); B.cyl(cx, 11, cz - 1, 7, 7, 2.5, 8, '#b07a42'); return true; }
    if (n === 'genta') {
      B.box(cx - 6, 0, cz - 2, 2, 18, 2, '#5a3a26'); B.box(cx + 6, 0, cz - 2, 2, 18, 2, '#5a3a26');
      B.box(cx, 17, cz - 2, 16, 3, 3, '#5a3a26');
      B.cyl(cx, 6, cz - 2, 5, 2.5, 10, 8, '#c9952f');
      return true;
    }
    if (n === 'tumang') {
      B.box(cx, 0, cz - 4, 20, 4, 10, '#6d6964');
      B.box(cx, 4, cz - 4, 14, 9, 7, '#87837c');
      B.box(cx + 6, 10, cz - 4, 6, 7, 6, '#96928b');
      B.box(cx + 4, 10, cz - 4, 4, 2, 8, '#c8372d'); // kalung merah Tumang
      return true;
    }
    return false;
  }

  // Ekstrusi dinding 3D otomatis untuk 4 dungeon (Candi, Kapal, Kawah, Istana)
  function bangunDindingDungeon(B, m) {
    if (!m.dungeon) return;
    const T = m.T, W = m.W, H = m.H;
    const tema = {
      candi: { muka: '#50545f', atas: '#2a2a36', lis: '#8b8f98', tinggi: 30 },
      kapal: { muka: '#555e68', atas: '#1d2630', lis: '#8a96a1', tinggi: 28 },
      kawah: { muka: '#544448', atas: '#2b1e22', lis: '#c95224', tinggi: 32 },
      istana: { muka: '#822832', atas: '#351f2c', lis: '#e3b34f', tinggi: 34 },
      dasar:     { muka: '#354957', atas: '#152430', lis: '#6ed1db', tinggi: 30 },
      pura:      { muka: '#7a4538', atas: '#261a30', lis: '#e3b34f', tinggi: 32 },
      seger:     { muka: '#4f6470', atas: '#1b3b4d', lis: '#8ff7d4', tinggi: 26 },
      mulutkala: { muka: '#2e2742', atas: '#0c0a1a', lis: '#ffd766', tinggi: 34 },
    }[m.id] || { muka: '#50545f', atas: '#2a2a36', lis: '#8b8f98', tinggi: 30 };

    const jalan = (x, y) => x >= 0 && y >= 0 && x < W && y < H && m.solid[y][x] === 0;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (m.solid[y][x] === 0) continue;
        // Hanya ekstrusi petak dinding yang bersebelahan dengan ruang jalan
        let tepi = false;
        for (let dy = -1; dy <= 1 && !tepi; dy++) for (let dx = -1; dx <= 1; dx++) if (jalan(x + dx, y + dy)) { tepi = true; break; }
        if (!tepi) continue;
        const cx = x * T + T / 2, cz = y * T + T / 2;
        B.box(cx, 0, cz, T, tema.tinggi, T, tema.muka, 0, 0, tema.atas);
        if (jalan(x, y + 1)) B.box(cx, tema.tinggi - 3, cz + T / 2 + 0.2, T, 3, 1, tema.lis);
      }
    }
  }

  // Bangun seluruh mesh statis peta + daftar objek dinamis (pintu, peti, arca dorong, dll)
  const DINAMIS = new Set(['peti', 'pintuBatu', 'pintuKayu', 'pintuLava', 'suryaPintu', 'pintuIstana', 'pintuAir', 'lenteraBali', 'lenteraKala', 'palang', 'arcaDorong', 'lonceng', 'kabut', 'butoTamu', 'cermin', 'tuas', 'pohonPisang', 'mutiara', 'edelweis', 'wayang', 'sisik', 'benang', 'penawar', 'kamboja', 'tandaDamai', 'songket', 'batuKarang']);

  function bangunPeta(m) {
    const statis = buatBuilder();
    const billboard = [];
    bangunDindingDungeon(statis, m);
    const hdAda = typeof SpritesHD !== 'undefined';
    for (const o of m.objects) {
      if (DINAMIS.has(o.name)) continue;
      if (m.id === 'desa' && hdAda && o.name === 'paron') continue;
      if (hdAda && SpritesHD.getObj(o.name)) { billboard.push(o); continue; }
      if (!tambahObjek3D(statis, o, m.id)) billboard.push(o);
    }
    return {
      statis: new Float32Array(statis.data),
      billboardStatis: billboard,
    };
  }

  function bangunDinamis(m) {
    const B = buatBuilder();
    const billboard = [];
    const hdAda = typeof SpritesHD !== 'undefined';
    for (const o of m.objects) {
      if (!DINAMIS.has(o.name)) continue;
      if (hdAda && SpritesHD.getObj(o.name)) { billboard.push(o); continue; }
      if (!tambahObjek3D(B, o, m.id)) billboard.push(o);
    }
    return {
      verts: new Float32Array(B.data),
      billboard,
    };
  }

  return { bangunPeta, bangunDinamis, DINAMIS };
})();
