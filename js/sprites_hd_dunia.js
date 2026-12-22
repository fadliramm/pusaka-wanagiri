// Aset 2.5D Stylized HD lengkap untuk Bab 1-4: NPC sisanya, 7 musuh, 4 bos, dan properti seluruh wilayah.
(() => {
  if (typeof SpritesHD === 'undefined') return;
  const OUT = '#331e14';

  function make(w, h, fn) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'); g.lineCap = 'round'; g.lineJoin = 'round';
    fn(g, w, h); return c;
  }
  function gLin(g, x0, y0, x1, y1, stops) {
    const gr = g.createLinearGradient(x0, y0, x1, y1);
    for (const [p, c] of stops) gr.addColorStop(p, c);
    return gr;
  }
  function gRad(g, x0, y0, r0, x1, y1, r1, stops) {
    const gr = g.createRadialGradient(x0, y0, r0, x1, y1, r1);
    for (const [p, c] of stops) gr.addColorStop(p, c);
    return gr;
  }

  // ---------- 1. NPC BAB 2-4 ----------
  SpritesHD.daftarNpc({
    sari:          { head: 'sanggul', kulit: '#e0ab7d', kulitG: '#b87e52', baju: '#cf483e', bajuG: '#992e28', kain: '#2f6e7a', kainG: '#1f4e59', rambut: '#2b1c18', sabuk: '#f2c55c', wanita: true },
    uda:           { head: 'iket',    kulit: '#cf9164', kulitG: '#9e623c', baju: '#3f7d5d', bajuG: '#2a5942', kain: '#2d2a36', kainG: '#1b1922', rambut: '#241f26', iket: '#241f26', iketG: '#141117', sabuk: '#d9a657', kumis: '#241f26' },
    buyung:        { head: 'iket',    kulit: '#d99e70', kulitG: '#ad7249', baju: '#e3ab42', bajuG: '#b38025', kain: '#4a6b8c', kainG: '#324d69', rambut: '#2b1d18', iket: '#38251d', iketG: '#1f130f', sabuk: '#7a2f2a' },
    arga:          { head: 'iket',    kulit: '#c4865a', kulitG: '#945c38', baju: '#2e2c3d', bajuG: '#1c1b29', kain: '#6e523a', kainG: '#4d3726', rambut: '#595561', iket: '#2e2c3d', iketG: '#1c1b29', sabuk: '#cfa85c', janggut: '#8c8894' },
    ujang:         { head: 'iket',    kulit: '#d4986a', kulitG: '#a66b44', baju: '#607d44', bajuG: '#43592f', kain: '#4d3c54', kainG: '#33273a', rambut: '#2a1c18', iket: '#8c3b2b', iketG: '#5e2318', sabuk: '#f2c55c' },
    inah:          { head: 'sanggul', kulit: '#d49a6f', kulitG: '#a86f49', baju: '#406f8c', bajuG: '#2b4f66', kain: '#8c5c36', kainG: '#613d22', rambut: '#6b5c59', sabuk: '#ebda9f', wanita: true },
    lilis:         { head: 'sanggul', kulit: '#e6b488', kulitG: '#be865c', baju: '#e89d4c', bajuG: '#b8742c', kain: '#5f8c5a', kainG: '#42663f', rambut: '#2b1c1f', sabuk: '#fff6dd', wanita: true },
    tanjung:       { head: 'iket',    kulit: '#cf9265', kulitG: '#9f643e', baju: '#db8c30', bajuG: '#a6631a', kain: '#5c3066', kainG: '#3c1e45', rambut: '#1f1c24', iket: '#1f5c5c', iketG: '#123d3d', sabuk: '#f2c55c', kumis: '#241c1a' },
    laras:         { head: 'sanggul', kulit: '#e3ad80', kulitG: '#b88054', baju: '#8c4c9e', bajuG: '#643273', kain: '#cc8c3b', kainG: '#966122', rambut: '#24181e', sabuk: '#f2c55c', wanita: true },
    jonggrangBatu: { head: 'sanggul', kulit: '#a69d8d', kulitG: '#7d7567', baju: '#948b7b', bajuG: '#6e675a', kain: '#857d6f', kainG: '#615a4f', rambut: '#787062', sabuk: '#bfb59e', wanita: true },
    wargaA:        { head: 'sanggul', kulit: '#a69d8d', kulitG: '#7d7567', baju: '#8f8676', bajuG: '#696256', kain: '#7d7465', kainG: '#5c5549', rambut: '#7a7264', sabuk: '#b5ab96', wanita: true },
    wargaB:        { head: 'iket',    kulit: '#a39a8a', kulitG: '#7a7264', baju: '#8a8171', bajuG: '#665f53', kain: '#7a7162', kainG: '#595246', rambut: '#70685b', iket: '#70685b', iketG: '#524b41', sabuk: '#b0a692' },
    // Bab 5: Danau Janji (Sumatra Utara - Batak Toba)
    samosir:       { head: 'iket',    kulit: '#dfa67a', kulitG: '#b57b50', baju: '#efe4cc', bajuG: '#c9bc9f', kain: '#2b2630', kainG: '#18151c', rambut: '#241816', iket: '#b8322a', iketG: '#7d1e19', sabuk: '#b8322a' },
    toba:          { head: 'iket',    kulit: '#cf9164', kulitG: '#9e623c', baju: '#2e516e', bajuG: '#1d364d', kain: '#29242e', kainG: '#18151c', rambut: '#2b262a', iket: '#241f26', iketG: '#120f14', sabuk: '#b8322a', kumis: '#2b262a' },
    ompung:        { head: 'sanggul', kulit: '#d49a6f', kulitG: '#a86f49', baju: '#8f2926', bajuG: '#631b19', kain: '#29242e', kainG: '#18151c', rambut: '#c4beb6', sabuk: '#f0e6d2', wanita: true },
    poltak:        { head: 'iket',    kulit: '#d49668', kulitG: '#a66b44', baju: '#8a5d3b', bajuG: '#613f26', kain: '#2c3d4f', kainG: '#1c2936', rambut: '#261d1a', iket: '#b8322a', iketG: '#7a1f1a', sabuk: '#f0e6d2', kumis: '#261d1a' },
    pelautToba:    { head: 'caping',  kulit: '#c98b5e', kulitG: '#99603a', baju: '#356a8a', bajuG: '#224961', kain: '#2c3642', kainG: '#1c232b', rambut: '#2a1c18', sabuk: '#f0e6d2' },
    tiur:          { head: 'sanggul', kulit: '#e6b285', kulitG: '#bf875a', baju: '#b8322a', bajuG: '#87221d', kain: '#222633', kainG: '#141721', rambut: '#22181c', sabuk: '#f0e6d2', wanita: true },
    // Bab 6: Malam Leyak (Girah / Bali)
    ratna:         { head: 'sanggul', kulit: '#e6b285', kulitG: '#bf875a', baju: '#ede0cc', bajuG: '#c7b599', kain: '#5e2c73', kainG: '#3d1b4d', rambut: '#201822', sabuk: '#f2c55c', wanita: true },
    made:          { head: 'iket',    kulit: '#c78c5f', kulitG: '#99623b', baju: '#f0e8d8', bajuG: '#c9bfa8', kain: '#2d2833', kainG: '#1a171f', rambut: '#7a7570', iket: '#f0e8d8', iketG: '#c4baa6', sabuk: '#e3b34f', janggut: '#8c8680' },
    niluh:         { head: 'sanggul', kulit: '#e0ab7d', kulitG: '#b87e52', baju: '#db7c38', bajuG: '#a65520', kain: '#7d2a3b', kainG: '#541a27', rambut: '#24181e', sabuk: '#f2c55c', wanita: true },
    komang:        { head: 'iket',    kulit: '#d49668', kulitG: '#a66b44', baju: '#804736', bajuG: '#572e22', kain: '#302c38', kainG: '#1e1b24', rambut: '#261d1a', iket: '#ede6d8', iketG: '#bfb7a4', sabuk: '#e3b34f' },
    pelautBali:    { head: 'caping',  kulit: '#c98b5e', kulitG: '#99603a', baju: '#466f8c', bajuG: '#2d4c63', kain: '#2c2830', kainG: '#1b1820', rambut: '#2a1c18', sabuk: '#f0e6d2' },
    barong:        { head: 'iket',    kulit: '#c8322b', kulitG: '#8a1e19', baju: '#f2ead8', bajuG: '#d4c8ae', kain: '#b8322a', kainG: '#7a1c18', rambut: '#ffd766', iket: '#ffd766', iketG: '#b88224', sabuk: '#ffd766' },
    // Bab 7: Putri Fajar (Lombok - Sasak)
    mandalika:     { head: 'sanggul', kulit: '#ebba8f', kulitG: '#c48d62', baju: '#f5cfc4', bajuG: '#d19d90', kain: '#3599ab', kainG: '#1f6b7a', rambut: '#201620', sabuk: '#ffd766', wanita: true },
    pangeranBima:  { head: 'iket',    kulit: '#d49668', kulitG: '#a36840', baju: '#ad2b36', bajuG: '#751a22', kain: '#2b2430', kainG: '#18141c', rambut: '#241a1a', iket: '#8f242e', iketG: '#5c141b', sabuk: '#ffd766' },
    pangeranRinjani: { head: 'iket',  kulit: '#d99e70', kulitG: '#a86e46', baju: '#337d96', bajuG: '#205466', kain: '#242b33', kainG: '#151a20', rambut: '#201a1c', iket: '#285e75', iketG: '#183c4d', sabuk: '#ffd766' },
    pangeranSela:  { head: 'iket',    kulit: '#cf9164', kulitG: '#9e623c', baju: '#5b8742', bajuG: '#3b5c29', kain: '#2d2924', kainG: '#1b1815', rambut: '#241c18', iket: '#4a6b35', iketG: '#2f4721', sabuk: '#ffd766' },
    inaqSari:      { head: 'sanggul', kulit: '#d99e70', kulitG: '#ad7249', baju: '#c8372d', bajuG: '#8f231d', kain: '#2a222b', kainG: '#18141a', rambut: '#3d302e', sabuk: '#f2c55c', wanita: true },
    amaqLalu:      { head: 'iket',    kulit: '#c98b5e', kulitG: '#99603a', baju: '#8c603e', bajuG: '#634229', kain: '#2c3038', kainG: '#1b1e24', rambut: '#2b2420', iket: '#6e4a2c', iketG: '#472e1a', sabuk: '#f0e6d2', kumis: '#2b2420' },
    pelautLombok:  { head: 'caping',  kulit: '#c98b5e', kulitG: '#99603a', baju: '#388a96', bajuG: '#24606b', kain: '#302b24', kainG: '#1d1a15', rambut: '#2a1c18', sabuk: '#f0e6d2' },
  });

  // ---------- 2. 7 MUSUH STYLIZED 2.5D HD ----------
  const enemyCache = {};
  function buatMusuhHD(type, state, frame) {
    const key = `${type}_${state}_${frame}`;
    if (enemyCache[key]) return enemyCache[key];
    const bob = frame % 2 ? -3 : 0;
    let c;

    if (type === 'tuyul') {
      c = make(96, 112, g => {
        const cx = 48, by = 100 + bob;
        // Kaki kecil lincah
        g.fillStyle = '#c5d4b4'; g.strokeStyle = OUT; g.lineWidth = 3;
        g.beginPath(); g.roundRect(cx - 12, by - 18, 9, 18, 4); g.roundRect(cx + 3, by - 18, 9, 18, 4); g.fill(); g.stroke();
        // Cawat merah
        g.fillStyle = '#a8362c'; g.beginPath(); g.roundRect(cx - 14, by - 34, 28, 18, 6); g.fill(); g.stroke();
        // Badan kurus pucat
        g.fillStyle = gRad(g, cx - 4, by - 48, 3, cx, by - 44, 20, [[0, '#dce8cc'], [1, '#9ab088']]);
        g.beginPath(); g.ellipse(cx, by - 44, 15, 16, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        // Kepala botak besar + mata menyala kuning
        g.beginPath(); g.ellipse(cx, by - 72, 22, 20, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#ffe270'; g.beginPath(); g.ellipse(cx - 8, by - 71, 4.5, 5, 0, 0, Math.PI * 2); g.ellipse(cx + 8, by - 71, 4.5, 5, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#24130d'; g.beginPath(); g.arc(cx - 8, by - 71, 2, 0, Math.PI * 2); g.arc(cx + 8, by - 71, 2, 0, Math.PI * 2); g.fill();
        // Senyum jahil
        g.strokeStyle = '#3d241c'; g.lineWidth = 2.4; g.beginPath(); g.arc(cx, by - 63, 7, 0.1 * Math.PI, 0.9 * Math.PI); g.stroke();
      });
    } else if (type === 'leak') {
      c = make(128, 128, g => {
        const cx = 64, cy = 66 + bob * 1.4;
        // Aura rambut api menyala
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4 + frame * 0.25;
          g.fillStyle = i % 2 ? 'rgba(255,140,40,0.82)' : 'rgba(230,68,28,0.78)';
          g.beginPath(); g.ellipse(cx + Math.cos(a) * 30, cy + Math.sin(a) * 26, 15, 11, a, 0, Math.PI * 2); g.fill();
        }
        // Wajah barong/leak mistis
        g.fillStyle = gRad(g, cx - 6, cy - 8, 4, cx, cy, 32, [[0, '#f2d9b8'], [0.65, '#c98a5b'], [1, '#7a3324']]);
        g.strokeStyle = OUT; g.lineWidth = 3.2;
        g.beginPath(); g.ellipse(cx, cy, 26, 24, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        // Mata besar menyala & taring
        g.fillStyle = '#ffe875'; g.beginPath(); g.arc(cx - 10, cy - 4, 6.5, 0, Math.PI * 2); g.arc(cx + 10, cy - 4, 6.5, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#b81d18'; g.beginPath(); g.arc(cx - 10, cy - 4, 3, 0, Math.PI * 2); g.arc(cx + 10, cy - 4, 3, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#3a1414'; g.beginPath(); g.ellipse(cx, cy + 12, 13, 7, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#fffaf0';
        for (const tx of [-9, 9]) { g.beginPath(); g.moveTo(cx + tx - 3, cy + 8); g.lineTo(cx + tx, cy + 18); g.lineTo(cx + tx + 3, cy + 8); g.closePath(); g.fill(); g.stroke(); }
        // Lidah api di bawah
        g.fillStyle = '#e83828'; g.beginPath(); g.moveTo(cx - 6, cy + 16); g.quadraticCurveTo(cx, cy + 36, cx + 6, cy + 16); g.closePath(); g.fill(); g.stroke();
      });
    } else if (type === 'kepiting') {
      c = make(128, 100, g => {
        const cx = 64, cy = 62 + bob;
        // Kaki samping
        g.strokeStyle = '#993320'; g.lineWidth = 5;
        for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
          g.beginPath(); g.moveTo(cx + s * 22, cy + i * 6 - 4); g.lineTo(cx + s * 42, cy + i * 10 + (frame ? 2 : -2)); g.stroke();
        }
        // Capit besar kiri & kanan
        for (const s of [-1, 1]) {
          g.fillStyle = gRad(g, cx + s * 36, cy - 18, 2, cx + s * 36, cy - 16, 18, [[0, '#ff8e5c'], [1, '#bd3c24']]);
          g.strokeStyle = OUT; g.lineWidth = 3;
          g.beginPath(); g.arc(cx + s * 36, cy - 16, 15, s > 0 ? 0.3 : 2.8, s > 0 ? 5.5 : 8.1); g.lineTo(cx + s * 36, cy - 16); g.closePath(); g.fill(); g.stroke();
        }
        // Tempurung karang merah-oranye
        g.fillStyle = gRad(g, cx - 8, cy - 10, 4, cx, cy, 34, [[0, '#ff9866'], [0.6, '#de5233'], [1, '#8c2918']]);
        g.strokeStyle = OUT; g.lineWidth = 3.2;
        g.beginPath(); g.ellipse(cx, cy, 30, 20, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        // Mata bertangkai
        for (const s of [-1, 1]) {
          g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(cx + s * 11, cy - 22, 6, 0, Math.PI * 2); g.fill(); g.stroke();
          g.fillStyle = '#24130d'; g.beginPath(); g.arc(cx + s * 11, cy - 22, 2.5, 0, Math.PI * 2); g.fill();
        }
      });
    } else if (type === 'awak') {
      c = make(128, 160, g => {
        const cx = 64, by = 148 + bob;
        g.strokeStyle = OUT; g.lineWidth = 3;
        g.fillStyle = '#6c7782'; g.beginPath(); g.roundRect(cx - 14, by - 24, 11, 24, 4); g.roundRect(cx + 3, by - 24, 11, 24, 4); g.fill(); g.stroke();
        g.fillStyle = gLin(g, cx - 22, by - 76, cx + 22, by - 24, [[0, '#85909c'], [1, '#4c555e']]);
        g.beginPath(); g.roundRect(cx - 22, by - 76, 44, 54, 10); g.fill(); g.stroke();
        // Parang batu
        g.fillStyle = '#b6c2cc'; g.beginPath(); g.moveTo(cx + 22, by - 58); g.lineTo(cx + 46, by - 88); g.lineTo(cx + 52, by - 78); g.lineTo(cx + 26, by - 46); g.closePath(); g.fill(); g.stroke();
        // Kepala batu + bandana + mata cyan berkilau
        g.fillStyle = gRad(g, cx - 6, by - 104, 4, cx, by - 98, 26, [[0, '#b5bfc9'], [1, '#616b75']]);
        g.beginPath(); g.ellipse(cx, by - 98, 23, 21, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#4a5560'; g.beginPath(); g.roundRect(cx - 24, by - 116, 48, 10, 4); g.fill(); g.stroke();
        g.fillStyle = '#7ff5f0'; g.beginPath(); g.ellipse(cx - 8, by - 96, 4, 3.5, 0, 0, Math.PI * 2); g.ellipse(cx + 8, by - 96, 4, 3.5, 0, 0, Math.PI * 2); g.fill();
      });
    } else if (type === 'lutung') {
      c = make(128, 140, g => {
        const cx = 64, by = 128 + bob;
        // Ekor panjang melengkung
        g.strokeStyle = '#38343d'; g.lineWidth = 7;
        g.beginPath(); g.moveTo(cx - 12, by - 28); g.bezierCurveTo(cx - 52, by - 24, cx - 54, by - 78, cx - 30, by - 82); g.stroke();
        // Badan & anggota gerak berbulu gelap
        g.fillStyle = gRad(g, cx - 6, by - 54, 4, cx, by - 46, 30, [[0, '#5a5463'], [1, '#2b2730']]);
        g.strokeStyle = OUT; g.lineWidth = 3;
        g.beginPath(); g.ellipse(cx, by - 42, 22, 26, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        g.beginPath(); g.ellipse(cx, by - 82, 20, 19, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        // Wajah abu hangat
        g.fillStyle = '#a3958e'; g.beginPath(); g.ellipse(cx, by - 79, 14, 12, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#ffd766'; g.beginPath(); g.arc(cx - 5, by - 82, 3, 0, Math.PI * 2); g.arc(cx + 5, by - 82, 3, 0, Math.PI * 2); g.fill();
        if (state === 'siap') {
          g.fillStyle = '#9aa1a6'; g.beginPath(); g.arc(cx, by - 110, 13, 0, Math.PI * 2); g.fill(); g.stroke();
        }
      });
    } else if (type === 'banaspati') {
      c = make(128, 128, g => {
        const cx = 64, cy = 68 + bob * 1.4;
        g.fillStyle = gRad(g, cx, cy, 8, cx, cy, 48, [[0, 'rgba(255,245,175,0.95)'], [0.45, 'rgba(255,148,38,0.9)'], [0.8, 'rgba(214,56,22,0.75)'], [1, 'rgba(180,30,10,0)']]);
        g.beginPath(); g.arc(cx, cy, 46, 0, Math.PI * 2); g.fill();
        // Lidah api ke atas
        g.fillStyle = '#ff962e';
        for (const ox of [-18, 0, 18]) {
          g.beginPath(); g.moveTo(cx + ox - 10, cy - 8); g.quadraticCurveTo(cx + ox + (frame ? 5 : -5), cy - 52, cx + ox + 10, cy - 8); g.closePath(); g.fill();
        }
        // Mata bara garang
        g.fillStyle = '#3b100a'; g.beginPath(); g.ellipse(cx - 10, cy - 2, 6, 4.5, 0.25, 0, Math.PI * 2); g.ellipse(cx + 10, cy - 2, 6, 4.5, -0.25, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#fff5b8'; g.beginPath(); g.arc(cx - 10, cy - 2, 2.5, 0, Math.PI * 2); g.arc(cx + 10, cy - 2, 2.5, 0, Math.PI * 2); g.fill();
      });
    } else if (type === 'arca') {
      c = make(128, 160, g => {
        const cx = 64, by = 148 + bob;
        g.strokeStyle = OUT; g.lineWidth = 3;
        g.fillStyle = '#756c5e'; g.beginPath(); g.roundRect(cx - 14, by - 24, 11, 24, 3); g.roundRect(cx + 3, by - 24, 11, 24, 3); g.fill(); g.stroke();
        g.fillStyle = gLin(g, cx - 22, by - 78, cx + 22, by - 22, [[0, '#9e9482'], [1, '#5e564a']]);
        g.beginPath(); g.roundRect(cx - 22, by - 78, 44, 56, 8); g.fill(); g.stroke();
        // Kepala arca bermahkota emas + mata merah menyala
        g.fillStyle = gRad(g, cx - 6, by - 104, 4, cx, by - 100, 26, [[0, '#b5ac9a'], [1, '#6b6356']]);
        g.beginPath(); g.ellipse(cx, by - 100, 22, 20, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#d9a657'; g.beginPath(); g.roundRect(cx - 22, by - 118, 44, 9, 3); g.fill(); g.stroke();
        g.fillStyle = '#ff5a3c'; g.beginPath(); g.arc(cx - 8, by - 99, 3.8, 0, Math.PI * 2); g.arc(cx + 8, by - 99, 3.8, 0, Math.PI * 2); g.fill();
        // Perisai emas megah (kecuali saat lelah)
        if (state !== 'lelah') {
          g.fillStyle = gLin(g, cx + 6, by - 74, cx + 36, by - 28, [[0, '#ffd766'], [0.5, '#c9952f'], [1, '#7a5218']]);
          g.beginPath(); g.roundRect(cx + 4, by - 74, 30, 46, 8); g.fill(); g.stroke();
          g.fillStyle = '#8a2626'; g.beginPath(); g.roundRect(cx + 10, by - 66, 18, 30, 5); g.fill(); g.stroke();
        }
      });
    } else if (type === 'silumanIkan') {
      c = make(96, 112, g => {
        const cx = 48, cy = 62 + bob * 1.4;
        g.strokeStyle = OUT; g.lineWidth = 3;
        // Ekor sirip biru berkilau
        g.fillStyle = gLin(g, cx, cy + 16, cx, cy + 44, [[0, '#368aa3'], [1, '#1d5669']]);
        g.beginPath(); g.moveTo(cx - 10, cy + 16); g.lineTo(cx - 24, cy + 42); g.quadraticCurveTo(cx, cy + 32, cx + 24, cy + 42); g.lineTo(cx + 10, cy + 16); g.closePath(); g.fill(); g.stroke();
        // Sirip punggung emas
        g.fillStyle = '#f2c55c';
        g.beginPath(); g.moveTo(cx - 12, cy - 26); g.lineTo(cx, cy - 46); g.lineTo(cx + 12, cy - 26); g.closePath(); g.fill(); g.stroke();
        // Sirip samping
        for (const s of [-1, 1]) {
          g.fillStyle = '#5bbad0';
          g.beginPath(); g.ellipse(cx + s * 28, cy + 4, 11, 6, s * (frame ? 0.5 : -0.2), 0, Math.PI * 2); g.fill(); g.stroke();
        }
        // Tubuh & kepala siluman ikan bulat bersisik
        g.fillStyle = gRad(g, cx - 8, cy - 10, 4, cx, cy, 32, [[0, '#9be8f2'], [0.55, '#3b98b0'], [1, '#1c5366']]);
        g.beginPath(); g.ellipse(cx, cy, 24, 28, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        // Sisik emas halus
        g.strokeStyle = 'rgba(255, 224, 138, 0.55)'; g.lineWidth = 2;
        for (const [sx, sy] of [[-8, 6], [8, 6], [0, 14]]) { g.beginPath(); g.arc(cx + sx, cy + sy, 6, 0, Math.PI); g.stroke(); }
        // Mata mistis bercahaya cyan
        g.strokeStyle = OUT; g.lineWidth = 2.6;
        g.fillStyle = '#d9ffff'; g.beginPath(); g.arc(cx - 10, cy - 8, 5.5, 0, Math.PI * 2); g.arc(cx + 10, cy - 8, 5.5, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#143847'; g.beginPath(); g.arc(cx - 10, cy - 8, 2.4, 0, Math.PI * 2); g.arc(cx + 10, cy - 8, 2.4, 0, Math.PI * 2); g.fill();
      });
    } else if (type === 'celuluk') {
      c = make(96, 112, g => {
        const cx = 48, by = 100 + bob;
        g.strokeStyle = OUT; g.lineWidth = 3;
        g.fillStyle = '#33293b'; g.beginPath(); g.roundRect(cx - 16, by - 46, 32, 42, 8); g.fill(); g.stroke();
        g.fillStyle = '#f0e6d2'; g.fillRect(cx - 15, by - 38, 30, 8); g.strokeRect(cx - 15, by - 38, 30, 8);
        g.fillStyle = gRad(g, cx - 5, by - 76, 4, cx, by - 72, 24, [[0, '#f5ebd6'], [1, '#bfb29b']]);
        g.beginPath(); g.ellipse(cx, by - 72, 21, 20, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#241c29'; g.beginPath(); g.arc(cx, by - 82, 20, Math.PI * 1.05, Math.PI * 1.95); g.fill(); g.stroke();
        g.fillStyle = '#ff5a6e'; g.beginPath(); g.arc(cx - 8, by - 72, 5, 0, Math.PI * 2); g.arc(cx + 8, by - 72, 5, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#2b1a17'; g.beginPath(); g.ellipse(cx, by - 58, 9, 4, 0, 0, Math.PI * 2); g.fill();
      });
    } else if (type === 'bajangLaut') {
      c = make(96, 112, g => {
        const cx = 48, cy = 62 + bob * 1.4;
        g.strokeStyle = OUT; g.lineWidth = 3;
        g.fillStyle = gRad(g, cx - 6, cy - 8, 4, cx, cy, 34, [[0, '#a8f7f5'], [0.55, '#3aa3b5'], [1, '#1b5a6e']]);
        g.beginPath(); g.moveTo(cx, cy - 36); g.quadraticCurveTo(cx + 34, cy - 8, cx + 24, cy + 32); g.quadraticCurveTo(cx, cy + 44, cx - 24, cy + 32); g.quadraticCurveTo(cx - 34, cy - 8, cx, cy - 36); g.closePath(); g.fill(); g.stroke();
        g.fillStyle = '#e8ffff'; g.beginPath(); g.arc(cx, cy - 30, 12, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#ffd766'; g.beginPath(); g.arc(cx - 10, cy - 6, 5, 0, Math.PI * 2); g.arc(cx + 10, cy - 6, 5, 0, Math.PI * 2); g.fill(); g.stroke();
      });
    } else if (type === 'bayangKala') {
      c = make(96, 112, g => {
        const cx = 48, cy = 60 + bob * 1.5;
        g.strokeStyle = OUT; g.lineWidth = 3;
        g.fillStyle = gRad(g, cx, cy, 6, cx, cy, 36, [[0, '#6a4c9e'], [0.6, '#2d1e47'], [1, '#120b21']]);
        g.beginPath(); g.arc(cx, cy, 28, 0, Math.PI * 2); g.fill(); g.stroke();
        g.strokeStyle = '#f2c55c'; g.lineWidth = 3;
        g.beginPath(); g.arc(cx, cy, 32, 0, Math.PI * 2); g.stroke();
        g.fillStyle = '#ffe98a'; g.beginPath(); g.arc(cx - 9, cy - 4, 5, 0, Math.PI * 2); g.arc(cx + 9, cy - 4, 5, 0, Math.PI * 2); g.fill();
      });
    }
    return enemyCache[key] = c;
  }

  // ---------- 3. 4 BOS NUSANTARA STYLIZED 2.5D HD ----------
  const bossCache = {};
  function buatBosHD(id, state, frame) {
    const key = `${id}_${state}_${frame}`;
    if (bossCache[key]) return bossCache[key];
    const lemas = state === 'lumpuh' || state === 'kalah';
    const raung = state === 'raung' || state === 'semprot';
    const bob = lemas ? 10 : (frame % 2 ? -4 : 0);
    let c;

    if (id === 'buto') {
      c = make(192, 192, g => {
        const cx = 96, by = 180 + bob;
        g.strokeStyle = OUT; g.lineWidth = 4;
        // Kaki kekar raksasa
        g.fillStyle = '#4e7d34'; g.beginPath(); g.roundRect(cx - 34, by - 42, 26, 42, 8); g.roundRect(cx + 8, by - 42, 26, 42, 8); g.fill(); g.stroke();
        // Tubuh raksasa hijau lumut
        g.fillStyle = gRad(g, cx - 14, by - 102, 10, cx, by - 88, 66, [[0, '#8cc452'], [0.55, '#598f38'], [1, '#345c22']]);
        g.beginPath(); g.ellipse(cx, by - 86, 52, 54, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        // Kain merah-emas raksasa
        g.fillStyle = '#8f2924'; g.beginPath(); g.roundRect(cx - 46, by - 64, 92, 30, 8); g.fill(); g.stroke();
        g.fillStyle = '#f2c55c'; g.fillRect(cx - 44, by - 64, 88, 7); g.strokeRect(cx - 44, by - 64, 88, 7);
        // Lengan berotot + gelang emas
        for (const s of [-1, 1]) {
          g.fillStyle = '#598f38'; g.beginPath(); g.ellipse(cx + s * 56, by - (raung ? 106 : 80), 18, 32, s * (raung ? -0.45 : 0.2), 0, Math.PI * 2); g.fill(); g.stroke();
          g.fillStyle = '#f2c55c'; g.beginPath(); g.roundRect(cx + s * 56 - 14, by - (raung ? 96 : 68), 28, 8, 3); g.fill(); g.stroke();
        }
        // Kepala Buto Ijo + taring + rambut lebat
        g.fillStyle = '#241b1a'; g.beginPath(); g.arc(cx, by - 140, 36, Math.PI * 0.9, Math.PI * 2.1); g.fill(); g.stroke();
        g.fillStyle = gRad(g, cx - 8, by - 140, 6, cx, by - 134, 36, [[0, '#96cf5b'], [1, '#4c7d2f']]);
        g.beginPath(); g.ellipse(cx, by - 132, 32, 28, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        // Mata & mulut bertaring
        if (lemas) {
          g.strokeStyle = OUT; g.lineWidth = 4;
          for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 16 - 5, by - 136); g.lineTo(cx + s * 16 + 5, by - 136); g.stroke(); }
        } else {
          for (const s of [-1, 1]) {
            g.fillStyle = '#ffd766'; g.beginPath(); g.arc(cx + s * 13, by - 136, 6.5, 0, Math.PI * 2); g.fill(); g.stroke();
            g.fillStyle = '#24130d'; g.beginPath(); g.arc(cx + s * 13, by - 136, 2.8, 0, Math.PI * 2); g.fill();
          }
        }
        g.fillStyle = '#3b1514'; g.beginPath(); g.ellipse(cx, by - 116, raung ? 18 : 14, raung ? 12 : 7, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#fffaf0';
        for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 10 - 4, by - 113); g.lineTo(cx + s * 10, by - 125); g.lineTo(cx + s * 10 + 4, by - 113); g.closePath(); g.fill(); g.stroke(); }
      });
    } else if (id === 'nakhoda') {
      c = make(192, 192, g => {
        const cx = 96, by = 180 + bob;
        g.strokeStyle = OUT; g.lineWidth = 4;
        // Mantel nakhoda batu berkerak laut
        g.fillStyle = gLin(g, cx - 48, by - 128, cx + 48, by - 10, [[0, '#8d99a3'], [0.5, '#64707a'], [1, '#3d464f']]);
        g.beginPath(); g.moveTo(cx - 38, by - 120); g.lineTo(cx + 38, by - 120); g.lineTo(cx + 50, by - 12); g.lineTo(cx - 50, by - 12); g.closePath(); g.fill(); g.stroke();
        // Retakan energi batu samudra (cyan)
        g.strokeStyle = lemas ? '#5a6e75' : '#6beeff'; g.lineWidth = 3;
        g.beginPath(); g.moveTo(cx, by - 106); g.lineTo(cx - 8, by - 82); g.lineTo(cx + 10, by - 66); g.moveTo(cx, by - 92); g.lineTo(cx + 16, by - 84); g.stroke();
        // Bahu & topi nakhoda megah
        g.strokeStyle = OUT; g.lineWidth = 4;
        g.fillStyle = '#b8964e'; g.beginPath(); g.roundRect(cx - 48, by - 122, 96, 12, 4); g.fill(); g.stroke();
        g.fillStyle = gRad(g, cx - 8, by - 144, 6, cx, by - 138, 30, [[0, '#b5bfc7'], [1, '#68737d']]);
        g.beginPath(); g.ellipse(cx, by - 138, 28, 25, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        // Topi nakhoda
        g.fillStyle = '#47525c'; g.beginPath(); g.moveTo(cx - 42, by - 152); g.quadraticCurveTo(cx, by - 186, cx + 42, by - 152); g.closePath(); g.fill(); g.stroke();
        g.fillStyle = '#e3b34f'; g.fillRect(cx - 28, by - 156, 56, 6);
        if (!lemas) {
          g.fillStyle = '#7ff7ff'; g.beginPath(); g.arc(cx - 10, by - 138, 5, 0, Math.PI * 2); g.arc(cx + 10, by - 138, 5, 0, Math.PI * 2); g.fill();
        }
      });
    } else if (id === 'penjaga') {
      c = make(192, 192, g => {
        const cx = 96, by = 180 + bob;
        g.strokeStyle = OUT; g.lineWidth = 4;
        // Rambut panjang berkibar gelap
        g.fillStyle = '#1f161c'; g.beginPath(); g.roundRect(cx - 38, by - 158, 76, 80, 22); g.fill(); g.stroke();
        // Tubuh batu vulkanik berotot + retakan magma menyala
        g.fillStyle = gRad(g, cx - 10, by - 96, 8, cx, by - 88, 58, [[0, '#7d6b6d'], [0.6, '#57484b'], [1, '#33282c']]);
        g.beginPath(); g.roundRect(cx - 44, by - 122, 88, 96, 20); g.fill(); g.stroke();
        // Kain merah-emas Sangkuriang
        g.fillStyle = '#8a2b26'; g.beginPath(); g.roundRect(cx - 42, by - 60, 84, 34, 6); g.fill(); g.stroke();
        g.fillStyle = '#f2c55c'; g.fillRect(cx - 42, by - 60, 84, 7);
        // Retakan bara lava di dada
        g.strokeStyle = lemas ? '#7a4a3a' : '#ff942e'; g.lineWidth = 4;
        g.beginPath(); g.moveTo(cx - 16, by - 108); g.lineTo(cx, by - 92); g.lineTo(cx + 18, by - 104); g.moveTo(cx, by - 92); g.lineTo(cx, by - 68); g.stroke();
        // Kepala & iket merah-emas
        g.strokeStyle = OUT; g.lineWidth = 4;
        g.fillStyle = '#6e5c5e'; g.beginPath(); g.ellipse(cx, by - 140, 28, 25, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#8c2d26'; g.beginPath(); g.roundRect(cx - 30, by - 164, 60, 14, 6); g.fill(); g.stroke();
        g.fillStyle = '#f2c55c'; g.fillRect(cx - 28, by - 154, 56, 4);
        if (!lemas) {
          g.fillStyle = '#ffcf54'; g.beginPath(); g.arc(cx - 10, by - 140, 5, 0, Math.PI * 2); g.arc(cx + 10, by - 140, 5, 0, Math.PI * 2); g.fill();
        }
      });
    } else if (id === 'durgasana') {
      c = make(192, 192, g => {
        const cx = 96, by = 178 + bob;
        const batu = state === 'kalah';
        g.strokeStyle = OUT; g.lineWidth = 4;
        // Jubah dukun ungu-hitam lebar melayang
        g.fillStyle = batu ? '#a6a4ad' : gLin(g, cx, by - 130, cx, by, [[0, '#463861'], [0.6, '#271e38'], [1, '#140f1f']]);
        g.beginPath(); g.moveTo(cx - 28, by - 122); g.lineTo(cx + 28, by - 122); g.lineTo(cx + 58, by - 6); g.lineTo(cx - 58, by - 6); g.closePath(); g.fill(); g.stroke();
        // Selendang tengah emas
        g.fillStyle = batu ? '#8c8a91' : '#d9a657'; g.fillRect(cx - 10, by - 120, 20, 112); g.strokeRect(cx - 10, by - 120, 20, 112);
        // Lengan terangkat memanggil ilmu
        for (const s of [-1, 1]) {
          g.fillStyle = batu ? '#949299' : '#3a2e52';
          g.beginPath(); g.ellipse(cx + s * 46, by - (lemas ? 72 : 108), 14, 28, s * (lemas ? 0.3 : -0.8), 0, Math.PI * 2); g.fill(); g.stroke();
        }
        // Kepala, janggut perak panjang, mahkota tinggi & permata ungu
        g.fillStyle = batu ? '#c2c0c7' : '#c4906a'; g.beginPath(); g.ellipse(cx, by - 140, 24, 24, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = batu ? '#d8d6dc' : '#e6e0d4'; g.beginPath(); g.moveTo(cx - 16, by - 128); g.lineTo(cx + 16, by - 128); g.lineTo(cx, by - 96); g.closePath(); g.fill(); g.stroke();
        g.fillStyle = batu ? '#8c8a91' : '#2a203d'; g.beginPath(); g.moveTo(cx - 26, by - 154); g.lineTo(cx - 14, by - 184); g.lineTo(cx + 14, by - 184); g.lineTo(cx + 26, by - 154); g.closePath(); g.fill(); g.stroke();
        g.fillStyle = batu ? '#706e75' : '#c978ff'; g.beginPath(); g.arc(cx, by - 166, 7, 0, Math.PI * 2); g.fill(); g.stroke();
        if (!lemas) {
          g.fillStyle = '#ff4d6d'; g.beginPath(); g.arc(cx - 9, by - 141, 4.5, 0, Math.PI * 2); g.arc(cx + 9, by - 141, 4.5, 0, Math.PI * 2); g.fill();
        }
      });
    } else if (id === 'naga') {
      c = make(192, 192, g => {
        const cx = 96, by = 178 + bob;
        const kalah = state === 'kalah';
        g.strokeStyle = OUT; g.lineWidth = 4;
        // Ekor & tubuh naga air melingkar anggun
        g.fillStyle = kalah ? '#648591' : gRad(g, cx - 18, by - 58, 10, cx, by - 48, 74, [[0, '#6ed1db'], [0.55, '#2b8a9c'], [1, '#174e5e']]);
        g.beginPath(); g.ellipse(cx, by - 46, 68, 38, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        // Punggung bersisik emas berkilau
        g.fillStyle = kalah ? '#96a8ad' : '#f2c55c';
        for (let i = -3; i <= 3; i++) {
          g.beginPath(); g.moveTo(cx + i * 16 - 6, by - 76); g.lineTo(cx + i * 16, by - 92); g.lineTo(cx + i * 16 + 6, by - 76); g.closePath(); g.fill(); g.stroke();
        }
        // Leher melengkung + dada sisik biru muda
        g.fillStyle = kalah ? '#73949e' : gLin(g, cx - 22, by - 134, cx + 22, by - 50, [[0, '#46b0bf'], [1, '#1e697a']]);
        g.beginPath(); g.roundRect(cx - 26, by - 128, 52, 74, 22); g.fill(); g.stroke();
        g.fillStyle = kalah ? '#9bb0b5' : '#b8f2f5';
        g.beginPath(); g.roundRect(cx - 12, by - 118, 24, 56, 10); g.fill(); g.stroke();
        // Surai ombak di sisi kepala
        for (const s of [-1, 1]) {
          g.fillStyle = kalah ? '#89a3ab' : '#7fd8e8';
          g.beginPath(); g.moveTo(cx + s * 22, by - 144); g.quadraticCurveTo(cx + s * 64, by - 150 + (frame ? -6 : 6), cx + s * 52, by - 108); g.quadraticCurveTo(cx + s * 36, by - 116, cx + s * 22, by - 116); g.closePath(); g.fill(); g.stroke();
        }
        // Tanduk emas melengkung khas naga Nusantara
        for (const s of [-1, 1]) {
          g.fillStyle = '#f2c55c';
          g.beginPath(); g.moveTo(cx + s * 16, by - 148); g.quadraticCurveTo(cx + s * 34, by - 178, cx + s * 42, by - 166); g.quadraticCurveTo(cx + s * 26, by - 158, cx + s * 24, by - 140); g.closePath(); g.fill(); g.stroke();
        }
        // Kepala naga
        g.fillStyle = kalah ? '#7a98a3' : gRad(g, cx - 8, by - 142, 6, cx, by - 134, 38, [[0, '#8fe3e8'], [0.55, '#3393a6'], [1, '#1a5666']]);
        g.beginPath(); g.ellipse(cx, by - 134, 34, 26, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        // Mata berkilau emas (tertutup saat lumpuh/kalah)
        if (lemas) {
          g.strokeStyle = OUT; g.lineWidth = 4;
          g.beginPath(); g.moveTo(cx - 19, by - 134); g.lineTo(cx - 7, by - 134); g.moveTo(cx + 7, by - 134); g.lineTo(cx + 19, by - 134); g.stroke();
        } else {
          g.fillStyle = '#ffe98a'; g.beginPath(); g.ellipse(cx - 13, by - 136, 7, 5, 0.2, 0, Math.PI * 2); g.ellipse(cx + 13, by - 136, 7, 5, -0.2, 0, Math.PI * 2); g.fill(); g.stroke();
          g.fillStyle = '#143847'; g.beginPath(); g.arc(cx - 13, by - 136, 2.8, 0, Math.PI * 2); g.arc(cx + 13, by - 136, 2.8, 0, Math.PI * 2); g.fill();
        }
        if (raung) {
          g.fillStyle = '#6fe6f5'; g.beginPath(); g.ellipse(cx, by - 118, 16, 8, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        }
      });
    } else if (id === 'rangda') {
      c = make(192, 192, g => {
        const cx = 96, by = 180 + bob;
        const kalah = state === 'kalah';
        g.strokeStyle = OUT; g.lineWidth = 4;
        // Kain poleng & putih berkibar
        g.fillStyle = kalah ? '#8a828f' : gLin(g, cx - 44, by - 96, cx + 44, by, [[0, '#ede5d5'], [0.55, '#4c3657'], [1, '#241a2b']]);
        g.beginPath(); g.moveTo(cx - 34, by - 96); g.lineTo(cx + 34, by - 96); g.lineTo(cx + 56, by - 4); g.lineTo(cx - 56, by - 4); g.closePath(); g.fill(); g.stroke();
        // Rambut putih panjang tergerai kiri & kanan
        for (const s of [-1, 1]) {
          g.fillStyle = '#ebe4d6';
          g.beginPath(); g.moveTo(cx + s * 22, by - 144); g.quadraticCurveTo(cx + s * 68, by - 116, cx + s * 58, by - 34); g.quadraticCurveTo(cx + s * 36, by - 54, cx + s * 28, by - 100); g.closePath(); g.fill(); g.stroke();
        }
        // Mahkota emas megah
        g.fillStyle = gLin(g, cx, by - 178, cx, by - 142, [[0, '#ffe88a'], [1, '#c48b2b']]);
        g.beginPath(); g.moveTo(cx - 32, by - 144); g.lineTo(cx - 18, by - 172); g.lineTo(cx, by - 180); g.lineTo(cx + 18, by - 172); g.lineTo(cx + 32, by - 144); g.closePath(); g.fill(); g.stroke();
        // Topeng Rangda berwibawa merah-emas
        g.fillStyle = kalah ? '#967c78' : gRad(g, cx - 8, by - 134, 6, cx, by - 126, 38, [[0, '#e35c4b'], [0.65, '#a82a24'], [1, '#5e1412']]);
        g.beginPath(); g.ellipse(cx, by - 126, 32, 28, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        if (lemas) {
          g.beginPath(); g.moveTo(cx - 18, by - 128); g.lineTo(cx - 6, by - 128); g.moveTo(cx + 6, by - 128); g.lineTo(cx + 18, by - 128); g.stroke();
        } else {
          g.fillStyle = '#ffe98a'; g.beginPath(); g.arc(cx - 12, by - 129, 7, 0, Math.PI * 2); g.arc(cx + 12, by - 129, 7, 0, Math.PI * 2); g.fill(); g.stroke();
          g.fillStyle = '#24130d'; g.beginPath(); g.arc(cx - 12, by - 129, 3, 0, Math.PI * 2); g.arc(cx + 12, by - 129, 3, 0, Math.PI * 2); g.fill();
        }
        g.fillStyle = '#fffaf0';
        for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 10 - 4, by - 114); g.lineTo(cx + s * 10, by - 102); g.lineTo(cx + s * 10 + 4, by - 114); g.closePath(); g.fill(); g.stroke(); }
        if (raung) { g.fillStyle = '#e83828'; g.beginPath(); g.ellipse(cx, by - 96, 10, 18, 0, 0, Math.PI * 2); g.fill(); g.stroke(); }
      });
    } else if (id === 'ombak') {
      c = make(192, 192, g => {
        const cx = 96, by = 180 + bob;
        const kalah = state === 'kalah';
        g.strokeStyle = OUT; g.lineWidth = 4;
        // Gelombang dasar berbusa
        g.fillStyle = kalah ? '#688894' : gRad(g, cx, by - 46, 10, cx, by - 36, 78, [[0, '#9bf5f5'], [0.55, '#2f98ab'], [1, '#185466']]);
        g.beginPath(); g.ellipse(cx, by - 38, 72, 34, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        // Tubuh zirah karang & ombak
        g.fillStyle = kalah ? '#7c99a3' : gLin(g, cx - 40, by - 122, cx + 40, by - 40, [[0, '#5ad6eb'], [1, '#1e697d']]);
        g.beginPath(); g.roundRect(cx - 40, by - 120, 80, 78, 22); g.fill(); g.stroke();
        // Bahu & lengan ombak besar
        for (const s of [-1, 1]) {
          g.fillStyle = kalah ? '#88a3ad' : '#7fe8f2';
          g.beginPath(); g.ellipse(cx + s * 54, by - (raung ? 114 : 88), 20, 32, s * (raung ? -0.5 : 0.25), 0, Math.PI * 2); g.fill(); g.stroke();
        }
        // Kepala & mahkota karang emas
        g.fillStyle = kalah ? '#8ca6b0' : gRad(g, cx - 8, by - 144, 6, cx, by - 138, 34, [[0, '#b8f7f7'], [1, '#26788c']]);
        g.beginPath(); g.ellipse(cx, by - 138, 30, 24, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#f2c55c';
        g.beginPath(); g.moveTo(cx - 28, by - 152); g.lineTo(cx - 18, by - 178); g.lineTo(cx, by - 166); g.lineTo(cx + 18, by - 178); g.lineTo(cx + 28, by - 152); g.closePath(); g.fill(); g.stroke();
        if (lemas) {
          g.beginPath(); g.moveTo(cx - 18, by - 138); g.lineTo(cx - 6, by - 138); g.moveTo(cx + 6, by - 138); g.lineTo(cx + 18, by - 138); g.stroke();
        } else {
          g.fillStyle = '#ffe98a'; g.beginPath(); g.arc(cx - 12, by - 140, 6.5, 0, Math.PI * 2); g.arc(cx + 12, by - 140, 6.5, 0, Math.PI * 2); g.fill(); g.stroke();
        }
      });
    } else if (id === 'kala') {
      c = make(192, 192, g => {
        const cx = 96, cy = 98 + bob;
        const kalah = state === 'kalah';
        g.strokeStyle = OUT; g.lineWidth = 4;
        // Cincin gerhana matahari emas di belakang Batara Kala
        g.fillStyle = gRad(g, cx, cy, 48, cx, cy, 86, [[0, '#120d1f'], [0.68, '#120d1f'], [0.82, '#ffd766'], [0.94, '#ff9a2e'], [1, 'rgba(255,160,40,0)']]);
        g.beginPath(); g.arc(cx, cy, 86, 0, Math.PI * 2); g.fill();
        // Tangan kanan-kiri raksasa bergelang emas
        for (const s of [-1, 1]) {
          g.fillStyle = kalah ? '#5e586b' : '#4a3166';
          g.beginPath(); g.ellipse(cx + s * 62, cy + 28, 18, 26, s * 0.3, 0, Math.PI * 2); g.fill(); g.stroke();
          g.fillStyle = '#f2c55c'; g.beginPath(); g.roundRect(cx + s * 62 - 14, cy + 16, 28, 8, 3); g.fill(); g.stroke();
        }
        // Kepala agung Batara Kala bergaya ukiran candi Nusantara
        g.fillStyle = kalah ? '#6b6478' : gRad(g, cx - 10, cy - 12, 8, cx, cy, 56, [[0, '#78509e'], [0.55, '#472c66'], [1, '#221336']]);
        g.beginPath(); g.ellipse(cx, cy + 2, 50, 44, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        // Mahkota emas megah
        g.fillStyle = gLin(g, cx, cy - 72, cx, cy - 30, [[0, '#fff0a8'], [0.5, '#f2c55c'], [1, '#b87d1e']]);
        g.beginPath(); g.moveTo(cx - 44, cy - 30); g.lineTo(cx - 28, cy - 62); g.lineTo(cx, cy - 76); g.lineTo(cx + 28, cy - 62); g.lineTo(cx + 44, cy - 30); g.closePath(); g.fill(); g.stroke();
        // Mata gerhana
        if (lemas) {
          g.strokeStyle = '#ffe08a'; g.lineWidth = 4;
          g.beginPath(); g.moveTo(cx - 28, cy - 8); g.lineTo(cx - 10, cy - 8); g.moveTo(cx + 10, cy - 8); g.lineTo(cx + 28, cy - 8); g.stroke();
        } else {
          g.fillStyle = '#ffe98a'; g.beginPath(); g.arc(cx - 19, cy - 8, 10, 0, Math.PI * 2); g.arc(cx + 19, cy - 8, 10, 0, Math.PI * 2); g.fill(); g.stroke();
          g.fillStyle = '#b81d18'; g.beginPath(); g.arc(cx - 19, cy - 8, 4.5, 0, Math.PI * 2); g.arc(cx + 19, cy - 8, 4.5, 0, Math.PI * 2); g.fill();
        }
        // Mulut gerhana + taring + cahaya matahari di dalam saat raung/kalah
        g.fillStyle = '#14091c'; g.beginPath(); g.ellipse(cx, cy + 22, 28, raung ? 20 : 12, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        if (raung || kalah) { g.fillStyle = '#ffd766'; g.beginPath(); g.arc(cx, cy + 22, kalah ? 14 : 11, 0, Math.PI * 2); g.fill(); }
        g.fillStyle = '#fffaf0';
        for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 16 - 5, cy + 12); g.lineTo(cx + s * 16, cy + 26); g.lineTo(cx + s * 16 + 5, cy + 12); g.closePath(); g.fill(); g.stroke(); }
      });
    }
    return bossCache[key] = c;
  }

  SpritesHD.setEkstra({ getEnemy: buatMusuhHD, getBoss: buatBosHD });

  // ---------- 4. PROPERTI & ARSITEKTUR HD UNTUK BAB 1-4 ----------
  // Turunkan pohon hutan (pohonC, pohonD, semakHutan) dari tekstur daun lukisan beringin/pohon asli saat termuat!
  function tintHijauHutan(src, rM, gM, bM) {
    return make(src.width, src.height, g => {
      g.drawImage(src, 0, 0);
      g.globalCompositeOperation = 'multiply';
      g.fillStyle = `rgb(${Math.round(rM * 255)},${Math.round(gM * 255)},${Math.round(bM * 255)})`;
      g.fillRect(0, 0, src.width, src.height);
      g.globalCompositeOperation = 'destination-in';
      g.drawImage(src, 0, 0);
    });
  }
  SpritesHD.onLoad(k => {
    if (k === 'pohonA' && SpritesHD.imgs.pohonA) SpritesHD.daftarObj('pohonC', tintHijauHutan(SpritesHD.imgs.pohonA, 0.56, 0.80, 0.78), { w: 54, h: 60, zOff: -2 });
    if (k === 'pohonB' && SpritesHD.imgs.pohonB) SpritesHD.daftarObj('pohonD', tintHijauHutan(SpritesHD.imgs.pohonB, 0.62, 0.84, 0.82), { w: 54, h: 60, zOff: -2 });
    if (k === 'semak' && SpritesHD.imgs.semak) SpritesHD.daftarObj('semakHutan', tintHijauHutan(SpritesHD.imgs.semak, 0.58, 0.82, 0.78), { w: 26, h: 20, zOff: -1 });
  });

  // Candi Utama & Candi Kecil (Prambanan/Jawa Kuno)
  const candiUtama = make(280, 260, g => {
    const tiers = [[24, 210, 232, 38], [42, 174, 196, 38], [62, 138, 156, 38], [84, 102, 112, 38], [104, 68, 72, 36], [120, 38, 40, 32], [132, 12, 16, 28]];
    for (const [x, y, w, h] of tiers) {
      g.fillStyle = gLin(g, x, y, x + w, y + h, [[0, '#999da3'], [0.55, '#70747b'], [1, '#4c5057']]);
      g.strokeStyle = OUT; g.lineWidth = 3.5;
      g.beginPath(); g.roundRect(x, y, w, h, 4); g.fill(); g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.16)'; g.fillRect(x + 4, y + 3, w - 8, 5);
    }
    // Pintu gerbang gelap + hiasan kala emas
    g.fillStyle = '#1f1b26'; g.beginPath(); g.roundRect(110, 156, 60, 92, 6); g.fill(); g.stroke();
    g.fillStyle = '#c9952f'; g.beginPath(); g.roundRect(102, 144, 76, 16, 4); g.fill(); g.stroke();
    // Lumut hijau alami
    g.fillStyle = 'rgba(84, 125, 68, 0.55)';
    for (const [mx, my, mw] of [[48, 206, 28], [198, 170, 24], [76, 134, 22], [164, 100, 18]]) { g.beginPath(); g.ellipse(mx, my, mw, 6, 0, 0, Math.PI * 2); g.fill(); }
  });
  SpritesHD.daftarObj('candi', candiUtama, { w: 136, h: 126, zOff: -12 });

  const candiKecil = make(140, 190, g => {
    const tiers = [[18, 154, 104, 26], [28, 128, 84, 28], [38, 96, 64, 34], [48, 66, 44, 32], [58, 38, 24, 30], [65, 14, 10, 26]];
    for (const [x, y, w, h] of tiers) {
      g.fillStyle = gLin(g, x, y, x + w, y + h, [[0, '#a39d90'], [0.6, '#7a756b'], [1, '#545048']]);
      g.strokeStyle = OUT; g.lineWidth = 3;
      g.beginPath(); g.roundRect(x, y, w, h, 3); g.fill(); g.stroke();
    }
    g.fillStyle = '#292426'; g.fillRect(58, 104, 24, 34); g.strokeRect(58, 104, 24, 34);
  });
  SpritesHD.daftarObj('candiKecil', candiKecil, { w: 46, h: 64, zOff: -4 });

  // Gerbang Istana Kotaraja megah (merah & emas)
  const gerbangIstana = make(320, 240, g => {
    g.fillStyle = gLin(g, 10, 130, 310, 228, [[0, '#bd624a'], [1, '#7d392b']]);
    g.strokeStyle = OUT; g.lineWidth = 3.5;
    g.beginPath(); g.roundRect(12, 126, 296, 102, 4); g.fill(); g.stroke();
    g.fillStyle = '#e8ba54'; g.fillRect(10, 120, 300, 10); g.strokeRect(10, 120, 300, 10);
    // Menara gerbang tengah & atap joglo merah berlapis
    g.fillStyle = '#8f242e'; g.beginPath(); g.roundRect(86, 86, 148, 142, 4); g.fill(); g.stroke();
    g.fillStyle = '#472216'; g.beginPath(); g.roundRect(124, 136, 72, 92, 6); g.fill(); g.stroke();
    g.fillStyle = '#b87a42'; g.fillRect(128, 140, 30, 86); g.fillRect(162, 140, 30, 86); g.strokeRect(128, 140, 30, 86); g.strokeRect(162, 140, 30, 86);
    g.fillStyle = gLin(g, 160, 44, 160, 106, [[0, '#b53c42'], [1, '#6e1d25']]);
    g.beginPath(); g.moveTo(160, 42); g.lineTo(276, 98); g.lineTo(44, 98); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(160, 14); g.lineTo(232, 60); g.lineTo(88, 60); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#ffd766'; g.beginPath(); g.arc(160, 14, 9, 0, Math.PI * 2); g.fill(); g.stroke();
  });
  SpritesHD.daftarObj('gerbangIstana', gerbangIstana, { w: 172, h: 126, zOff: -12 });

  // Kapal Batu (Malin Kundang) & Perahu Nelayan
  const kapalBatu = make(280, 220, g => {
    g.strokeStyle = OUT; g.lineWidth = 3.5;
    // Tiang & layar batu terkoyak
    g.fillStyle = '#525b63'; g.fillRect(134, 24, 12, 128); g.strokeRect(134, 24, 12, 128);
    g.fillStyle = gLin(g, 82, 34, 200, 124, [[0, '#b2bcc4'], [1, '#75808a']]);
    g.beginPath(); g.moveTo(84, 38); g.quadraticCurveTo(148, 28, 204, 42); g.quadraticCurveTo(188, 92, 198, 124); g.quadraticCurveTo(138, 114, 82, 122); g.closePath(); g.fill(); g.stroke();
    // Lambung kapal batu besar
    g.fillStyle = gLin(g, 20, 130, 260, 208, [[0, '#808b94'], [0.6, '#5c666e'], [1, '#3b434a']]);
    g.beginPath(); g.moveTo(14, 138); g.lineTo(266, 134); g.lineTo(236, 204); g.lineTo(46, 204); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#475057'; g.beginPath(); g.roundRect(38, 108, 72, 34, 4); g.fill(); g.stroke();
  });
  SpritesHD.daftarObj('kapal', kapalBatu, { w: 144, h: 112, zOff: -12 });

  const perahu = make(150, 80, g => {
    g.fillStyle = gLin(g, 16, 24, 134, 68, [[0, '#b5814c'], [1, '#6e4726']]);
    g.strokeStyle = OUT; g.lineWidth = 3;
    g.beginPath(); g.moveTo(8, 36); g.lineTo(142, 36); g.quadraticCurveTo(122, 68, 75, 68); g.quadraticCurveTo(28, 68, 8, 36); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#d9b57e'; g.fillRect(34, 36, 82, 7); g.strokeRect(34, 36, 82, 7);
  });
  SpritesHD.daftarObj('perahu', perahu, { w: 54, h: 28, zOff: -2 });

  // Gua Kawah (Perahu Terbalik / Tangkuban Perahu)
  const guaKawah = make(300, 200, g => {
    g.strokeStyle = OUT; g.lineWidth = 3.5;
    g.fillStyle = gLin(g, 150, 22, 150, 186, [[0, '#786366'], [0.6, '#524245'], [1, '#332629']]);
    g.beginPath(); g.moveTo(16, 186); g.lineTo(54, 56); g.quadraticCurveTo(150, 18, 246, 56); g.lineTo(284, 186); g.closePath(); g.fill(); g.stroke();
    // Mulut gua menyala bara
    g.fillStyle = gRad(g, 150, 160, 8, 150, 154, 46, [[0, '#ffe282'], [0.45, '#ff7a24'], [0.85, '#6e1e16'], [1, '#241112']]);
    g.beginPath(); g.arc(150, 186, 44, Math.PI, Math.PI * 2); g.closePath(); g.fill(); g.stroke();
  });
  SpritesHD.daftarObj('guaKawah', guaKawah, { w: 162, h: 108, zOff: -12 });

  // Pinus, Bakau, Kebun Teh, Menhir, Tumang, Kelir, Peti, Meriam, Lonceng
  SpritesHD.daftarObj('pinus', make(150, 210, g => {
    g.fillStyle = '#63402b'; g.strokeStyle = OUT; g.lineWidth = 3;
    g.fillRect(67, 148, 16, 52); g.strokeRect(67, 148, 16, 52);
    for (const [y, w, h, c1, c2] of [[116, 118, 52, '#3d7047', '#24472e'], [80, 96, 50, '#4c8754', '#2c5938'], [46, 72, 46, '#5da162', '#386e42'], [16, 48, 42, '#75bd72', '#4a8752']]) {
      g.fillStyle = gLin(g, 75, y, 75, y + h, [[0, c1], [1, c2]]);
      g.beginPath(); g.moveTo(75, y); g.lineTo(75 + w / 2, y + h); g.quadraticCurveTo(75, y + h + 8, 75 - w / 2, y + h); g.closePath(); g.fill(); g.stroke();
    }
  }), { w: 46, h: 64, zOff: -2 });

  SpritesHD.daftarObj('bakau', make(180, 190, g => {
    g.strokeStyle = '#4f3e2c'; g.lineWidth = 6;
    for (const [x1, x2] of [[84, 52], [88, 72], [92, 108], [96, 128]]) { g.beginPath(); g.moveTo(x1, 118); g.quadraticCurveTo((x1 + x2) / 2, 144, x2, 178); g.stroke(); }
    g.fillStyle = '#5e4b36'; g.strokeStyle = OUT; g.lineWidth = 3;
    g.beginPath(); g.roundRect(80, 88, 20, 46, 6); g.fill(); g.stroke();
    for (const [cx, cy, r, col] of [[60, 76, 36, '#38633e'], [120, 78, 36, '#335c39'], [90, 56, 44, '#4d7d4b'], [90, 44, 28, '#6ca15d']]) {
      g.fillStyle = col; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill(); g.stroke();
    }
  }), { w: 58, h: 62, zOff: -2 });

  SpritesHD.daftarObj('teh', make(140, 72, g => {
    g.fillStyle = gLin(g, 70, 12, 70, 64, [[0, '#85ba50'], [0.55, '#598f3a'], [1, '#3b6629']]);
    g.strokeStyle = OUT; g.lineWidth = 3;
    g.beginPath(); g.roundRect(10, 14, 120, 48, 18); g.fill(); g.stroke();
  }), { w: 40, h: 20, zOff: -2 });

  SpritesHD.daftarObj('menhir', make(100, 160, g => {
    g.fillStyle = gLin(g, 20, 16, 80, 148, [[0, '#99958e'], [0.6, '#6e6a64'], [1, '#474440']]);
    g.strokeStyle = OUT; g.lineWidth = 3.5;
    g.beginPath(); g.moveTo(22, 150); g.lineTo(30, 26); g.quadraticCurveTo(50, 10, 70, 26); g.lineTo(78, 150); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#d9a657'; g.lineWidth = 3; g.strokeRect(42, 62, 16, 28);
  }), { w: 32, h: 52, zOff: -2 });

  SpritesHD.daftarObj('tumang', make(120, 110, g => {
    g.fillStyle = '#736f69'; g.strokeStyle = OUT; g.lineWidth = 3;
    g.beginPath(); g.roundRect(16, 82, 88, 18, 4); g.fill(); g.stroke();
    g.fillStyle = gLin(g, 34, 28, 86, 84, [[0, '#a6a199'], [1, '#6b6761']]);
    g.beginPath(); g.ellipse(54, 62, 24, 22, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.beginPath(); g.arc(76, 40, 16, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = '#c8372d'; g.fillRect(62, 50, 24, 7); g.strokeRect(62, 50, 24, 7);
  }), { w: 38, h: 36, zOff: -2 });

  SpritesHD.daftarObj('kelir', make(220, 160, g => {
    g.fillStyle = '#6d4229'; g.strokeStyle = OUT; g.lineWidth = 3.5;
    g.beginPath(); g.roundRect(10, 12, 200, 138, 6); g.fill(); g.stroke();
    g.fillStyle = gRad(g, 110, 62, 8, 110, 66, 94, [[0, '#fff7cc'], [0.65, '#ffe08a'], [1, '#d9a855']]);
    g.fillRect(22, 22, 176, 88); g.strokeRect(22, 22, 176, 88);
    g.fillStyle = '#8a1f2a'; g.fillRect(10, 110, 200, 38); g.strokeRect(10, 110, 200, 38);
    // Siluet Gunungan wayang di tengah layar kelir
    g.fillStyle = '#3a2117';
    g.beginPath(); g.moveTo(110, 32); g.lineTo(132, 92); g.lineTo(88, 92); g.closePath(); g.fill();
  }), { w: 72, h: 52, zOff: -4 });

  SpritesHD.daftarObj('tembok', make(140, 130, g => {
    g.fillStyle = gLin(g, 10, 28, 130, 122, [[0, '#bd644a'], [1, '#7d3a2c']]);
    g.strokeStyle = OUT; g.lineWidth = 3;
    g.fillRect(6, 28, 128, 94); g.strokeRect(6, 28, 128, 94);
    g.fillStyle = '#e3d6ba';
    for (const bx of [14, 54, 94]) { g.fillRect(bx, 12, 32, 18); g.strokeRect(bx, 12, 32, 18); }
  }), { w: 50, h: 46, zOff: -4 });

  // ---------- 5. PROPERTI SEMENTARA BAB 5 (AKAN DIGANTI PNG LUKISAN SETELAH KUOTA RESET) ----------
  SpritesHD.daftarObj('rumahBatak', make(300, 260, g => {
    g.strokeStyle = OUT; g.lineWidth = 3.5;
    // Tiang panggung kayu
    for (const x of [48, 96, 184, 232]) { g.fillStyle = '#734a2b'; g.fillRect(x, 168, 18, 76); g.strokeRect(x, 168, 18, 76); }
    g.fillStyle = '#573620'; g.beginPath(); g.roundRect(38, 160, 224, 16, 4); g.fill(); g.stroke();
    // Dinding kayu + ukiran gorga merah-hitam-putih
    g.fillStyle = gLin(g, 48, 102, 252, 166, [[0, '#9c6640'], [1, '#663f24']]);
    g.beginPath(); g.roundRect(46, 104, 208, 60, 4); g.fill(); g.stroke();
    g.fillStyle = '#b8322a'; g.fillRect(46, 106, 208, 12); g.strokeRect(46, 106, 208, 12);
    g.fillStyle = '#f0e6d2'; g.fillRect(46, 118, 208, 6);
    g.fillStyle = '#241f26'; g.fillRect(46, 124, 208, 5);
    // Jendela hangat berpendar
    for (const wx of [76, 192]) { g.fillStyle = '#3a2117'; g.fillRect(wx, 134, 30, 22); g.strokeRect(wx, 134, 30, 22); g.fillStyle = '#ffd766'; g.fillRect(wx + 4, 138, 22, 14); }
    // Atap pelana melengkung ijuk gelap
    g.fillStyle = gLin(g, 150, 14, 150, 118, [[0, '#4f4a57'], [0.55, '#36323b'], [1, '#211e24']]);
    g.beginPath(); g.moveTo(16, 16); g.quadraticCurveTo(150, 54, 284, 16); g.lineTo(272, 114); g.lineTo(28, 114); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#b8322a'; g.fillRect(62, 92, 176, 10); g.strokeRect(62, 92, 176, 10);
  }), { w: 112, h: 96, zOff: -8 });

  SpritesHD.daftarObj('lumbungBatak', make(220, 210, g => {
    g.strokeStyle = OUT; g.lineWidth = 3.2;
    for (const x of [42, 158]) { g.fillStyle = '#734a2b'; g.fillRect(x, 136, 16, 62); g.strokeRect(x, 136, 16, 62); }
    g.fillStyle = gLin(g, 36, 86, 184, 140, [[0, '#a66e44'], [1, '#6b4226']]);
    g.beginPath(); g.roundRect(36, 88, 148, 52, 4); g.fill(); g.stroke();
    g.fillStyle = '#b8322a'; g.fillRect(36, 90, 148, 10); g.strokeRect(36, 90, 148, 10);
    g.fillStyle = gLin(g, 110, 14, 110, 96, [[0, '#4f4a57'], [1, '#242029']]);
    g.beginPath(); g.moveTo(18, 18); g.quadraticCurveTo(110, 44, 202, 18); g.lineTo(192, 94); g.lineTo(28, 94); g.closePath(); g.fill(); g.stroke();
  }), { w: 78, h: 74, zOff: -6 });

  SpritesHD.daftarObj('solu', make(200, 90, g => {
    g.strokeStyle = OUT; g.lineWidth = 3;
    g.fillStyle = gLin(g, 16, 30, 184, 76, [[0, '#ad7746'], [1, '#633c20']]);
    g.beginPath(); g.moveTo(10, 32); g.quadraticCurveTo(100, 46, 190, 32); g.quadraticCurveTo(164, 74, 100, 74); g.quadraticCurveTo(36, 74, 10, 32); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#b8322a'; g.fillRect(10, 24, 18, 12); g.strokeRect(10, 24, 18, 12); g.fillRect(172, 24, 18, 12); g.strokeRect(172, 24, 18, 12);
    g.fillStyle = '#f0e6d2'; g.fillRect(46, 40, 108, 6);
  }), { w: 62, h: 28, zOff: -2 });

  SpritesHD.daftarObj('pinusToba', make(150, 210, g => {
    g.fillStyle = '#63402b'; g.strokeStyle = OUT; g.lineWidth = 3;
    g.fillRect(67, 148, 16, 52); g.strokeRect(67, 148, 16, 52);
    for (const [y, w, h, c1, c2] of [[116, 120, 52, '#357362', '#1f473e'], [80, 98, 50, '#448c75', '#285c4e'], [46, 74, 46, '#56a68a', '#357360'], [16, 50, 42, '#6ec2a2', '#478c74']]) {
      g.fillStyle = gLin(g, 75, y, 75, y + h, [[0, c1], [1, c2]]);
      g.beginPath(); g.moveTo(75, y); g.lineTo(75 + w / 2, y + h); g.quadraticCurveTo(75, y + h + 8, 75 - w / 2, y + h); g.closePath(); g.fill(); g.stroke();
    }
  }), { w: 50, h: 66, zOff: -2 });

  SpritesHD.daftarObj('guaDanau', make(300, 210, g => {
    g.strokeStyle = OUT; g.lineWidth = 3.5;
    g.fillStyle = gLin(g, 150, 20, 150, 196, [[0, '#627c8a'], [0.55, '#425866'], [1, '#263640']]);
    g.beginPath(); g.moveTo(16, 196); g.lineTo(54, 48); g.quadraticCurveTo(150, 14, 246, 48); g.lineTo(284, 196); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = gRad(g, 150, 156, 10, 150, 156, 54, [[0, '#5ad6eb'], [0.5, '#1e586e'], [1, '#0e1f2b']]);
    g.beginPath(); g.arc(150, 196, 48, Math.PI, Math.PI * 2); g.closePath(); g.fill(); g.stroke();
  }), { w: 150, h: 104, zOff: -12 });

  // ---------- 6. PROPERTI SEMENTARA BAB 6 (AKAN DIGANTI PNG LUKISAN SETELAH KUOTA RESET) ----------
  SpritesHD.daftarObj('rumahBali', make(280, 240, g => {
    g.strokeStyle = OUT; g.lineWidth = 3.5;
    g.fillStyle = '#857f78'; g.beginPath(); g.roundRect(26, 192, 228, 36, 4); g.fill(); g.stroke();
    g.fillStyle = gLin(g, 36, 114, 244, 196, [[0, '#c46a4a'], [1, '#8a412d']]);
    g.beginPath(); g.roundRect(36, 114, 208, 82, 4); g.fill(); g.stroke();
    g.fillStyle = '#6b3a22'; g.fillRect(114, 130, 52, 66); g.strokeRect(114, 130, 52, 66);
    g.fillStyle = '#e3b34f'; g.fillRect(137, 134, 6, 58);
    for (const wx of [54, 184]) { g.fillStyle = '#3a2117'; g.fillRect(wx, 140, 40, 28); g.strokeRect(wx, 140, 40, 28); g.fillStyle = '#ffd766'; g.fillRect(wx + 4, 144, 32, 20); }
    g.fillStyle = gLin(g, 140, 16, 140, 120, [[0, '#4f4654'], [0.6, '#342e38'], [1, '#1f1b22']]);
    g.beginPath(); g.moveTo(140, 16); g.lineTo(264, 118); g.lineTo(16, 118); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#ffd766'; g.beginPath(); g.arc(140, 16, 8, 0, Math.PI * 2); g.fill(); g.stroke();
  }), { w: 108, h: 90, zOff: -8 });

  const buatCandiBentar = kiri => make(130, 220, g => {
    g.strokeStyle = OUT; g.lineWidth = 3.5;
    g.fillStyle = gLin(g, 10, 16, 120, 212, [[0, '#c46c4c'], [1, '#7d3a2c']]);
    g.beginPath();
    if (kiri) { g.moveTo(96, 14); g.lineTo(122, 14); g.lineTo(122, 212); g.lineTo(14, 212); g.lineTo(56, 98); }
    else { g.moveTo(8, 14); g.lineTo(34, 14); g.lineTo(74, 98); g.lineTo(116, 212); g.lineTo(8, 212); }
    g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#e3b34f'; for (const y of [56, 110, 166]) g.fillRect(kiri ? 52 : 12, y, 66, 8);
  });
  SpritesHD.daftarObj('candiBentarKiri', buatCandiBentar(true), { w: 46, h: 80, zOff: -6 });
  SpritesHD.daftarObj('candiBentarKanan', buatCandiBentar(false), { w: 46, h: 80, zOff: -6 });

  SpritesHD.daftarObj('meru', make(180, 260, g => {
    g.strokeStyle = OUT; g.lineWidth = 3.2;
    g.fillStyle = '#857f78'; g.fillRect(42, 206, 96, 44); g.strokeRect(42, 206, 96, 44);
    g.fillStyle = '#b86144'; g.fillRect(54, 164, 72, 44); g.strokeRect(54, 164, 72, 44);
    for (const [y, w, h] of [[132, 152, 40], [92, 124, 38], [56, 94, 34], [24, 66, 30]]) {
      g.fillStyle = gLin(g, 90, y, 90, y + h, [[0, '#4a4352'], [1, '#231f28']]);
      g.beginPath(); g.moveTo(90, y); g.lineTo(90 + w / 2, y + h); g.lineTo(90 - w / 2, y + h); g.closePath(); g.fill(); g.stroke();
    }
    g.fillStyle = '#ffd766'; g.fillRect(86, 6, 8, 20); g.strokeRect(86, 6, 8, 20);
  }), { w: 66, h: 98, zOff: -6 });

  SpritesHD.daftarObj('baleKulkul', make(150, 220, g => {
    g.strokeStyle = OUT; g.lineWidth = 3.2;
    g.fillStyle = '#b86144'; g.fillRect(28, 146, 94, 64); g.strokeRect(28, 146, 94, 64);
    for (const x of [38, 102]) { g.fillStyle = '#6b3e26'; g.fillRect(x, 78, 10, 70); g.strokeRect(x, 78, 10, 70); }
    g.fillStyle = '#9e6238'; g.beginPath(); g.roundRect(64, 90, 22, 46, 6); g.fill(); g.stroke();
    g.fillStyle = '#2b1a17'; g.fillRect(72, 98, 6, 30);
    g.fillStyle = gLin(g, 75, 16, 75, 84, [[0, '#4a4352'], [1, '#231f28']]);
    g.beginPath(); g.moveTo(75, 16); g.lineTo(136, 84); g.lineTo(14, 84); g.closePath(); g.fill(); g.stroke();
  }), { w: 54, h: 78, zOff: -4 });

  SpritesHD.daftarObj('penjor', make(110, 220, g => {
    g.strokeStyle = OUT; g.lineWidth = 3;
    g.strokeStyle = '#c49b52'; g.lineWidth = 7;
    g.beginPath(); g.moveTo(42, 208); g.quadraticCurveTo(36, 78, 86, 22); g.stroke();
    g.fillStyle = '#f2c55c'; g.strokeStyle = OUT; g.lineWidth = 2.5;
    for (let i = 0; i < 5; i++) { g.beginPath(); g.roundRect(44 + i * 7, 46 + i * 24, 20, 12, 3); g.fill(); g.stroke(); }
  }), { w: 40, h: 80, zOff: -2 });

  // ---------- 7. PROPERTI SEMENTARA BAB 7 (AKAN DIGANTI PNG LUKISAN SETELAH KUOTA RESET) ----------
  SpritesHD.daftarObj('rumahSasak', make(280, 250, g => {
    g.strokeStyle = OUT; g.lineWidth = 3.5;
    g.fillStyle = '#8f7d64'; g.fillRect(28, 206, 224, 34); g.strokeRect(28, 206, 224, 34);
    g.fillStyle = '#a67b4f'; g.fillRect(48, 146, 184, 62); g.strokeRect(48, 146, 184, 62);
    g.fillStyle = '#5c361e'; g.fillRect(116, 162, 48, 46); g.strokeRect(116, 162, 48, 46);
    g.fillStyle = gLin(g, 140, 14, 140, 158, [[0, '#d9b56c'], [0.6, '#b08b46'], [1, '#7d602c']]);
    g.beginPath(); g.moveTo(140, 12); g.quadraticCurveTo(234, 72, 266, 156); g.lineTo(14, 156); g.quadraticCurveTo(46, 72, 140, 12); g.closePath(); g.fill(); g.stroke();
  }), { w: 108, h: 94, zOff: -8 });

  SpritesHD.daftarObj('lumbungSasak', make(200, 250, g => {
    g.strokeStyle = OUT; g.lineWidth = 3.2;
    for (const x of [44, 140]) { g.fillStyle = '#6b4226'; g.fillRect(x, 166, 16, 72); g.strokeRect(x, 166, 16, 72); }
    g.fillStyle = '#8a5a36'; g.fillRect(36, 158, 128, 14); g.strokeRect(36, 158, 128, 14);
    g.fillStyle = gLin(g, 100, 14, 100, 162, [[0, '#dec078'], [0.6, '#b5904c'], [1, '#82632e']]);
    g.beginPath(); g.moveTo(100, 12); g.bezierCurveTo(176, 36, 184, 118, 174, 162); g.lineTo(26, 162); g.bezierCurveTo(16, 118, 24, 36, 100, 12); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#3a2117'; g.fillRect(82, 92, 36, 44); g.strokeRect(82, 92, 36, 44);
  }), { w: 74, h: 92, zOff: -6 });

  SpritesHD.daftarObj('perahuCadik', make(220, 100, g => {
    g.strokeStyle = OUT; g.lineWidth = 3;
    g.strokeStyle = '#b89452'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(36, 22); g.lineTo(184, 22); g.moveTo(42, 84); g.lineTo(178, 84); g.moveTo(64, 22); g.lineTo(64, 84); g.moveTo(156, 22); g.lineTo(156, 84); g.stroke();
    g.strokeStyle = OUT; g.lineWidth = 3;
    g.fillStyle = gLin(g, 20, 36, 200, 74, [[0, '#f7f2e6'], [0.65, '#3a9eb0'], [1, '#1f5e6e']]);
    g.beginPath(); g.moveTo(12, 48); g.quadraticCurveTo(110, 34, 208, 48); g.quadraticCurveTo(182, 74, 110, 74); g.quadraticCurveTo(38, 74, 12, 48); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#c8372d'; g.fillRect(14, 42, 22, 10); g.fillRect(184, 42, 22, 10);
  }), { w: 72, h: 32, zOff: -2 });

  SpritesHD.daftarObj('batuKarang', make(140, 110, g => {
    g.strokeStyle = OUT; g.lineWidth = 3.2;
    g.fillStyle = gLin(g, 20, 18, 120, 98, [[0, '#8d9ca3'], [0.6, '#5c6b73'], [1, '#39454d']]);
    g.beginPath(); g.moveTo(12, 98); g.lineTo(28, 36); g.lineTo(74, 18); g.lineTo(118, 44); g.lineTo(128, 98); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#478f7d'; g.beginPath(); g.ellipse(70, 88, 42, 10, 0, 0, Math.PI * 2); g.fill();
  }), { w: 44, h: 34, zOff: -2 });

  SpritesHD.daftarObj('alatTenun', make(140, 110, g => {
    g.strokeStyle = OUT; g.lineWidth = 3;
    g.fillStyle = '#7a4d2c'; g.fillRect(16, 18, 12, 82); g.fillRect(112, 18, 12, 82); g.strokeRect(16, 18, 12, 82); g.strokeRect(112, 18, 12, 82);
    g.fillRect(16, 26, 108, 12); g.fillRect(16, 76, 108, 12); g.strokeRect(16, 26, 108, 12); g.strokeRect(16, 76, 108, 12);
    g.fillStyle = '#c8372d'; g.fillRect(32, 38, 76, 38); g.strokeRect(32, 38, 76, 38);
    g.fillStyle = '#ffd766'; g.fillRect(32, 48, 76, 6); g.fillRect(32, 62, 76, 6);
  }), { w: 46, h: 36, zOff: -2 });

  // ---------- 8. PROPERTI SEMENTARA BAB 8 (AKAN DIGANTI PNG LUKISAN SETELAH KUOTA RESET) ----------
  SpritesHD.daftarObj('lesung', make(200, 90, g => {
    g.strokeStyle = OUT; g.lineWidth = 3;
    g.fillStyle = gLin(g, 16, 36, 184, 78, [[0, '#a86e42'], [1, '#633c20']]);
    g.beginPath(); g.roundRect(12, 36, 176, 42, 12); g.fill(); g.stroke();
    g.fillStyle = '#472816'; g.beginPath(); g.roundRect(30, 44, 140, 18, 6); g.fill(); g.stroke();
    for (const x of [58, 100, 142]) { g.fillStyle = '#d4a25e'; g.fillRect(x - 4, 8, 8, 44); g.strokeRect(x - 4, 8, 8, 44); }
  }), { w: 66, h: 30, zOff: -2 });

  SpritesHD.daftarObj('gongBesar', make(150, 170, g => {
    g.strokeStyle = OUT; g.lineWidth = 3.2;
    g.fillStyle = '#6b3a22'; g.fillRect(18, 22, 14, 138); g.fillRect(118, 22, 14, 138); g.strokeRect(18, 22, 14, 138); g.strokeRect(118, 22, 14, 138);
    g.fillStyle = '#8f2924'; g.beginPath(); g.roundRect(10, 12, 130, 22, 6); g.fill(); g.stroke();
    g.fillStyle = gRad(g, 68, 84, 8, 75, 92, 44, [[0, '#fff2b0'], [0.35, '#e8ba54'], [0.8, '#a6741e'], [1, '#5e3d0e']]);
    g.beginPath(); g.arc(75, 92, 42, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = '#fff0a8'; g.beginPath(); g.arc(75, 92, 13, 0, Math.PI * 2); g.fill(); g.stroke();
  }), { w: 54, h: 60, zOff: -4 });

  SpritesHD.daftarObj('gerbangKala', make(280, 230, g => {
    g.strokeStyle = OUT; g.lineWidth = 3.5;
    g.fillStyle = gLin(g, 18, 26, 262, 220, [[0, '#6a6378'], [1, '#363242']]);
    g.beginPath(); g.roundRect(18, 30, 244, 190, 8); g.fill(); g.stroke();
    g.fillStyle = '#120e1c'; g.beginPath(); g.roundRect(82, 108, 116, 112, 8); g.fill(); g.stroke();
    // Kepala Kala emas
    g.fillStyle = gRad(g, 140, 56, 8, 140, 62, 60, [[0, '#ffe88a'], [0.6, '#d9a657'], [1, '#7a5218']]);
    g.beginPath(); g.ellipse(140, 66, 56, 36, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = '#ff5a3c'; g.beginPath(); g.arc(116, 62, 9, 0, Math.PI * 2); g.arc(164, 62, 9, 0, Math.PI * 2); g.fill(); g.stroke();
  }), { w: 120, h: 98, zOff: -10 });

  SpritesHD.daftarObj('tanggaBatu', make(180, 140, g => {
    g.strokeStyle = OUT; g.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      g.fillStyle = i % 2 ? '#787d91' : '#959ab0';
      g.fillRect(14 + i * 8, 14 + i * 28, 152 - i * 16, 28); g.strokeRect(14 + i * 8, 14 + i * 28, 152 - i * 16, 28);
    }
    g.fillStyle = '#e3b34f'; g.fillRect(10, 10, 14, 118); g.fillRect(156, 10, 14, 118); g.strokeRect(10, 10, 14, 118); g.strokeRect(156, 10, 14, 118);
  }), { w: 68, h: 52, zOff: -4 });

  SpritesHD.daftarObj('awan', make(190, 90, g => {
    g.strokeStyle = '#3c425c'; g.lineWidth = 3;
    g.fillStyle = gLin(g, 95, 16, 95, 78, [[0, '#c8d0eb'], [0.6, '#848eb0'], [1, '#545d7a']]);
    g.beginPath(); g.arc(54, 54, 28, 0, Math.PI * 2); g.arc(95, 42, 34, 0, Math.PI * 2); g.arc(136, 54, 28, 0, Math.PI * 2); g.fill(); g.stroke();
  }), { w: 72, h: 34, zOff: -2 });
})();
