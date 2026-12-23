// Aset 2.5D Hand-Painted HD: pemuat PNG lukisan + generator karakter & properti bergaya lukisan halus.
const SpritesHD = (() => {
  const PNG_MAP = {
    tex_grass: 'assets/hd/tex_grass.png',
    tex_dirt: 'assets/hd/tex_dirt.png',
    tex_brick: 'assets/hd/tex_brick.png',
    rumahMerah: 'assets/hd/rumah_merah.png',
    rumahCokelat: 'assets/hd/rumah_cokelat.png',
    rumahJerami: 'assets/hd/rumah_jerami.png',
    rumahBiru: 'assets/hd/rumah_biru.png',
    tungku: 'assets/hd/bengkel.png',
    beringin: 'assets/hd/beringin.png',
    pedati: 'assets/hd/pedati.png',
    pohonA: 'assets/hd/pohon_a.png',
    pohonB: 'assets/hd/pohon_b.png',
    semak: 'assets/hd/semak.png',
    kelapa: 'assets/hd/kelapa.png',
    sumur: 'assets/hd/sumur.png',
    pagar: 'assets/hd/pagar.png',
    candi: 'assets/hd/candi.png',
    lapak: 'assets/hd/lapak.png',
    lapakLaut: 'assets/hd/lapak_laut.png',
    gapuraKiri: 'assets/hd/gapura_kiri.png',
    gapuraKanan: 'assets/hd/gapura_kanan.png',
    pohonPisang: 'assets/hd/pohon_pisang.png',
    obor: 'assets/hd/obor.png',
    gentong: 'assets/hd/gentong.png',
    batu: 'assets/hd/batu.png',
    papanInap: 'assets/hd/papan_inap.png',
    palang: 'assets/hd/palang.png',
    rumahBatak: 'assets/hd/rumah_batak.png',
    lumbungBatak: 'assets/hd/lumbung_batak.png',
    solu: 'assets/hd/perahu_solu.png',
    pinusToba: 'assets/hd/pinus_toba.png',
    pintuAir: 'assets/hd/pintu_air.png',
    rumahBali: 'assets/hd/rumah_bali.png',
    candiBentarKiri: 'assets/hd/candi_bentar_kiri.png',
    candiBentarKanan: 'assets/hd/candi_bentar_kanan.png',
    meru: 'assets/hd/meru.png',
    baleKulkul: 'assets/hd/bale_kulkul.png',
    penjor: 'assets/hd/penjor.png',
    rumahSasak: 'assets/hd/rumah_sasak.png',
    lumbungSasak: 'assets/hd/lumbung_sasak.png',
    perahuCadik: 'assets/hd/perahu_cadik.png',
    batuKarang: 'assets/hd/batu_karang.png',
    alatTenun: 'assets/hd/alat_tenun.png',
    lesung: 'assets/hd/lesung.png',
    gongBesar: 'assets/hd/gong_besar.png',
    gerbangKala: 'assets/hd/gerbang_kala.png',
    tanggaBatu: 'assets/hd/tangga_batu.png',
    awan: 'assets/hd/awan.png',
    hero_laki: 'assets/hd/hero_laki.png',
    hero_perempuan: 'assets/hd/hero_perempuan.png',
    npc_empu: 'assets/hd/npc_empu.png',
    npc_mbok: 'assets/hd/npc_mbok.png',
    npc_prajurit: 'assets/hd/npc_prajurit.png',
    npc_saudagar: 'assets/hd/npc_saudagar.png',
    npc_nyai: 'assets/hd/npc_nyai.png',
    npc_kusir: 'assets/hd/npc_kusir.png',
    npc_petani: 'assets/hd/npc_petani.png',
    npc_rubayah: 'assets/hd/npc_rubayah.png',
    npc_dayang: 'assets/hd/npc_dayang.png',
    npc_jonggrang: 'assets/hd/npc_jonggrang.png',
    npc_jonggrangBatu: 'assets/hd/npc_jonggrangBatu.png',
    npc_nara: 'assets/hd/npc_nara.png',
    npc_patih: 'assets/hd/npc_patih.png',
    npc_raja: 'assets/hd/npc_raja.png',
    npc_arga: 'assets/hd/npc_arga.png',
    npc_dalang: 'assets/hd/npc_dalang.png',
    npc_lilis: 'assets/hd/npc_lilis.png',
    npc_buyung: 'assets/hd/npc_buyung.png',
    npc_uda: 'assets/hd/npc_uda.png',
    npc_sari: 'assets/hd/npc_sari.png',
    npc_ujang: 'assets/hd/npc_ujang.png',
    npc_inah: 'assets/hd/npc_inah.png',
    npc_laras: 'assets/hd/npc_laras.png',
    npc_tanjung: 'assets/hd/npc_tanjung.png',
    gerbangIstana: 'assets/hd/gerbang_istana.png',
    kapal: 'assets/hd/kapal.png',
    guaKawah: 'assets/hd/gua_kawah.png',
    guaDanau: 'assets/hd/gua_danau.png',
    candiKecil: 'assets/hd/candi_kecil.png',
    tembok: 'assets/hd/tembok.png',
    bakau: 'assets/hd/bakau.png',
    pinus: 'assets/hd/pinus_toba.png',
    teh: 'assets/hd/teh.png',
    menhir: 'assets/hd/menhir.png',
    tumang: 'assets/hd/tumang.png',
    kelir: 'assets/hd/kelir.png',
    perahu: 'assets/hd/perahu.png',
    npc_samosir: 'assets/hd/npc_samosir.png',
    npc_toba: 'assets/hd/npc_toba.png',
    npc_ompung: 'assets/hd/npc_ompung.png',
    npc_poltak: 'assets/hd/npc_poltak.png',
    npc_tiur: 'assets/hd/npc_tiur.png',
    npc_pelautToba: 'assets/hd/npc_pelautToba.png',
    npc_barong: 'assets/hd/npc_barong.png',
    npc_ratna: 'assets/hd/npc_ratna.png',
    npc_made: 'assets/hd/npc_made.png',
    npc_niluh: 'assets/hd/npc_niluh.png',
    npc_komang: 'assets/hd/npc_komang.png',
    npc_pelautBali: 'assets/hd/npc_pelautBali.png',
    npc_mandalika: 'assets/hd/npc_mandalika.png',
    npc_pangeranBima: 'assets/hd/npc_pangeranBima.png',
    npc_pangeranRinjani: 'assets/hd/npc_pangeranRinjani.png',
    npc_pangeranSela: 'assets/hd/npc_pangeranSela.png',
    npc_inaqSari: 'assets/hd/npc_inaqSari.png',
    npc_amaqLalu: 'assets/hd/npc_amaqLalu.png',
    npc_pelautLombok: 'assets/hd/npc_pelautLombok.png',
    npc_wargaA: 'assets/hd/npc_wargaA.png',
    npc_wargaB: 'assets/hd/npc_wargaB.png',
  };

  // Skala tampilan (lebar dunia dalam satuan peta) agar proporsinya serasi di ruang 3D
  const UKURAN_OBJ = {
    rumahMerah: { w: 108, h: 90, zOff: -8 },
    rumahCokelat: { w: 108, h: 90, zOff: -8 },
    rumahJerami: { w: 108, h: 90, zOff: -8 },
    rumahBiru: { w: 108, h: 90, zOff: -8 },
    tungku: { w: 74, h: 72, xOff: -10, zOff: 2 },
    beringin: { w: 94, h: 92, zOff: -4 },
    pedati: { w: 70, h: 57, zOff: -2 },
    pohonA: { w: 50, h: 56, zOff: -2 },
    pohonB: { w: 52, h: 58, zOff: -2 },
    semak: { w: 26, h: 20, zOff: -1 },
    kelapa: { w: 54, h: 66, zOff: -2 },
    sumur: { w: 38, h: 52, zOff: -4 },
    lapak: { w: 66, h: 54, zOff: -4 },
    lapakLaut: { w: 66, h: 54, zOff: -4 },
    gapuraKiri: { w: 46, h: 56, zOff: -6 },
    gapuraKanan: { w: 46, h: 56, zOff: -6 },
    pohonPisang: { w: 38, h: 42, zOff: -2 },
    pagar: { w: 22, h: 22, zOff: 0 },
    obor: { w: 16, h: 26, zOff: 0 },
    gentong: { w: 18, h: 18, zOff: 0 },
    batu: { w: 22, h: 16, zOff: 0 },
    papanInap: { w: 20, h: 24, zOff: 0 },
    palang: { w: 40, h: 18, zOff: 0 },
    candi: { w: 128, h: 150, zOff: -8 },
  };

  const imgs = {};
  let readyCount = 0;
  const totalPng = Object.keys(PNG_MAP).length;
  const listeners = [];

  const charCache = {};
  const portCache = {};
  const ALIAS_NPC_PNG = { kusir2: 'kusir', kusir3: 'kusir', kusir4: 'kusir' };

  function hapusCacheChar(id) {
    for (const key of Object.keys(charCache)) if (key.startsWith(`${id}_`)) delete charCache[key];
    delete portCache[id];
  }

  for (const [k, url] of Object.entries(PNG_MAP)) {
    const im = new Image();
    im.onload = () => {
      imgs[k] = im;
      readyCount++;
      if (k.startsWith('npc_')) {
        const nid = k.slice(4);
        hapusCacheChar(nid);
        for (const [al, tgt] of Object.entries(ALIAS_NPC_PNG)) if (tgt === nid) hapusCacheChar(al);
      }
      if (k === 'hero_laki' || k === 'hero_perempuan') hapusCacheChar('jaka');
      for (const fn of listeners) fn(k, im);
    };
    im.onerror = () => { readyCount++; };
    im.src = (typeof GAMBAR_HD !== 'undefined' && GAMBAR_HD[url]) || url;
  }

  function onLoad(fn) {
    listeners.push(fn);
    for (const [k, im] of Object.entries(imgs)) fn(k, im);
  }
  const siap = () => readyCount >= totalPng;

  // ---------- HELPER LUKISAN CANVAS2D HD ----------
  function makeCanvas(w, h, fn) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d');
    g.lineCap = 'round'; g.lineJoin = 'round';
    fn(g, w, h);
    return c;
  }
  function gradLin(g, x0, y0, x1, y1, stops) {
    const gr = g.createLinearGradient(x0, y0, x1, y1);
    for (const [p, c] of stops) gr.addColorStop(p, c);
    return gr;
  }
  function gradRad(g, x0, y0, r0, x1, y1, r1, stops) {
    const gr = g.createRadialGradient(x0, y0, r0, x1, y1, r1);
    for (const [p, c] of stops) gr.addColorStop(p, c);
    return gr;
  }

  // ---------- KUSTOMISASI KARAKTER PEMAIN (MIN. 6 OPSI TIAP KATEGORI) ----------
  const KUSTOM_OPSI = {
    gender: [
      { id: 'laki', nama: 'Laki-laki' },
      { id: 'perempuan', nama: 'Perempuan' },
    ],
    rambut: [
      { id: 'pendek', nama: 'Pendek Hitam', warna: '#261a16', pola: 'pendek' },
      { id: 'belah', nama: 'Belah Cokelat', warna: '#4d3020', pola: 'belah' },
      { id: 'gondrong', nama: 'Panjang Terurai', warna: '#24181a', pola: 'gondrong' },
      { id: 'kuncir', nama: 'Kuncir / Cepol', warna: '#362119', pola: 'kuncir' },
      { id: 'sanggul', nama: 'Sanggul Klasik', warna: '#21181c', pola: 'sanggul' },
      { id: 'ikal', nama: 'Ikal Mahoni', warna: '#6b3624', pola: 'ikal' },
    ],
    aksesoris: [
      { id: 'iket', nama: 'Iket Merah Emas', warna: '#b53a2f' },
      { id: 'blangkon', nama: 'Blangkon Batik', warna: '#7a4b2a' },
      { id: 'udeng', nama: 'Udeng Putih', warna: '#f2ece0' },
      { id: 'pita', nama: 'Pita Melati', warna: '#d94c6a' },
      { id: 'bando', nama: 'Bando Kamboja', warna: '#f2c55c' },
      { id: 'caping', nama: 'Caping Bambu', warna: '#d9ae52' },
      { id: 'polos', nama: 'Tanpa Aksesoris', warna: '#5a4438' },
    ],
    baju: [
      { id: 'biru', nama: 'Biru Samudra', c: '#366f94', g: '#244b66', trim: '#eab84e' },
      { id: 'merah', nama: 'Merah Marun', c: '#b33830', g: '#7a221d', trim: '#f2c55c' },
      { id: 'hijau', nama: 'Hijau Zamrud', c: '#387d5b', g: '#23543d', trim: '#f0cc75' },
      { id: 'kuning', nama: 'Kuning Kunyit', c: '#d1982e', g: '#96691b', trim: '#7a2f2a' },
      { id: 'ungu', nama: 'Ungu Terong', c: '#7a4987', g: '#502d5c', trim: '#f2c55c' },
      { id: 'putih', nama: 'Putih Gading', c: '#ede3cd', g: '#c4b89d', trim: '#b84232' },
      { id: 'merahMuda', nama: 'Merah Muda', c: '#cf617d', g: '#963b54', trim: '#ffe08a' },
    ],
    celanaModel: [
      { id: 'panjang', nama: 'Celana Panjang' },
      { id: 'pendek', nama: 'Celana Pendek' },
    ],
    celanaWarna: [
      { id: 'cokelat', nama: 'Cokelat Tanah', c: '#8c5a36', g: '#5e3921' },
      { id: 'nila', nama: 'Biru Nila', c: '#364d73', g: '#22324d' },
      { id: 'hitam', nama: 'Hitam Arang', c: '#3a373f', g: '#222026' },
      { id: 'lumut', nama: 'Hijau Lumut', c: '#4c663b', g: '#314526' },
      { id: 'sogan', nama: 'Merah Sogan', c: '#8f392e', g: '#5e221b' },
      { id: 'krem', nama: 'Krem Padi', c: '#ccb689', g: '#9c865d' },
    ],
    sepatu: [
      { id: 'sandalKulit', nama: 'Sandal Kulit', c: '#8a5532', g: '#59341d', tipe: 'sandal' },
      { id: 'bakiak', nama: 'Bakiak Kayu', c: '#c49052', g: '#8a5d2e', strap: '#c4382d', tipe: 'bakiak' },
      { id: 'bot', nama: 'Sepatu Bot', c: '#543524', g: '#362015', tipe: 'bot' },
      { id: 'kain', nama: 'Sepatu Kain', c: '#333138', g: '#1d1b21', tipe: 'sepatu' },
      { id: 'selop', nama: 'Selop Keraton', c: '#292226', g: '#141012', strap: '#f2c55c', tipe: 'selop' },
      { id: 'merah', nama: 'Sepatu Merah', c: '#a6332c', g: '#6e1e1a', tipe: 'sepatu' },
    ],
  };

  const KUSTOM_AWAL = {
    gender: 'laki', rambut: 'pendek', aksesoris: 'iket', baju: 'biru',
    celanaModel: 'panjang', celanaWarna: 'cokelat', sepatu: 'sandalKulit',
  };

  const cariOpsi = (kat, id) => KUSTOM_OPSI[kat].find(o => o.id === id) || KUSTOM_OPSI[kat][0];

  function gayaDariKustom(k) {
    const kk = { ...KUSTOM_AWAL, ...(k || {}) };
    const r = cariOpsi('rambut', kk.rambut);
    const a = cariOpsi('aksesoris', kk.aksesoris);
    const b = cariOpsi('baju', kk.baju);
    const cw = cariOpsi('celanaWarna', kk.celanaWarna);
    const sp = cariOpsi('sepatu', kk.sepatu);
    const wanita = kk.gender === 'perempuan';
    return {
      head: a.id,
      rambutPola: r.pola,
      rambut: r.warna,
      kulit: wanita ? '#e6af84' : '#e0a578',
      kulitG: wanita ? '#bd8156' : '#b8764c',
      baju: b.c, bajuG: b.g, sabuk: b.trim,
      kain: cw.c, kainG: cw.g,
      celanaModel: kk.celanaModel === 'pendek' ? 'pendek' : 'panjang',
      sepatu: sp,
      iket: a.warna, iketG: '#7d221d',
      wanita, pedang: true, kustom: true,
    };
  }

  // ---------- KARAKTER STYLIZED 2.5D HD (HALUS SEPERTI REFERENSI) ----------
  const GAYA_CHAR = {
    jaka:     gayaDariKustom(KUSTOM_AWAL),
    empu:     { head: 'iket',    kulit: '#cf9164', kulitG: '#9e623c', baju: '#6d4b3a', bajuG: '#4a3126', kain: '#453e4a', kainG: '#2b2630', rambut: '#4a454d', iket: '#473e47', iketG: '#2a242b', sabuk: '#c95335', celemek: '#593b2e', janggut: '#6e6870', gemuk: true },
    mbok:     { head: 'sanggul', kulit: '#d49a6f', kulitG: '#a86f49', baju: '#7f4c76', bajuG: '#573152', kain: '#a3613c', kainG: '#6e3d24', rambut: '#c4beb6', iket: '#dcd6ce', sabuk: '#e6b25c', wanita: true },
    prajurit: { head: 'iket',    kulit: '#cf9265', kulitG: '#9f643e', baju: '#c48a5a', bajuG: '#99643d', kain: '#a8332c', kainG: '#701e1d', rambut: '#241d1a', iket: '#2b2624', iketG: '#171413', sabuk: '#e8ba54', tombak: true },
    saudagar: { head: 'iket',    kulit: '#d99c6e', kulitG: '#ae7148', baju: '#bd4a32', bajuG: '#87301f', kain: '#2f615e', kainG: '#1e4240', rambut: '#2a1c18', iket: '#5b3978', iketG: '#3b2352', sabuk: '#f2c55c', kumis: '#2a1c18' },
    nyai:     { head: 'sanggul', kulit: '#e0ab7d', kulitG: '#b87e52', baju: '#3f8f76', bajuG: '#296352', kain: '#8c4a60', kainG: '#5e2e3f', rambut: '#2b1c1f', sabuk: '#f2c55c', wanita: true },
    kusir:    { head: 'caping',  kulit: '#c98b5e', kulitG: '#99603a', baju: '#8c5c36', bajuG: '#613c21', kain: '#3f4f3c', kainG: '#293627', rambut: '#2a1c18', sabuk: '#d9a657' },
    kusir2:   { head: 'caping',  kulit: '#c98b5e', kulitG: '#99603a', baju: '#8c5c36', bajuG: '#613c21', kain: '#3f4f3c', kainG: '#293627', rambut: '#2a1c18', sabuk: '#d9a657' },
    kusir3:   { head: 'caping',  kulit: '#c98b5e', kulitG: '#99603a', baju: '#8c5c36', bajuG: '#613c21', kain: '#3f4f3c', kainG: '#293627', rambut: '#2a1c18', sabuk: '#d9a657' },
    kusir4:   { head: 'caping',  kulit: '#c98b5e', kulitG: '#99603a', baju: '#8c5c36', bajuG: '#613c21', kain: '#3f4f3c', kainG: '#293627', rambut: '#2a1c18', sabuk: '#d9a657' },
    petani:   { head: 'caping',  kulit: '#c78a5c', kulitG: '#965e39', baju: '#5f7d43', bajuG: '#42592e', kain: '#4a5673', kainG: '#323c52', rambut: '#2a1c18', sabuk: '#e0d0a8' },
    nara:     { head: 'iket',    kulit: '#bf8256', kulitG: '#8f5936', baju: '#f0e8d2', bajuG: '#c9bfa6', kain: '#264766', kainG: '#172e45', rambut: '#38343a', iket: '#264766', iketG: '#172e45', sabuk: '#d9a657', janggut: '#524d54' },
    rubayah:  { head: 'sanggul', kulit: '#c98f64', kulitG: '#9c6642', baju: '#634e75', bajuG: '#453554', kain: '#733d4b', kainG: '#4f2732', rambut: '#968b86', sabuk: '#d9b56a', wanita: true },
    dayang:   { head: 'sanggul', kulit: '#e6b285', kulitG: '#bf875a', baju: '#f2e8da', bajuG: '#ccc0ae', kain: '#ad493b', kainG: '#782e26', rambut: '#24181e', sabuk: '#c8433a', wanita: true },
    jonggrang:{ head: 'sanggul', kulit: '#e6b488', kulitG: '#be865c', baju: '#cf483e', bajuG: '#942c28', kain: '#2f6e5b', kainG: '#1e4a3d', rambut: '#22171d', sabuk: '#ffd766', mahkota: true, wanita: true },
    patih:    { head: 'iket',    kulit: '#c98d60', kulitG: '#99603c', baju: '#2e2b38', bajuG: '#1b1924', kain: '#8f222d', kainG: '#5e141c', rambut: '#241c1a', iket: '#8f222d', iketG: '#5e141c', sabuk: '#f2c55c', kumis: '#241c1a' },
    raja:     { head: 'iket',    kulit: '#d99e70', kulitG: '#aa7046', baju: '#7d213d', bajuG: '#541327', kain: '#d9a232', kainG: '#9e701c', rambut: '#2b2428', iket: '#d9a232', iketG: '#9e701c', sabuk: '#ffd766', mahkota: true, janggut: '#3d363b' },
    dalang:   { head: 'iket',    kulit: '#c98f63', kulitG: '#9c6440', baju: '#ebe0c7', bajuG: '#c2b495', kain: '#543726', kainG: '#362115', rambut: '#5e5652', iket: '#543726', iketG: '#362115', sabuk: '#d9a657', janggut: '#7a726c' },
  };

  function gambarGayaHD(s, dir, frame) {
    if (!s) return null;
    const W = 128, H = 160;
    return makeCanvas(W, H, g => {
      const OUT = '#331e14';
      const step = frame === 1 ? 1 : frame === 3 ? -1 : 0;
      const bob = (frame % 2) ? -3.5 : 0;
      const cx = W / 2, baseY = 148 + bob;
      const side = dir === 'left' || dir === 'right';
      const back = dir === 'up';
      const sp = s.sepatu || { c: '#5e3924', g: '#3d2416', tipe: 'sepatu' };
      const pendek = s.celanaModel === 'pendek';

      g.save();
      if (dir === 'left') { g.translate(W, 0); g.scale(-1, 1); }

      // Rambut belakang panjang terurai (digambar di belakang badan saat hadap depan/samping)
      if (!back && s.rambutPola === 'gondrong') {
        g.fillStyle = s.rambut; g.strokeStyle = OUT; g.lineWidth = 3;
        g.beginPath(); g.roundRect(cx - (side ? 24 : 25), baseY - 102, side ? 32 : 50, 52, 16); g.fill(); g.stroke();
      }

      // Pedang / sarung golok di punggung Jaka
      if (s.pedang) {
        g.save();
        g.translate(cx + (side ? -10 : 12), baseY - 58);
        g.rotate(side ? -0.55 : 0.45);
        g.fillStyle = '#5a3622'; g.strokeStyle = OUT; g.lineWidth = 3;
        g.beginPath(); g.roundRect(-5, -24, 10, 40, 4); g.fill(); g.stroke();
        g.fillStyle = '#eab84e'; g.fillRect(-6, -10, 12, 5);
        g.restore();
      }
      // Tombak prajurit
      if (s.tombak) {
        g.strokeStyle = '#5c3922'; g.lineWidth = 5;
        g.beginPath(); g.moveTo(cx - 26, baseY + 2); g.lineTo(cx - 26, baseY - 122); g.stroke();
        g.fillStyle = gradLin(g, cx - 32, baseY - 138, cx - 20, baseY - 116, [[0, '#eef4f8'], [1, '#8c99a6']]);
        g.strokeStyle = OUT; g.lineWidth = 2.5;
        g.beginPath(); g.moveTo(cx - 26, baseY - 142); g.lineTo(cx - 19, baseY - 120); g.lineTo(cx - 26, baseY - 115); g.lineTo(cx - 33, baseY - 120); g.closePath(); g.fill(); g.stroke();
      }

      // Kaki, celana (panjang / pendek), dan 6 gaya sepatu/sandal
      const drawLeg = (ox, swing) => {
        const lx = cx + ox + (side ? swing * 9 : 0), ly = baseY - 16 + (side ? 0 : swing * 4);
        g.strokeStyle = OUT; g.lineWidth = 3;
        // Betis (kulit kalau celana pendek, kain celana kalau celana panjang)
        if (pendek || !s.kustom) {
          g.fillStyle = gradLin(g, lx - 6, ly - 10, lx + 6, ly + 10, [[0, s.kulit], [1, s.kulitG]]);
          g.beginPath(); g.roundRect(lx - 5.5, ly - 10, 11, 18, 5); g.fill(); g.stroke();
        } else {
          g.fillStyle = gradLin(g, lx - 7, ly - 12, lx + 7, ly + 10, [[0, s.kain], [1, s.kainG]]);
          g.beginPath(); g.roundRect(lx - 6.8, ly - 12, 13.6, 20, 4); g.fill(); g.stroke();
        }
        // Alas kaki (6 gaya berbeda!)
        const sx = lx + (side ? 3 : 0), sy = ly + 10;
        if (sp.tipe === 'bot') {
          g.fillStyle = gradLin(g, lx - 7, ly - 4, lx + 7, sy + 5, [[0, sp.c], [1, sp.g]]);
          g.beginPath(); g.roundRect(lx - 6.5, ly - 3, 13, 14, 3); g.fill(); g.stroke();
          g.beginPath(); g.ellipse(sx, sy + 1, 9, 5.5, 0, 0, Math.PI * 2); g.fill(); g.stroke();
          g.fillStyle = '#d9a657'; g.fillRect(lx - 5.5, ly - 1, 11, 2.5);
        } else if (sp.tipe === 'sandal') {
          g.fillStyle = s.kulit;
          g.beginPath(); g.ellipse(sx, sy - 0.5, 8, 4.6, 0, 0, Math.PI * 2); g.fill(); g.stroke();
          g.fillStyle = sp.g;
          g.beginPath(); g.ellipse(sx, sy + 2.5, 9, 3.2, 0, 0, Math.PI * 2); g.fill(); g.stroke();
          g.strokeStyle = sp.c; g.lineWidth = 3.2;
          g.beginPath(); g.moveTo(sx - 6, sy + 1); g.quadraticCurveTo(sx, sy - 4, sx + 6, sy + 1); g.stroke();
        } else if (sp.tipe === 'bakiak') {
          g.fillStyle = s.kulit;
          g.beginPath(); g.ellipse(sx, sy - 1, 7.5, 4.2, 0, 0, Math.PI * 2); g.fill(); g.stroke();
          g.fillStyle = sp.c;
          g.beginPath(); g.roundRect(sx - 9, sy + 1, 18, 5, 2); g.fill(); g.stroke();
          g.fillStyle = sp.strap || '#c4382d';
          g.beginPath(); g.roundRect(sx - 6, sy - 3, 12, 4.5, 2); g.fill(); g.stroke();
        } else if (sp.tipe === 'selop') {
          g.fillStyle = sp.c;
          g.beginPath(); g.ellipse(sx, sy, 9, 5.2, 0, 0, Math.PI * 2); g.fill(); g.stroke();
          g.strokeStyle = sp.strap || '#f2c55c'; g.lineWidth = 2.2;
          g.beginPath(); g.arc(sx + (side ? 2 : 0), sy - 1, 4.5, Math.PI, Math.PI * 2); g.stroke();
        } else {
          g.fillStyle = gradLin(g, sx - 8, sy - 5, sx + 8, sy + 5, [[0, sp.c], [1, sp.g]]);
          g.beginPath(); g.ellipse(sx, sy, 8.8, 5.4, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        }
      };
      drawLeg(side ? -3 : -10, -step);
      drawLeg(side ? 3 : 10, step);

      // Bawahan: celana panjang/pendek untuk pemain, atau kain tradisional untuk NPC
      const bw = s.gemuk ? 28 : s.wanita ? 20 : 22;
      g.fillStyle = gradLin(g, cx - bw, baseY - 46, cx + bw, baseY - 16, [[0, s.kain], [1, s.kainG]]);
      g.strokeStyle = OUT; g.lineWidth = 3;
      const bBot = pendek ? baseY - 24 : baseY - 18;
      g.beginPath();
      g.moveTo(cx - bw + 3, baseY - 46);
      g.lineTo(cx + bw - 3, baseY - 46);
      g.quadraticCurveTo(cx + bw + 3, (baseY - 46 + bBot) / 2, cx + bw - 1, bBot);
      g.lineTo(cx - bw + 1, bBot);
      g.quadraticCurveTo(cx - bw - 3, (baseY - 46 + bBot) / 2, cx - bw + 3, baseY - 46);
      g.closePath(); g.fill(); g.stroke();
      if (!s.kustom) {
        g.fillStyle = 'rgba(242, 197, 92, 0.28)';
        for (let i = -2; i <= 2; i++) { g.beginPath(); g.arc(cx + i * 8, baseY - 27, 2.2, 0, Math.PI * 2); g.fill(); }
      } else {
        // Garis belahan celana agar jelas celana panjang/pendek
        g.strokeStyle = 'rgba(30, 18, 12, 0.42)'; g.lineWidth = 2.2;
        g.beginPath(); g.moveTo(cx, baseY - 34); g.lineTo(cx, bBot); g.stroke();
      }

      // Lengan
      const drawArm = (ox, swing) => {
        g.save();
        g.translate(cx + ox, baseY - 68);
        g.rotate(swing * 0.28);
        g.fillStyle = gradLin(g, -6, 0, 6, 24, [[0, s.baju], [1, s.bajuG]]);
        g.strokeStyle = OUT; g.lineWidth = 3;
        g.beginPath(); g.roundRect(-6, -2, 12, 22, 6); g.fill(); g.stroke();
        g.fillStyle = s.kulit;
        g.beginPath(); g.arc(0, 21, 5.6, 0, Math.PI * 2); g.fill(); g.stroke();
        g.restore();
      };
      if (!side) { drawArm(-bw - 2, step); drawArm(bw + 2, -step); }
      else drawArm(-6, -step);

      // Badan / baju (potongan kebaya/kurung manis untuk perempuan, surjan/beskap untuk laki-laki)
      g.fillStyle = gradLin(g, cx - bw, baseY - 76, cx + bw, baseY - 44, [[0, s.baju], [1, s.bajuG]]);
      g.strokeStyle = OUT; g.lineWidth = 3;
      g.beginPath();
      if (s.wanita) {
        g.moveTo(cx - bw + 4, baseY - 75);
        g.lineTo(cx + bw - 4, baseY - 75);
        g.quadraticCurveTo(cx + bw - 2, baseY - 60, cx + bw + 2, baseY - 42);
        g.lineTo(cx - bw - 2, baseY - 42);
        g.quadraticCurveTo(cx - bw + 2, baseY - 60, cx - bw + 4, baseY - 75);
      } else {
        g.roundRect(cx - bw, baseY - 76, bw * 2, 34, 12);
      }
      g.closePath(); g.fill(); g.stroke();

      // Kerah V kebaya / kancing surjan
      if (!back) {
        g.strokeStyle = s.sabuk; g.lineWidth = 2.4;
        if (s.wanita) {
          g.beginPath(); g.moveTo(cx - 8, baseY - 75); g.lineTo(cx, baseY - 61); g.lineTo(cx + 8, baseY - 75); g.stroke();
        } else {
          g.beginPath(); g.moveTo(cx, baseY - 74); g.lineTo(cx, baseY - 50); g.stroke();
        }
      }

      // Celemek pandai besi Empu Wira
      if (s.celemek) {
        g.fillStyle = gradLin(g, cx - 16, baseY - 72, cx + 16, baseY - 20, [[0, '#6e4938'], [1, '#42291e']]);
        g.strokeStyle = OUT; g.lineWidth = 3;
        g.beginPath(); g.roundRect(cx - 17, baseY - 68, 34, 46, 6); g.fill(); g.stroke();
      }
      // Sabuk / selendang emas
      g.fillStyle = s.sabuk; g.strokeStyle = OUT; g.lineWidth = 2.8;
      g.beginPath(); g.roundRect(cx - bw + 1, baseY - 49, bw * 2 - 2, 7.5, 3); g.fill(); g.stroke();
      if (s.wanita && s.kustom) {
        // Selendang kecil menjuntai di sisi pinggang
        g.beginPath(); g.roundRect(cx + bw - 9, baseY - 45, 7, 16, 3); g.fill(); g.stroke();
      }

      if (side) drawArm(6, step);

      // Kepala bulat proporsional chibi 2.5D
      const hy = baseY - 101;
      // Sanggul / kuncir di belakang kepala
      if (s.head === 'sanggul' || s.rambutPola === 'sanggul') {
        g.fillStyle = s.rambut; g.strokeStyle = OUT; g.lineWidth = 3;
        g.beginPath(); g.arc(cx + (side ? -22 : 0), hy - (side ? 2 : 16), 13.5, 0, Math.PI * 2); g.fill(); g.stroke();
      } else if (s.rambutPola === 'kuncir') {
        g.fillStyle = s.rambut; g.strokeStyle = OUT; g.lineWidth = 3;
        if (side) {
          g.beginPath(); g.ellipse(cx - 25, hy - 2, 10, 16, 0.35, 0, Math.PI * 2); g.fill(); g.stroke();
        } else {
          g.beginPath(); g.arc(cx - 24, hy - 8, 9, 0, Math.PI * 2); g.arc(cx + 24, hy - 8, 9, 0, Math.PI * 2); g.fill(); g.stroke();
        }
      }

      g.fillStyle = gradRad(g, cx - 6, hy - 8, 4, cx, hy, 28, [[0, '#f4c59b'], [0.55, s.kulit], [1, s.kulitG]]);
      g.strokeStyle = OUT; g.lineWidth = 3.2;
      g.beginPath(); g.ellipse(cx, hy, 24, 22, 0, 0, Math.PI * 2); g.fill(); g.stroke();

      // Rambut (6 gaya berbeda!)
      g.fillStyle = s.rambut; g.strokeStyle = OUT; g.lineWidth = 3;
      g.beginPath();
      if (back) {
        g.ellipse(cx, hy - 2, 24.5, 22.5, 0, 0, Math.PI * 2);
        if (s.rambutPola === 'gondrong') g.roundRect(cx - 24, hy - 4, 48, 46, 14);
      } else if (s.rambutPola === 'belah') {
        g.arc(cx, hy - 4, 24.5, Math.PI * 1.02, Math.PI * -0.02);
        g.quadraticCurveTo(cx + 8, hy - 6, cx, hy - 14);
        g.quadraticCurveTo(cx - 8, hy - 6, cx - 24.5, hy - 4);
      } else if (s.rambutPola === 'ikal') {
        g.arc(cx, hy - 5, 25, Math.PI * 0.95, Math.PI * 0.05);
        for (let i = -3; i <= 3; i++) g.arc(cx + i * 7, hy - 14 + Math.abs(i) * 1.5, 7, 0, Math.PI * 2);
      } else if (s.rambutPola === 'gondrong') {
        g.arc(cx, hy - 4, 24.5, Math.PI * 1.02, Math.PI * -0.02);
        g.quadraticCurveTo(cx, hy - 13, cx - 24.5, hy - 4);
      } else {
        g.arc(cx, hy - 4, 24, Math.PI * 1.05, Math.PI * -0.05);
        g.quadraticCurveTo(cx, hy - 14, cx - 24, hy - 4);
      }
      g.fill(); g.stroke();

      // Wajah ekspresif
      if (!back) {
        const ex = side ? cx + 8 : cx;
        g.fillStyle = s.wanita ? 'rgba(232, 114, 114, 0.34)' : 'rgba(218, 108, 86, 0.28)';
        if (side) { g.beginPath(); g.ellipse(ex + 3, hy + 6, 5, 3, 0, 0, Math.PI * 2); g.fill(); }
        else {
          g.beginPath(); g.ellipse(cx - 12, hy + 6, 4.8, 3, 0, 0, Math.PI * 2); g.fill();
          g.beginPath(); g.ellipse(cx + 12, hy + 6, 4.8, 3, 0, 0, Math.PI * 2); g.fill();
        }
        const drawEye = (x, y) => {
          g.fillStyle = '#24130d'; g.beginPath(); g.ellipse(x, y, 3.2, 4.3, 0, 0, Math.PI * 2); g.fill();
          g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x - 1, y - 1.5, 1.4, 0, Math.PI * 2); g.fill();
          if (s.wanita) {
            g.strokeStyle = '#24130d'; g.lineWidth = 2;
            g.beginPath(); g.moveTo(x - 4.5, y - 3); g.lineTo(x + 4.5, y - 3); g.stroke();
          }
          g.strokeStyle = s.rambut; g.lineWidth = 2.3;
          g.beginPath(); g.moveTo(x - 4, y - 7.5); g.quadraticCurveTo(x, y - 9, x + 4, y - 7.5); g.stroke();
        };
        if (side) drawEye(ex + 3, hy + 1);
        else { drawEye(cx - 8.5, hy + 1); drawEye(cx + 8.5, hy + 1); }

        if (s.janggut) {
          g.fillStyle = s.janggut; g.strokeStyle = OUT; g.lineWidth = 2;
          g.beginPath(); g.ellipse(ex, hy + 14, side ? 10 : 14, 7, 0, 0, Math.PI); g.fill(); g.stroke();
        }
        if (s.kumis) {
          g.strokeStyle = s.kumis; g.lineWidth = 3;
          g.beginPath(); g.moveTo(ex - 7, hy + 9); g.quadraticCurveTo(ex, hy + 6.5, ex + 7, hy + 9); g.stroke();
        }
        g.strokeStyle = s.wanita ? '#8a3232' : '#5c2e1f'; g.lineWidth = 2.2;
        g.beginPath(); g.arc(ex, hy + 8.5, 4.2, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
      }

      // Aksesoris kepala (Iket, Blangkon, Udeng, Pita, Bando, Caping, Mahkota)
      if (s.head === 'iket') {
        g.fillStyle = gradLin(g, cx - 24, hy - 28, cx + 24, hy - 8, [[0, s.iket || '#b53a2f'], [1, s.iketG || '#6b201b']]);
        g.strokeStyle = OUT; g.lineWidth = 3;
        g.beginPath(); g.ellipse(cx, hy - 15, 25, 13, 0, Math.PI * 0.95, Math.PI * 2.05); g.quadraticCurveTo(cx, hy - 5, cx - 25, hy - 15); g.fill(); g.stroke();
        g.fillStyle = s.sabuk;
        g.beginPath(); g.roundRect(cx - 24, hy - 16, 48, 5, 2); g.fill(); g.stroke();
        if (side || back) {
          g.fillStyle = s.iket || '#b53a2f';
          g.beginPath(); g.moveTo(cx - 22, hy - 14); g.lineTo(cx - 34, hy - 8); g.lineTo(cx - 30, hy - 2); g.lineTo(cx - 20, hy - 10); g.closePath(); g.fill(); g.stroke();
        }
      } else if (s.head === 'blangkon') {
        // Blangkon Batik Jawa + mondolan khas di belakang
        if (side || back) {
          g.fillStyle = '#6b4024'; g.strokeStyle = OUT; g.lineWidth = 3;
          g.beginPath(); g.arc(cx + (side ? -23 : 0), hy - (side ? 10 : 6), 10, 0, Math.PI * 2); g.fill(); g.stroke();
        }
        g.fillStyle = gradLin(g, cx - 24, hy - 29, cx + 24, hy - 8, [[0, '#9c663b'], [0.6, '#6e4223'], [1, '#472814']]);
        g.strokeStyle = OUT; g.lineWidth = 3;
        g.beginPath(); g.ellipse(cx, hy - 14, 25.5, 15, 0, Math.PI * 0.96, Math.PI * 2.04); g.quadraticCurveTo(cx, hy - 7, cx - 25.5, hy - 14); g.fill(); g.stroke();
        // Motif batik parang emas
        g.strokeStyle = '#e8ba54'; g.lineWidth = 2;
        for (let i = -16; i <= 16; i += 8) { g.beginPath(); g.moveTo(cx + i - 2, hy - 15); g.lineTo(cx + i + 3, hy - 21); g.stroke(); }
      } else if (s.head === 'udeng') {
        // Udeng Putih Bali dengan simpul lancip di dahi
        g.fillStyle = gradLin(g, cx - 24, hy - 30, cx + 24, hy - 8, [[0, '#ffffff'], [1, '#d6cfc0']]);
        g.strokeStyle = OUT; g.lineWidth = 3;
        g.beginPath(); g.roundRect(cx - 25, hy - 22, 50, 11, 5); g.fill(); g.stroke();
        if (!back) {
          g.beginPath(); g.moveTo(cx - 10, hy - 16); g.lineTo(cx, hy - 34); g.lineTo(cx + 10, hy - 16); g.closePath(); g.fill(); g.stroke();
        }
        g.fillStyle = '#d9a657'; g.fillRect(cx - 23, hy - 14, 46, 2.5);
      } else if (s.head === 'pita') {
        // Pita Melati cantik di sisi kepala
        const px = side ? cx - 6 : cx + 16, py = hy - 20;
        g.fillStyle = '#de4b6b'; g.strokeStyle = OUT; g.lineWidth = 2.6;
        g.beginPath(); g.ellipse(px - 8, py, 9, 5.5, -0.35, 0, Math.PI * 2); g.fill(); g.stroke();
        g.beginPath(); g.ellipse(px + 8, py, 9, 5.5, 0.35, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#fff6dd'; g.beginPath(); g.arc(px, py, 4.5, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#f2c55c'; g.beginPath(); g.arc(px, py, 2, 0, Math.PI * 2); g.fill();
      } else if (s.head === 'bando') {
        // Bando Emas dengan 3 bunga kamboja/melati
        g.strokeStyle = '#e8ba54'; g.lineWidth = 5;
        g.beginPath(); g.arc(cx, hy - 2, 24.5, Math.PI * 1.12, Math.PI * 1.88); g.stroke();
        for (const [fx, fy] of [[cx - 14, hy - 21], [cx, hy - 25], [cx + 14, hy - 21]]) {
          g.fillStyle = '#fffdf5'; g.strokeStyle = OUT; g.lineWidth = 2;
          g.beginPath(); g.arc(fx, fy, 5.5, 0, Math.PI * 2); g.fill(); g.stroke();
          g.fillStyle = '#f5b82e'; g.beginPath(); g.arc(fx, fy, 2.4, 0, Math.PI * 2); g.fill();
        }
      } else if (s.head === 'caping') {
        g.fillStyle = gradLin(g, cx, hy - 38, cx, hy - 6, [[0, '#f0cc75'], [0.65, '#cfa048'], [1, '#996f2a']]);
        g.strokeStyle = OUT; g.lineWidth = 3;
        g.beginPath(); g.moveTo(cx, hy - 40); g.lineTo(cx + 35, hy - 9); g.quadraticCurveTo(cx, hy - 1, cx - 35, hy - 9); g.closePath(); g.fill(); g.stroke();
        g.strokeStyle = 'rgba(92, 60, 22, 0.35)'; g.lineWidth = 1.6;
        for (const ox of [-20, -10, 0, 10, 20]) { g.beginPath(); g.moveTo(cx, hy - 38); g.lineTo(cx + ox, hy - 7); g.stroke(); }
      }
      if (s.mahkota) {
        g.fillStyle = '#ffd766'; g.strokeStyle = OUT; g.lineWidth = 2.5;
        g.beginPath(); g.moveTo(cx - 12, hy - 18); g.lineTo(cx - 8, hy - 30); g.lineTo(cx, hy - 22); g.lineTo(cx + 8, hy - 30); g.lineTo(cx + 12, hy - 18); g.closePath(); g.fill(); g.stroke();
      }
      g.restore();
    });
  }
  const gambarCharHD = (id, dir, frame) => gambarGayaHD(GAYA_CHAR[id], dir, frame);

  // ---------- PROPERTI HALUS CANVAS2D HD (UNTUK ASET SELAIN PNG) ----------
  const procObj = {};
  function bangunProcObj() {
    const OUT = '#331e14';
    // Kelapa HD
    procObj.kelapa = makeCanvas(220, 270, g => {
      // Batang melengkung beruas
      for (let i = 0; i < 16; i++) {
        const t = i / 15, x = 94 + Math.sin(t * 1.4) * 30, y = 252 - t * 165, r = 13 - t * 4.5;
        g.fillStyle = gradLin(g, x - r, y, x + r, y, [[0, '#a87d56'], [0.6, '#7d583a'], [1, '#4e3320']]);
        g.strokeStyle = OUT; g.lineWidth = 2.5;
        g.beginPath(); g.ellipse(x, y, r, 9, 0.15, 0, Math.PI * 2); g.fill(); g.stroke();
      }
      const tx = 123, ty = 86;
      // Pelepah daun kelapa melengkung rimbun
      const fronds = [[-78, 12, -40, -34], [-62, -46, -24, -56], [6, -64, 16, -42], [74, -38, 44, -48], [84, 20, 48, -22], [58, 56, 36, 12], [-56, 52, -36, 8]];
      for (const [ex, ey, cx1, cy1] of fronds) {
        g.strokeStyle = '#36632c'; g.lineWidth = 13;
        g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + cx1, ty + cy1, tx + ex, ty + ey); g.stroke();
        g.strokeStyle = '#6ba644'; g.lineWidth = 8;
        g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + cx1, ty + cy1 - 2, tx + ex, ty + ey - 2); g.stroke();
        g.strokeStyle = '#97cf5d'; g.lineWidth = 3;
        g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + cx1, ty + cy1 - 3, tx + ex * 0.85, ty + ey * 0.85 - 3); g.stroke();
      }
      // Buah kelapa
      for (const [ox, oy] of [[-9, 8], [7, 10], [0, 14]]) {
        g.fillStyle = gradRad(g, tx + ox - 3, ty + oy - 3, 2, tx + ox, ty + oy, 10, [[0, '#99c452'], [1, '#4b6e28']]);
        g.strokeStyle = OUT; g.lineWidth = 2.5;
        g.beginPath(); g.arc(tx + ox, ty + oy, 9, 0, Math.PI * 2); g.fill(); g.stroke();
      }
    });

    // Sumur Desa HD
    procObj.sumur = makeCanvas(192, 210, g => {
      // Dinding batu melingkar
      g.fillStyle = gradLin(g, 42, 130, 150, 196, [[0, '#a6a196'], [0.55, '#827e75'], [1, '#57534d']]);
      g.strokeStyle = OUT; g.lineWidth = 3.5;
      g.beginPath(); g.roundRect(42, 126, 108, 66, 22); g.fill(); g.stroke();
      // Bibir sumur & air biru jernih
      g.fillStyle = '#9c968b';
      g.beginPath(); g.ellipse(96, 130, 54, 24, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = gradRad(g, 90, 128, 4, 96, 132, 42, [[0, '#7fe0e8'], [0.65, '#3b8da1'], [1, '#205566']]);
      g.beginPath(); g.ellipse(96, 132, 41, 16, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      // Tiang kayu & atap genteng
      g.fillStyle = '#734a2b';
      g.fillRect(46, 56, 12, 76); g.strokeRect(46, 56, 12, 76);
      g.fillRect(134, 56, 12, 76); g.strokeRect(134, 56, 12, 76);
      g.fillStyle = gradLin(g, 96, 16, 96, 86, [[0, '#c46241'], [1, '#7d3422']]);
      g.beginPath(); g.moveTo(96, 14); g.lineTo(174, 72); g.lineTo(156, 84); g.lineTo(96, 42); g.lineTo(36, 84); g.lineTo(18, 72); g.closePath(); g.fill(); g.stroke();
    });

    // Lapak Pasar HD
    procObj.lapak = makeCanvas(240, 200, g => {
      // Meja kayu
      g.fillStyle = gradLin(g, 24, 124, 24, 188, [[0, '#a67042'], [1, '#633c20']]);
      g.strokeStyle = OUT; g.lineWidth = 3.5;
      g.beginPath(); g.roundRect(24, 124, 192, 64, 8); g.fill(); g.stroke();
      // Keranjang pisang, kelapa & guci
      for (const [bx, col] of [[66, '#f0c441'], [120, '#6ba644'], [174, '#d96b43']]) {
        g.fillStyle = '#b5844c'; g.beginPath(); g.ellipse(bx, 126, 22, 12, 0, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = col; g.beginPath(); g.arc(bx - 6, 121, 9, 0, Math.PI * 2); g.arc(bx + 6, 121, 9, 0, Math.PI * 2); g.arc(bx, 115, 9, 0, Math.PI * 2); g.fill(); g.stroke();
      }
      // Tiang & kanopi belang
      g.fillStyle = '#6b4226';
      g.fillRect(32, 54, 10, 74); g.strokeRect(32, 54, 10, 74);
      g.fillRect(198, 54, 10, 74); g.strokeRect(198, 54, 10, 74);
      for (let i = 0; i < 6; i++) {
        g.fillStyle = i % 2 ? '#f5e8cc' : '#b84330';
        g.beginPath(); g.roundRect(14 + i * 35.3, 24, 36, 52, 6); g.fill(); g.stroke();
      }
    });
    procObj.lapakLaut = procObj.lapak;

    // Gapura Candi Bentar HD
    const buatGapura = flip => makeCanvas(180, 220, g => {
      g.save(); if (flip) { g.translate(180, 0); g.scale(-1, 1); }
      const tiers = [[16, 174, 148, 36], [24, 140, 126, 36], [36, 106, 104, 36], [52, 74, 80, 34], [72, 44, 52, 32], [92, 18, 28, 28]];
      for (const [x, y, w, h] of tiers) {
        g.fillStyle = gradLin(g, x, y, x + w, y + h, [[0, '#c46445'], [0.6, '#a34c33'], [1, '#753322']]);
        g.strokeStyle = OUT; g.lineWidth = 3.2;
        g.beginPath(); g.roundRect(x, y, w, h, 4); g.fill(); g.stroke();
        g.fillStyle = '#e0b86c'; g.fillRect(x + 4, y + 3, w - 8, 4);
      }
      g.restore();
    });
    procObj.gapuraKiri = buatGapura(false);
    procObj.gapuraKanan = buatGapura(true);

    // Pohon Pisang HD
    procObj.pohonPisang = makeCanvas(160, 180, g => {
      g.fillStyle = gradLin(g, 70, 90, 92, 170, [[0, '#7fa846'], [1, '#4c6e2c']]);
      g.strokeStyle = OUT; g.lineWidth = 3;
      g.beginPath(); g.roundRect(71, 86, 18, 84, 6); g.fill(); g.stroke();
      const leaves = [[-56, -12, -28, -42], [-46, -46, -16, -54], [4, -64, 10, -40], [56, -34, 32, -46], [62, 6, 34, -18]];
      for (const [ex, ey, cx1, cy1] of leaves) {
        g.fillStyle = '#6da641'; g.strokeStyle = OUT; g.lineWidth = 3;
        g.beginPath(); g.moveTo(80, 92); g.quadraticCurveTo(80 + cx1, 92 + cy1, 80 + ex, 92 + ey); g.quadraticCurveTo(80 + cx1 * 0.7, 92 + cy1 * 0.4 + 14, 80, 98); g.closePath(); g.fill(); g.stroke();
      }
      g.fillStyle = '#f2c544'; g.beginPath(); g.ellipse(90, 106, 11, 14, 0.2, 0, Math.PI * 2); g.fill(); g.stroke();
    });

    // Pagar kayu, Obor, Gentong, Batu, Papan inap, Palang
    procObj.pagar = makeCanvas(96, 80, g => {
      g.fillStyle = '#8c5c36'; g.strokeStyle = OUT; g.lineWidth = 3;
      for (const x of [14, 72]) { g.beginPath(); g.roundRect(x, 22, 12, 50, 4); g.fill(); g.stroke(); }
      for (const y of [32, 52]) { g.beginPath(); g.roundRect(6, y, 84, 10, 3); g.fill(); g.stroke(); }
    });
    procObj.obor = makeCanvas(64, 112, g => {
      g.fillStyle = gradLin(g, 26, 30, 38, 106, [[0, '#8c5c36'], [1, '#4f311b']]);
      g.strokeStyle = OUT; g.lineWidth = 3;
      g.beginPath(); g.roundRect(27, 34, 10, 72, 4); g.fill(); g.stroke();
      g.fillStyle = '#473129'; g.beginPath(); g.ellipse(32, 34, 13, 8, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    });
    procObj.gentong = makeCanvas(80, 84, g => {
      g.fillStyle = gradRad(g, 32, 36, 4, 40, 46, 30, [[0, '#c77a52'], [0.6, '#944f32'], [1, '#592c1b']]);
      g.strokeStyle = OUT; g.lineWidth = 3.2;
      g.beginPath(); g.ellipse(40, 50, 26, 26, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = '#753d26'; g.beginPath(); g.ellipse(40, 24, 16, 7, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    });
    procObj.batu = makeCanvas(96, 72, g => {
      g.fillStyle = gradRad(g, 36, 24, 4, 48, 40, 40, [[0, '#b5b2a8'], [0.65, '#828078'], [1, '#52514d']]);
      g.strokeStyle = OUT; g.lineWidth = 3.2;
      g.beginPath(); g.moveTo(14, 58); g.quadraticCurveTo(10, 26, 44, 18); g.quadraticCurveTo(84, 18, 86, 56); g.quadraticCurveTo(48, 66, 14, 58); g.closePath(); g.fill(); g.stroke();
    });
    procObj.papanInap = makeCanvas(80, 104, g => {
      g.fillStyle = '#6b4226'; g.strokeStyle = OUT; g.lineWidth = 3;
      g.fillRect(36, 42, 8, 56); g.strokeRect(36, 42, 8, 56);
      g.fillStyle = '#b57b45'; g.beginPath(); g.roundRect(10, 14, 60, 34, 5); g.fill(); g.stroke();
      g.fillStyle = '#fff0c4'; g.font = 'bold 14px Georgia,serif'; g.textAlign = 'center'; g.fillText('INAP', 40, 36);
    });
    procObj.palang = makeCanvas(160, 76, g => {
      g.fillStyle = '#754a2b'; g.strokeStyle = OUT; g.lineWidth = 3;
      g.fillRect(14, 24, 12, 46); g.strokeRect(14, 24, 12, 46);
      g.fillRect(134, 24, 12, 46); g.strokeRect(134, 24, 12, 46);
      g.fillStyle = '#b8844c'; g.beginPath(); g.roundRect(8, 32, 144, 14, 4); g.fill(); g.stroke();
    });

    // Ayam desa HD (2 frame)
    procObj.ayam = [0, 1].map(f => makeCanvas(72, 72, g => {
      const y = f ? -3 : 0;
      g.fillStyle = gradRad(g, 32, 42 + y, 3, 36, 46 + y, 22, [[0, '#f29f4b'], [0.65, '#c9682a'], [1, '#823b18']]);
      g.strokeStyle = OUT; g.lineWidth = 3;
      g.beginPath(); g.ellipse(36, 46 + y, 18, 14, -0.1, 0, Math.PI * 2); g.fill(); g.stroke();
      g.beginPath(); g.arc(49, 32 + y, 10, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = '#d93829'; g.beginPath(); g.arc(49, 21 + y, 5, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = '#f2c55c'; g.beginPath(); g.moveTo(58, 30 + y); g.lineTo(66, 33 + y); g.lineTo(58, 36 + y); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#24130d'; g.beginPath(); g.arc(52, 30 + y, 2, 0, Math.PI * 2); g.fill();
    }));
  }
  bangunProcObj();

  function hexToRgb(h) {
    const v = parseInt((h || '#ffffff').slice(1), 16);
    return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
  }

  // Warnai ulang base PNG hand-painted Karakter Utama secara presisi per zona (baju, celana, rambut, sepatu) + aksesoris kepala!
  const heroTintCache = {};
  function buatBaseHeroTinted(kk) {
    const wanita = kk.gender === 'perempuan';
    const baseKey = wanita ? 'hero_perempuan' : 'hero_laki';
    const im = imgs[baseKey];
    if (!im) return null;
    const cKey = `${baseKey}_${kk.rambut}_${kk.baju}_${kk.celanaModel}_${kk.celanaWarna}_${kk.sepatu}`;
    if (heroTintCache[cKey]) return heroTintCache[cKey];

    const rO = cariOpsi('rambut', kk.rambut);
    const bO = cariOpsi('baju', kk.baju);
    const cwO = cariOpsi('celanaWarna', kk.celanaWarna);
    const spO = cariOpsi('sepatu', kk.sepatu);

    const [br, bg, bb] = hexToRgb(bO.c);
    const [cr, cg, cb] = hexToRgb(cwO.c);
    const [hr, hg, hb] = hexToRgb(rO.warna);
    const [sr, sg, sb] = hexToRgb(spO.c);
    const pendek = kk.celanaModel === 'pendek';
    const bTop = wanita ? 0.36 : 0.40, bBot = wanita ? 0.70 : 0.71;

    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
    const g = c.getContext('2d');
    g.drawImage(im, 0, 0);
    const id = g.getImageData(0, 0, c.width, c.height);
    const d = id.data;
    const W = c.width, H = c.height;

    for (let y = 0; y < H; y++) {
      const ny = y / H;
      for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        const a = d[i + 3];
        if (a < 24) continue;
        const r = d[i], gr = d[i + 1], b = d[i + 2];
        const mx = Math.max(r, gr, b), mn = Math.min(r, gr, b);
        const sat = mx > 0 ? (mx - mn) / mx : 0;
        const lum = (r * 0.299 + gr * 0.587 + b * 0.114) / 255;

        if (ny < 0.37 && lum < 0.36 && sat < 0.45) {
          // Zona rambut gelap: beri nuansa warna rambut pilihan (hitam/cokelat/mahoni)
          const k = Math.max(0.18, lum / 0.34);
          d[i]     = Math.min(255, Math.round(r * 0.42 + hr * k * 0.92));
          d[i + 1] = Math.min(255, Math.round(gr * 0.42 + hg * k * 0.92));
          d[i + 2] = Math.min(255, Math.round(b * 0.42 + hb * k * 0.92));
        } else if (ny >= bTop && ny <= bBot && sat < 0.29 && lum > 0.42) {
          // Zona baju netral (surjan/kebaya): lipatan & bayangan lukisan tetap terjaga 100%!
          const shade = Math.min(1.18, lum / 0.84);
          d[i]     = Math.min(255, Math.round(br * shade));
          d[i + 1] = Math.min(255, Math.round(bg * shade));
          d[i + 2] = Math.min(255, Math.round(bb * shade));
        } else if (ny > bBot && ny <= 0.90 && sat < 0.25 && lum > 0.30) {
          // Zona celana (panjang atau pendek)
          if (pendek && ny > 0.805) {
            const shade = Math.min(1.1, lum / 0.72);
            d[i]     = Math.min(255, Math.round(224 * shade));
            d[i + 1] = Math.min(255, Math.round(166 * shade));
            d[i + 2] = Math.min(255, Math.round(122 * shade));
          } else {
            const shade = Math.min(1.18, lum / 0.72);
            d[i]     = Math.min(255, Math.round(cr * shade));
            d[i + 1] = Math.min(255, Math.round(cg * shade));
            d[i + 2] = Math.min(255, Math.round(cb * shade));
          }
        } else if (ny > 0.905) {
          // Zona sepatu / sandal
          const isSkinFoot = sat > 0.28 && lum > 0.48 && spO.tipe === 'sandal';
          if (!isSkinFoot) {
            const shade = Math.min(1.15, Math.max(0.35, lum / 0.56));
            const mix = spO.tipe === 'sandal' ? 0.55 : 0.82;
            d[i]     = Math.min(255, Math.round(r * (1 - mix) + sr * shade * mix));
            d[i + 1] = Math.min(255, Math.round(gr * (1 - mix) + sg * shade * mix));
            d[i + 2] = Math.min(255, Math.round(b * (1 - mix) + sb * shade * mix));
          }
        }
      }
    }
    g.putImageData(id, 0, 0);
    // Garis keliman rapi kalau celana pendek
    if (pendek) {
      g.strokeStyle = 'rgba(51, 30, 20, 0.55)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(W * 0.25, H * 0.805); g.lineTo(W * 0.78, H * 0.805); g.stroke();
    }
    // Trim sabuk/selendang warna baju + pita bakiak/selop
    if (spO.strap) {
      g.fillStyle = spO.strap; g.strokeStyle = '#331e14'; g.lineWidth = 1.5;
      g.fillRect(W * 0.26, H * 0.935, W * 0.16, 4); g.fillRect(W * 0.58, H * 0.935, W * 0.18, 4);
    }
    heroTintCache[cKey] = c;
    return c;
  }

  function gambarHeroPng(k, dir, frame) {
    const kk = { ...KUSTOM_AWAL, ...(k || {}) };
    const base = buatBaseHeroTinted(kk);
    if (!base) return null;
    const W = 128, H = 160, OUT = '#331e14';
    const wanita = kk.gender === 'perempuan';
    const rO = cariOpsi('rambut', kk.rambut);
    const aO = cariOpsi('aksesoris', kk.aksesoris);
    const bO = cariOpsi('baju', kk.baju);

    return makeCanvas(W, H, g => {
      const bob = (frame % 2) ? -4 : 0;
      const tilt = frame === 1 ? 0.04 : frame === 3 ? -0.04 : 0;
      const sc = Math.min((W - 14) / base.width, (H - 18) / base.height);
      const dw = base.width * sc, dh = base.height * sc;

      g.save();
      g.translate(W / 2, H - 5 + bob);
      if (dir === 'left') g.scale(-1, 1);
      g.rotate(tilt);

      const topY = -dh;
      const hx = wanita ? dw * 0.04 : dw * 0.02;
      const hy = topY + dh * (wanita ? 0.19 : 0.20);
      const hr = dw * (wanita ? 0.42 : 0.36);

      // Lapisan belakang: rambut panjang terurai / kuncir / sanggul tambahan
      g.fillStyle = rO.warna; g.strokeStyle = OUT; g.lineWidth = 2.6;
      if (rO.pola === 'gondrong') {
        g.beginPath(); g.roundRect(hx - hr * 0.92, hy - hr * 0.2, hr * 1.84, dh * 0.34, 14); g.fill(); g.stroke();
      } else if (rO.pola === 'kuncir') {
        g.beginPath(); g.arc(hx - hr * 0.92, hy - hr * 0.1, hr * 0.34, 0, Math.PI * 2);
        g.arc(hx + hr * 0.88, hy - hr * 0.1, hr * 0.34, 0, Math.PI * 2); g.fill(); g.stroke();
      } else if (rO.pola === 'sanggul' && !wanita) {
        g.beginPath(); g.arc(hx, topY + 2, hr * 0.42, 0, Math.PI * 2); g.fill(); g.stroke();
      }

      // Gambar tubuh hand-painted utama
      g.drawImage(base, -dw / 2, topY, dw, dh);

      // Lapisan depan: 7 Aksesoris Kepala Nusantara presisi di atas mahkota kepala!
      const ay = topY + dh * (wanita ? 0.12 : 0.13);
      if (aO.id === 'iket') {
        g.fillStyle = gradLin(g, hx - hr, ay - 12, hx + hr, ay + 6, [[0, aO.warna], [1, '#7a221c']]);
        g.strokeStyle = OUT; g.lineWidth = 2.4;
        g.beginPath(); g.ellipse(hx, ay - 2, hr * 1.04, hr * 0.48, 0, Math.PI * 0.95, Math.PI * 2.05);
        g.quadraticCurveTo(hx, ay + 6, hx - hr * 1.04, ay - 2); g.fill(); g.stroke();
        g.fillStyle = bO.trim; g.beginPath(); g.roundRect(hx - hr, ay - 3, hr * 2, 4.5, 2); g.fill(); g.stroke();
      } else if (aO.id === 'blangkon') {
        g.fillStyle = gradLin(g, hx - hr, ay - 16, hx + hr, ay + 5, [[0, '#a66e40'], [0.6, '#6e4223'], [1, '#472814']]);
        g.strokeStyle = OUT; g.lineWidth = 2.4;
        g.beginPath(); g.ellipse(hx, ay - 1, hr * 1.06, hr * 0.62, 0, Math.PI * 0.96, Math.PI * 2.04);
        g.quadraticCurveTo(hx, ay + 5, hx - hr * 1.06, ay - 1); g.fill(); g.stroke();
        g.strokeStyle = '#e8ba54'; g.lineWidth = 1.7;
        for (let i = -14; i <= 14; i += 7) { g.beginPath(); g.moveTo(hx + i - 2, ay - 2); g.lineTo(hx + i + 2, ay - 8); g.stroke(); }
      } else if (aO.id === 'udeng') {
        g.fillStyle = gradLin(g, hx - hr, ay - 16, hx + hr, ay + 4, [[0, '#ffffff'], [1, '#d6cfc0']]);
        g.strokeStyle = OUT; g.lineWidth = 2.4;
        g.beginPath(); g.roundRect(hx - hr * 1.04, ay - 7, hr * 2.08, 9, 4); g.fill(); g.stroke();
        g.beginPath(); g.moveTo(hx - 9, ay - 4); g.lineTo(hx, ay - 20); g.lineTo(hx + 9, ay - 4); g.closePath(); g.fill(); g.stroke();
        g.fillStyle = '#d9a657'; g.fillRect(hx - hr, ay - 1, hr * 2, 2);
      } else if (aO.id === 'pita') {
        const px = hx + hr * 0.65, py = ay - 6;
        g.fillStyle = '#de4b6b'; g.strokeStyle = OUT; g.lineWidth = 2.2;
        g.beginPath(); g.ellipse(px - 7, py, 8, 5, -0.35, 0, Math.PI * 2); g.fill(); g.stroke();
        g.beginPath(); g.ellipse(px + 7, py, 8, 5, 0.35, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#fff6dd'; g.beginPath(); g.arc(px, py, 4, 0, Math.PI * 2); g.fill(); g.stroke();
      } else if (aO.id === 'bando') {
        g.strokeStyle = '#e8ba54'; g.lineWidth = 4;
        g.beginPath(); g.arc(hx, ay + 12, hr * 1.02, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
        for (const [fx, fy] of [[hx - 12, ay - 5], [hx, ay - 9], [hx + 12, ay - 5]]) {
          g.fillStyle = '#fffdf5'; g.strokeStyle = OUT; g.lineWidth = 1.8;
          g.beginPath(); g.arc(fx, fy, 4.8, 0, Math.PI * 2); g.fill(); g.stroke();
          g.fillStyle = '#f5b82e'; g.beginPath(); g.arc(fx, fy, 2, 0, Math.PI * 2); g.fill();
        }
      } else if (aO.id === 'caping') {
        g.fillStyle = gradLin(g, hx, ay - 24, hx, ay + 4, [[0, '#f0cc75'], [0.65, '#cfa048'], [1, '#996f2a']]);
        g.strokeStyle = OUT; g.lineWidth = 2.6;
        g.beginPath(); g.moveTo(hx, ay - 24); g.lineTo(hx + hr * 1.48, ay + 2);
        g.quadraticCurveTo(hx, ay + 9, hx - hr * 1.48, ay + 2); g.closePath(); g.fill(); g.stroke();
        g.strokeStyle = 'rgba(92, 60, 22, 0.35)'; g.lineWidth = 1.4;
        for (const ox of [-18, -9, 0, 9, 18]) { g.beginPath(); g.moveTo(hx, ay - 22); g.lineTo(hx + ox, ay + 3); g.stroke(); }
      }

      g.restore();
    });
  }

  let kustomAktif = { ...KUSTOM_AWAL };

  function gambarPngChar(im, dir, frame) {
    const W = 128, H = 160;
    return makeCanvas(W, H, g => {
      const bob = (frame % 2) ? -4 : 0;
      const tilt = frame === 1 ? 0.035 : frame === 3 ? -0.035 : 0;
      const sc = Math.min((W - 10) / im.width, (H - 12) / im.height);
      const dw = im.width * sc, dh = im.height * sc;
      g.save();
      g.translate(W / 2, H - 6 + bob);
      if (dir === 'left') g.scale(-1, 1);
      g.rotate(tilt);
      g.drawImage(im, -dw / 2, -dh, dw, dh);
      g.restore();
    });
  }

  function getNpcPng(id) {
    const base = ALIAS_NPC_PNG[id] || id;
    return imgs[`npc_${base}`] || null;
  }

  function getChar(id, dir, frame) {
    if (!GAYA_CHAR[id]) return null;
    const key = `${id}_${dir}_${frame}`;
    if (!charCache[key]) {
      if (id === 'jaka') {
        charCache[key] = gambarHeroPng(kustomAktif, dir, frame) || gambarCharHD(id, dir, frame);
      } else {
        const im = getNpcPng(id);
        charCache[key] = im ? gambarPngChar(im, dir, frame) : gambarCharHD(id, dir, frame);
      }
    }
    return charCache[key];
  }
  function getPortrait(id) {
    if (!GAYA_CHAR[id]) return null;
    if (!portCache[id]) {
      const im = id === 'jaka' ? null : getNpcPng(id);
      const c = document.createElement('canvas'); c.width = 128; c.height = 128;
      const g = c.getContext('2d');
      if (im) {
        const crop = Math.min(im.width, im.height * 0.68);
        const sx = (im.width - crop) / 2, sy = 0;
        g.drawImage(im, sx, sy, crop, crop, 0, 0, 128, 128);
      } else {
        const full = getChar(id, 'down', 0);
        g.drawImage(full, 12, 4, 104, 104, 0, 0, 128, 128);
      }
      portCache[id] = c.toDataURL();
    }
    return portCache[id];
  }

  function getObj(name) {
    if (imgs[name]) return imgs[name];
    if (procObj[name]) return procObj[name];
    return null;
  }

  function setPemain(k) {
    kustomAktif = { ...KUSTOM_AWAL, ...(k || {}) };
    GAYA_CHAR.jaka = gayaDariKustom(kustomAktif);
    hapusCacheChar('jaka');
    if (typeof Sprites !== 'undefined' && Sprites.perbaruiJaka) Sprites.perbaruiJaka(kustomAktif);
  }
  const gambarKustom = (k, dir = 'down', frame = 0) => gambarHeroPng(k, dir, frame) || gambarGayaHD(gayaDariKustom(k), dir, frame);

  function daftarNpc(petaNpc) { Object.assign(GAYA_CHAR, petaNpc); }
  function daftarObj(nama, canvasObj, ukuran) {
    if (canvasObj) procObj[nama] = canvasObj;
    if (ukuran) UKURAN_OBJ[nama] = ukuran;
  }
  const ekstra = { getEnemy: () => null, getBoss: () => null };
  function setEkstra(fnObj) { Object.assign(ekstra, fnObj); }

  return {
    imgs, UKURAN_OBJ, KUSTOM_OPSI, KUSTOM_AWAL, onLoad, siap,
    getChar, getPortrait, getObj, setPemain, gambarKustom,
    daftarNpc, daftarObj, setEkstra,
    getEnemy: (...a) => ekstra.getEnemy(...a),
    getBoss: (...a) => ekstra.getBoss(...a),
    ayam: procObj.ayam,
  };
})();
