// Mesin utama: gerak, kamera, dialog, pertarungan, efek visual, jurnal, arena bos, dan gambar ke layar.
(() => {
  // ---------- ANGKA YANG MUDAH DIUBAH ----------
  const SPEED = 78;             // kecepatan jalan Jaka (piksel per detik)
  const NYAWA_AWAL = 5;
  const MUSUH = {
    kepiting: { hp: 3, r: 9, koin: 2 },
    awak: { hp: 4, r: 8, koin: 3 },
    arca: { hp: 6, r: 8, koin: 4 },
    lutung: { hp: 4, r: 8, koin: 3 },
    banaspati: { hp: 5, r: 10, koin: 4 },
    tuyul: { koin: 1, hp: 2, speed: 58, lari: 84, lihat: 95, r: 7 },
    leak: { koin: 4, hp: 4, speed: 44, lihat: 135, r: 10, wilayah: 120, jeda: 2.4, api: 92 },
    silumanIkan: { hp: 5, r: 9, koin: 4 },
    celuluk: { hp: 5, r: 9, koin: 4 },
    bajangLaut: { hp: 6, r: 9, koin: 5 },
    bayangKala: { hp: 7, r: 10, koin: 6 },
  };

  const screen = document.getElementById('layar'), g = screen.getContext('2d');
  const screen3d = document.getElementById('layar3d');
  const minimapEl = document.getElementById('minimap');
  const $ = id => document.getElementById(id);
  const diorama = (screen3d && typeof Diorama3D !== 'undefined') ? Diorama3D.buat(screen3d) : null;
  if (typeof SpritesHD !== 'undefined' && diorama) SpritesHD.onLoad(() => diorama.segarkanAset());
  let G = g; // kanvas aktif untuk helper shadow()/flame() agar bos bisa digambar ke kanvas 3D juga
  const MAPS = { desa: Desa, hutan: Hutan, candi: Candi, karang: Karang, bakau: Bakau, kapal: Kapal, argasari: Argasari, lereng: Lereng, kawah: Kawah, kotaraja: Kotaraja, pelataran: Pelataran, istana: Istana, toba: Toba, hulu: Hulu, dasar: Dasar, girah: Girah, setra: Setra, pura: Pura, sade: Sade, bukit: Bukit, seger: Seger, gerhana: Gerhana, jalanlangit: JalanLangit, mulutkala: MulutKala };
  for (const m of Object.values(MAPS)) m.gambar = m.drawGround();

  // Kemajuan cerita. quest: 0..27 (lihat masing-masing peta).
  const S = { nama: Simpanan.NAMA_AWAL, kustom: typeof SpritesHD !== 'undefined' ? { ...SpritesHD.KUSTOM_AWAL } : null, quest: 0, golok: 0, koin: 5, nyawa: NYAWA_AWAL, maks: NYAWA_AWAL, kantong: 0, candiAman: false, bekal: false, arca: false, obor: false, tamat: false,
    tas: [], tasMaks: 8, cepat: null, bonus: 0, inap: null, kenalPedagang: false, peti: {}, petik: {}, waktu: 0, kunjung: {},
    pustaka: {}, rekorBos: {}, rekorRush: null,
    // Bab 2
    lentera: false, lonceng: false, kunciKapal: false, batu2: false, mutiara: 0, asah: false, jimat: false, tamat2: false,
    // Bab 3
    torak: false, kain: false, edelweis: 0, jamuAkar: false, terompah: false, cermin: false, tuasKiri: false, tuasKanan: false, batu3: false, tamat3: false,
    // Bab 4
    jonggrang: false, gerbang: false, ubin: false, cerminJiwa: false, bayang: false, kunciIstana: false, wayang: 0, gunungan: false, rompi: false, pamor: false, tamat4: false,
    // Bab 5
    bab5: false, sisik: 0, benang: 0, ulosBerkah: false, airPintu: [false, false, false], pintuDanau: false, cahayaJanji: false, tamat5: false,
    // Bab 6
    penawar: 0, kamboja: 0, kambojaBerkah: false, lenteraDesa: {}, lenteraPura: false, cahayaWelas: false, tamat6: false,
    // Bab 7
    tandaDamai: 0, songket: 0, songketBerkah: false, nyaleBatu: {}, jalanNyale: false, cahayaFajar: false, tamat7: false, lesung: 0, ajak: {},
    // Bab 8
    lenteraKala: false, kerisDilebur: false, tamat8: false, rekorRush8: null,
    dongengLihat: {},
  };
  const TUJUAN = [
    'Bicaralah dengan Empu Wira', 'Temui Mbok Randa di timur laut alun-alun', 'Kembalilah kepada Empu Wira',
    'Tunjukkan golok kepada Prajurit Gapura di utara', 'Cari candi di utara hutan',
    'Ceritakan ukiran pintu candi kepada Mbok Randa', 'Masuklah ke candi dengan tiga bekal', 'Bawa pulang keris kepada Empu Wira', 'Bicaralah dengan Empu Wira',
    'Naiklah pedati Pak Kusir di barat desa', 'Temui Pak Nara di Karang Segara', 'Temui Mak Rubayah di tepi pantai timur',
    'Cari kapal batu di balik hutan bakau, di timur', 'Sampaikan maaf Malin kepada Mak Rubayah', 'Naiklah pedati ke Argasari',
    'Temui Ki Arga di alun-alun Argasari', 'Temui Dayang Sumbi di rumah selatan', 'Cari torak di lereng barat gunung', 'Bawa torak kepada Dayang Sumbi',
    'Masuklah ke kawah di puncak gunung', 'Sampaikan kabar kepada Dayang Sumbi', 'Naiklah pedati ke Kotaraja',
    'Temui Patih Wirabumi di depan istana', 'Bebaskan tiga warga di Pelataran Seribu Candi, timur kota', 'Kembalilah kepada Roro Jonggrang', 'Masuklah ke istana di utara kota',
    'Pulanglah ke Wanagiri dan temui Empu Wira', 'Temui Empu Wira di Desa Wanagiri',
    'Temui Samosir di tepi selatan Desa Tepi Danau', 'Temui Pak Toba dan cari 3 Sisik Emas di Hulu Pinus',
    'Tunjukkan tiga Sisik Emas kepada Samosir', 'Masuklah ke Gua Dasar Danau di utara Hulu Pinus',
    'Sampaikan pesan Naga Danau kepada Pak Toba', 'Berlayarlah ke Desa Girah lewat perahu',
    'Temui Tetua Made di alun-alun Desa Girah', 'Temui Ratna Manggali di rumah barat daya Girah',
    'Kumpulkan 3 Bahan Penawar di Setra Beringin & nyalakan 3 Lentera Desa', 'Temui Barong lalu masuk ke Halaman Pura Kuno di utara Setra',
    'Kembali ke alun-alun Girah dan temui Tetua Made', 'Berlayarlah ke Desa Sade, Lombok lewat perahu',
    'Temui Putri Mandalika di alun-alun Desa Sade', 'Temui para pangeran & cari 3 Tanda Damai di Bukit Merese',
    'Bawa tiga Tanda Damai kepada Putri Mandalika', 'Ikuti cahaya nyale menuju Pantai Seger di utara Bukit Merese',
    'Sampaikan kabar damai kepada Pangeran Rinjani di Desa Sade', 'Berangkatlah ke Wanagiri dalam Gerhana lewat perahu/pedati',
    'Temui Empu Wira di Wanagiri dalam Gerhana', 'Naiklah lewat Tangga Jalan Langit di utara desa',
    'Masuk ke Mulut Batara Kala dan nyalakan 3 lentera berantai', 'Hadapi Batara Kala mengikuti irama lesung dan gong',
    'Pulanglah kepada Empu Wira di Wanagiri dalam Gerhana untuk menutup segel', 'Tamat! Jelajahi seluruh Nusantara atau coba Ujian Delapan Penjaga!',
  ];

  let setelan = Simpanan.setelan();
  let map = Desa, vw = 320, vh = 180, skalaLayar = 1, time = 0, snap = true;
  let mode = 'judul'; // judul | cerita | main | dialog | pindah | kalah | tamat | panel | jeda | jurnal
  let fade = 0, tujuanPindah = null, shake = 0, freeze = 0;
  let enemies = [], fires = [], items = [], puffs = [], pops = [], jejakKaki = [], bayangGuling = [];
  let bos = null, hamparan = [], jedaBekal = 0, dorongT = 0, arena = null;
  const sudahKalah = new Set();
  const cam = { x: 0, y: 0 };
  const player = {
    x: Desa.start.x, y: Desa.start.y, dir: 'down', walk: 0, moving: false, kebal: 0, tebas: 0, jeda: 0, kx: 0, ky: 0, cepat: 0,
    guling: 0, jedaGuling: 0, gx: 0, gy: 0, tahan: 0, putar: 0, siapPamor: false, langkahJejak: 0,
  };
  let tahanSerang = false;

  for (const m of Object.values(MAPS)) { m.semua = m.npcs.slice(); m.npcs.splice(0, Infinity, ...m.semua.filter(n => !n.muncul || n.muncul(S))); for (const n of m.semua) n.home = n.dir; }
  for (const c of Object.values(MAPS).flatMap(m => m.chickens)) Object.assign(c, { vx: 0, vy: 0, wait: Math.random() * 3, left: false });

  // ---------- SUARA ----------
  let audio = null, bisu = false, utama = null, musik = null, sfx = null, videoAktif = false;
  function terapkanVolume() {
    if (!utama) return;
    utama.gain.value = bisu ? 0 : 1;
    if (musik) musik.gain.value = videoAktif ? 0 : setelan.volMusik;
    if (sfx) sfx.gain.value = videoAktif ? 0 : setelan.volSfx;
  }
  function nada(f0, f1, dur, type = 'square', vol = 0.05, delay = 0) {
    if (bisu || !audio || !sfx || setelan.volSfx <= 0.001) return;
    const t = audio.currentTime + delay, o = audio.createOscillator(), v = audio.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(v).connect(sfx); o.start(t); o.stop(t + dur);
  }
  const BUNYI = {
    geser: () => nada(90, 60, 0.25, 'sawtooth', 0.07),
    genta: () => { nada(880, 878, 1.2, 'sine', 0.12); nada(2430, 2420, 0.5, 'sine', 0.05); },
    raung: () => { nada(95, 48, 0.7, 'sawtooth', 0.13); nada(140, 60, 0.6, 'square', 0.04); },
    hentak: () => nada(110, 30, 0.35, 'square', 0.13),
    tang: () => { nada(1900, 1700, 0.08, 'square', 0.03); nada(2700, 2600, 0.12, 'triangle', 0.05); },
    lempar: () => nada(300, 700, 0.14, 'triangle', 0.09),
    tebas: () => nada(620, 180, 0.1, 'triangle', 0.09),
    pamor: () => { nada(420, 980, 0.14, 'triangle', 0.11); nada(780, 220, 0.22, 'sawtooth', 0.06, 0.04); },
    siapPamor: () => { nada(880, 1320, 0.12, 'sine', 0.06); },
    guling: () => { nada(280, 120, 0.14, 'triangle', 0.08); },
    kena: () => nada(260, 70, 0.14, 'square', 0.07),
    mati: () => { nada(320, 50, 0.3, 'sawtooth', 0.06); nada(500, 90, 0.2, 'square', 0.03, 0.05); },
    luka: () => nada(170, 60, 0.28, 'sawtooth', 0.09),
    koin: () => { nada(880, 890, 0.07, 'square', 0.04); nada(1318, 1320, 0.16, 'square', 0.04, 0.07); },
    curi: () => { nada(900, 500, 0.09, 'square', 0.05); nada(700, 350, 0.12, 'square', 0.05, 0.08); },
    sehat: () => [523, 659, 784].forEach((f, i) => nada(f, f, 0.18, 'triangle', 0.09, i * 0.08)),
    api: () => nada(120, 420, 0.25, 'sawtooth', 0.04),
    penting: () => [392, 523, 659, 784].forEach((f, i) => nada(f, f, 0.3, 'triangle', 0.1, i * 0.12)),
  };
  function suaraBicara(nama) {
    const berat = /Buto|Nakhoda|Penjaga|Empu|Patih|Raja|Arga|Dalang|Nara|Durgasana|Toba|Sitorus|Poltak|Naga|Made|Komang|Ketut|Barong|Pangeran|Amaq|Lalu|Ombak|Kala/.test(nama);
    const tinggi = /Mbok|Rubayah|Dayang|Jonggrang|Lilis|Nyai|Sari|Inah|Laras|Buyung|Ompung|Tiur|Samosir|Ratna|Luh|Mandalika|Inaq/.test(nama);
    const f = berat ? 190 + Math.random() * 45 : tinggi ? 470 + Math.random() * 80 : 320 + Math.random() * 60;
    nada(f, f * 0.92, 0.045, berat ? 'triangle' : 'sine', 0.025);
  }

  // ---------- UKURAN LAYAR ----------
  const pakai3D = () => !!diorama && setelan.tampilan !== '2d';
  function segarkanTampilan() {
    const on = pakai3D();
    document.body.classList.toggle('mode3d', on);
    if (screen3d) screen3d.hidden = !on;
  }
  function resize() {
    segarkanTampilan();
    const dpr = window.devicePixelRatio || 1, w = innerWidth * dpr, h = innerHeight * dpr;
    const potrait = innerHeight > innerWidth;
    const s = Math.max(1, Math.round(Math.min(w / (potrait ? 250 : 340), h / (potrait ? 250 : 200))));
    skalaLayar = s / dpr;
    vw = Math.min(Desa.PX, Math.ceil(w / s)); vh = Math.min(Desa.PY, Math.ceil(h / s));
    screen.width = vw; screen.height = vh;
    screen.style.width = vw * skalaLayar + 'px'; screen.style.height = vh * skalaLayar + 'px';
    g.imageSmoothingEnabled = false; snap = true;
    if (diorama) diorama.resize();
  }
  addEventListener('resize', resize); resize();

  // ---------- TOMBOL ----------
  const DIRS = {
    KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down',
    KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right',
  };
  const held = new Set();
  function siapkanSuara() {
    if (!audio && window.AudioContext) {
      audio = new AudioContext();
      utama = audio.createGain(); utama.connect(audio.destination);
      musik = audio.createGain(); musik.connect(utama);
      sfx = audio.createGain(); sfx.connect(utama);
      terapkanVolume();
    }
    if (audio && audio.state === 'suspended') audio.resume();
  }
  function mulaiTahanSerang() {
    if (mode !== 'main' || !S.golok) return;
    tahanSerang = true; player.tahan = 0; player.siapPamor = false;
    serang();
  }
  function lepasTahanSerang() {
    if (!tahanSerang) return;
    tahanSerang = false;
    if (mode === 'main' && S.golok && player.tahan >= 0.42 && player.guling <= 0) serangPamor();
    player.tahan = 0; player.siapPamor = false;
  }

  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    siapkanSuara();
    if (mode === 'judul' || mode === 'jeda') {
      menu.tombol(e);
      if (e.code === 'KeyM' && !e.repeat && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) gantiSuara();
      return;
    }
    if (mode === 'jurnal') {
      e.preventDefault();
      if (!e.repeat) jurnal.tombol(e.code);
      return;
    }
    if (mode === 'dongeng') {
      e.preventDefault();
      if (!e.repeat && typeof Dongeng !== 'undefined') Dongeng.tombol(e.code);
      return;
    }
    if (videoAktif) {
      if ((e.code === 'Escape' || e.code === 'Space') && !e.repeat) { e.preventDefault(); tutupVideo(true); }
      else if (e.code === 'KeyM' && !e.repeat) gantiSuara();
      return;
    }
    if (e.code === 'Escape' && !e.repeat && (mode === 'cerita' || mode === 'main')) { e.preventDefault(); if (mode === 'cerita') mulaiBermain(); else bukaJeda(); return; }
    if (mode === 'panel') { if (e.code !== 'KeyM') e.preventDefault(); if (!e.repeat || DIRS[e.code]) tas.tombol(e.code, DIRS[e.code]); if (e.code !== 'KeyM') return; }
    if (mode === 'main' && !e.repeat) {
      if (e.code === 'KeyI') { tas.bukaTas(); return; }
      if (e.code === 'KeyQ') { tas.pakaiCepat(); return; }
      if (e.code === 'KeyC') { tas.gantiCepat(); return; }
      if (e.code === 'KeyP' || e.code === 'Tab') { e.preventDefault(); jurnal.buka(); return; }
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') { e.preventDefault(); guling(); return; }
    }
    if (DIRS[e.code]) { held.add(e.code); e.preventDefault(); }
    if (['KeyE', 'Enter', 'Space', 'KeyJ'].includes(e.code)) {
      e.preventDefault();
      if (e.repeat) return;
      if (mode === 'main' && S.golok && (e.code === 'Space' || e.code === 'KeyJ')) mulaiTahanSerang(); else action();
    }
    if (e.code === 'KeyM' && !e.repeat) gantiSuara();
    const angkaTombol = /^(?:Digit|Numpad)([123])$/.exec(e.code);
    if (angkaTombol && !e.repeat) lempar(angkaTombol[1] - 1);
  });
  addEventListener('keyup', e => {
    held.delete(e.code);
    if (e.code === 'Space' || e.code === 'KeyJ') lepasTahanSerang();
  });
  function gantiSuara() { bisu = !bisu; terapkanVolume(); if (videoEl) videoEl.muted = bisu; if (bisu && typeof SuaraNPC !== 'undefined') SuaraNPC.henti(); refreshHud(); }
  addEventListener('blur', () => { held.clear(); tahanSerang = false; player.tahan = 0; player.siapPamor = false; });

  // Ketukan yang membuka sebuah jendela tidak boleh ikut memencet tombol di jendela itu (di HP, klik baru datang saat jari diangkat).
  const JENDELA = '#menu, #panel, #jurnal, #dongeng, #layarVideo';
  let jendelaDitekan = null;
  addEventListener('pointerdown', e => { jendelaDitekan = e.target.closest ? e.target.closest(JENDELA) : null; }, true);
  addEventListener('click', e => {
    const j = e.detail > 0 && e.target.closest ? e.target.closest(JENDELA) : null;
    if (j && j !== jendelaDitekan) { e.stopPropagation(); e.preventDefault(); }
  }, true);

  // Klik pintar: klik dekat NPC/benda → bicara/interaksi; klik slot Q → ganti item; klik lain → tebas; klik kanan → guling.
  addEventListener('contextmenu', e => {
    if (mode === 'main') { e.preventDefault(); siapkanSuara(); guling(); }
  });
  addEventListener('pointerdown', e => {
    if (e.button === 2) return;
    siapkanSuara();
    if (mode === 'panel' || mode === 'jurnal' || mode === 'judul' || mode === 'jeda' || mode === 'dongeng' || videoAktif) return;
    if (mode === 'main') {
      const r = screen.getBoundingClientRect();
      const sx = (e.clientX - r.left) / r.width * vw, sy = (e.clientY - r.top) / r.height * vh;
      // Klik slot Q di HUD untuk mengganti makanan cepat
      const qx = S.bekal ? 66 : 5;
      if (S.cepat && sx >= qx && sx <= qx + 28 && sy >= 35 && sy <= 62) { tas.gantiCepat(); return; }
      const hit3d = pakai3D() ? diorama.raycastGround(e.clientX, e.clientY) : null;
      const wx = hit3d ? hit3d.x : sx + Math.round(cam.x), wy = hit3d ? hit3d.y : sy + Math.round(cam.y);
      const t = nearest();
      if (t && Math.hypot(wx - t.x, wy - (t.y - 10)) < 32) { action(); return; }
      if (!S.golok && t) { action(); return; }
      mulaiTahanSerang();
    } else action();
  });
  addEventListener('pointerup', () => lepasTahanSerang());
  $('menu').addEventListener('pointerdown', e => { siapkanSuara(); e.stopPropagation(); });
  $('tombolJeda').addEventListener('pointerdown', e => { e.stopPropagation(); siapkanSuara(); if (mode === 'main') bukaJeda(); });
  $('tombolJurnal').addEventListener('pointerdown', e => { e.stopPropagation(); siapkanSuara(); if (mode === 'main') jurnal.buka(); });
  const btnPenuh = $('tombolPenuh');
  function bisaPenuh() { return !!(document.fullscreenEnabled || document.webkitFullscreenEnabled); }
  function sedangPenuh() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function gantiLayarPenuh() {
    try {
      if (sedangPenuh()) {
        (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      } else {
        const el = document.documentElement;
        const p = (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
        if (p && p.catch) p.catch(() => {});
      }
    } catch { /* abaikan */ }
  }
  if (btnPenuh && bisaPenuh()) {
    btnPenuh.hidden = false;
    btnPenuh.addEventListener('pointerdown', e => { e.stopPropagation(); siapkanSuara(); gantiLayarPenuh(); });
    document.addEventListener('fullscreenchange', () => { btnPenuh.textContent = sedangPenuh() ? '✕⛶' : '⛶'; resize(); });
  }
  minimapEl.addEventListener('pointerdown', e => { e.stopPropagation(); siapkanSuara(); if (mode === 'main') jurnal.buka('peta'); });

  // ---------- MENYIMPAN DAN MEMULAI ----------
  let berhenti = false;
  const data = () => JSON.parse(JSON.stringify({ S, peta: arena ? arena.asal.mapId : map.id, pos: arena ? { x: arena.asal.x, y: arena.asal.y, dir: arena.asal.dir } : { x: player.x, y: player.y, dir: player.dir }, kapan: Date.now() }));
  function simpan() {
    if (mode === 'judul' || mode === 'cerita' || berhenti || arena) return;
    Simpanan.tulis(0, data());
  }
  const LANGSUNG = 'pusaka-wanagiri-langsung';
  function muatUlangHalaman(langsung) {
    berhenti = true;
    try { if (langsung) sessionStorage.setItem(LANGSUNG, '1'); } catch { /* abaikan */ }
    location.reload();
  }
  function ubahSetelan(k, v) {
    setelan[k] = v;
    Simpanan.simpanSetelan(setelan);
    terapkanVolume();
    if (k === 'tampilan') resize();
    kontrol.segarkanTampil();
    segarkanMinimap();
  }
  function terapkanKustom(k) {
    if (typeof SpritesHD === 'undefined') return;
    S.kustom = { ...SpritesHD.KUSTOM_AWAL, ...(k || {}) };
    SpritesHD.setPemain(S.kustom);
  }
  const menu = buatMenu({
    S, data, mulai: mulaiMain, baru: mulaiCerita, lanjut: tutupJeda, suara: gantiSuara, bisu: () => bisu,
    setelan: () => setelan, ubahSetelan, bukaJurnal: () => jurnal.buka(),
    bisaPenuh, sedangPenuh, gantiLayarPenuh,
    ubahKustom(nama, k) { S.nama = nama; namaDiLayar(); terapkanKustom(k); simpan(); },
    namaPeta: id => MAPS[id] ? MAPS[id].nama : '?',
    muatUlang(d) { if (!Simpanan.tulis(0, d)) return false; muatUlangHalaman(true); return true; },
    keJudul() { simpan(); muatUlangHalaman(false); },
  });
  function bukaJeda() { simpan(); if (typeof SuaraNPC !== 'undefined') SuaraNPC.henti(); mode = 'jeda'; player.moving = false; tahanSerang = false; held.clear(); document.body.classList.add('jeda'); kontrol.segarkanTampil(); menu.jeda(); }
  function tutupJeda() { menu.tutup(); document.body.classList.remove('jeda'); held.clear(); mode = 'main'; refreshHud(); kontrol.segarkanTampil(); }

  function mulaiMain(d) {
    menu.tutup(); mode = 'main'; document.body.classList.add('mulai');
    Object.assign(S, JSON.parse(JSON.stringify(d.S)));
    terapkanKustom(S.kustom);
    if (!S.pustaka) S.pustaka = {};
    if (!S.rekorBos) S.rekorBos = {};
    // Simpanan lama: bab yang sudah dilewati tidak memutar dongengnya lagi (tetap bisa ditonton dari Jurnal).
    S.dongengLihat = { ...S.dongengLihat };
    if (typeof Dongeng !== 'undefined') Dongeng.KISAH.forEach((k, i) => {
      const lanjutan = Dongeng.KISAH[i + 1];
      if ((S.kunjung && S.kunjung[k.peta]) || (lanjutan ? lanjutan.buka(S) : S.quest >= 46)) S.dongengLihat[k.bab] = true;
    });
    S.nyawa = S.maks;
    Jurnal.sinkronPustaka(S);
    if (S.quest >= 4) Desa.bukaGapura();
    if (S.candiAman) for (const m of Hutan.enemies) if (m.sekali) sudahKalah.add(m);
    const ke = d.peta === 'gerhana' && S.quest >= 51 ? Desa : MAPS[d.peta] || Desa, p = d.pos;
    masuk(ke.id, ke.start);
    if (p && !ke.dungeon && Number.isFinite(p.x) && Number.isFinite(p.y) && !blocked(p.x, p.y, player)) { Object.assign(player, { x: p.x, y: p.y, dir: ARAH[p.dir] ? p.dir : 'down' }); snap = true; }
    player.kebal = 2;
    namaDiLayar(); refreshHud(); kontrol.segarkanTampil(); simpan();
  }

  // ---------- CERITA PEMBUKA & VIDEO CUTSCENE ----------
  let adegan = 0, umurAdegan = 0;
  let videoMenutup = false, videoMenungguPutar = false, videoMulaiAt = 0, videoTimerFade = null, videoOpsi = null, videoSesi = 0;
  const layarVideoEl = $('layarVideo');
  const videoEl = $('videoPembuka');
  const btnLewatiVideo = $('tombolLewatiVideo');
  const btnPutarVideo = $('tombolPutarVideo');

  function mulaiSlideCerita() {
    $('cerita').hidden = false;
    pasangAdegan(0);
  }
  function gagalVideo() {
    if (!videoAktif || videoMenutup) return;
    const opsi = videoOpsi;
    videoOpsi = null;
    if (videoTimerFade) { clearTimeout(videoTimerFade); videoTimerFade = null; }
    if (videoEl) { try { videoEl.pause(); videoEl.currentTime = 0; } catch { /* abaikan */ } }
    if (btnPutarVideo) btnPutarVideo.hidden = true;
    if (layarVideoEl) { layarVideoEl.classList.remove('tampil'); layarVideoEl.hidden = true; }
    videoAktif = false; videoMenutup = false; videoMenungguPutar = false;
    terapkanVolume();
    if (opsi && opsi.onGagal) opsi.onGagal();
    else if (opsi && opsi.onSelesai) opsi.onSelesai();
  }
  function tutupVideo(lanjut = true) {
    if (!videoAktif || videoMenutup) return;
    videoMenutup = true; videoMenungguPutar = false;
    const sesi = videoSesi;
    const opsi = videoOpsi;
    videoOpsi = null;
    if (videoTimerFade) { clearTimeout(videoTimerFade); videoTimerFade = null; }
    if (videoEl) { try { videoEl.pause(); videoEl.currentTime = 0; } catch { /* abaikan */ } }
    if (btnPutarVideo) btnPutarVideo.hidden = true;
    if (layarVideoEl) layarVideoEl.classList.remove('tampil');
    videoTimerFade = setTimeout(() => {
      if (sesi !== videoSesi) return;
      videoTimerFade = null;
      if (layarVideoEl) layarVideoEl.hidden = true;
      videoAktif = false; videoMenutup = false;
      terapkanVolume();
      if (lanjut && opsi && opsi.onSelesai) opsi.onSelesai();
    }, 500);
  }
  if (videoEl) {
    videoEl.addEventListener('error', () => {
      if (videoAktif && !videoMenutup) gagalVideo();
    });
    videoEl.addEventListener('ended', () => {
      if (videoAktif && !videoMenutup) tutupVideo(true);
    });
  }
  if (btnLewatiVideo) {
    btnLewatiVideo.addEventListener('click', e => { e.stopPropagation(); tutupVideo(true); });
  }
  if (btnPutarVideo && videoEl) {
    btnPutarVideo.addEventListener('click', e => {
      e.stopPropagation();
      if (!videoAktif || videoMenutup) return;
      const sesi = videoSesi;
      videoMenungguPutar = false;
      btnPutarVideo.hidden = true;
      videoEl.muted = bisu;
      const p = videoEl.play();
      if (p && typeof p.catch === 'function') p.catch(() => { if (sesi === videoSesi) gagalVideo(); });
    });
  }
  if (layarVideoEl) {
    layarVideoEl.addEventListener('pointerup', e => {
      if (!videoAktif || videoMenutup || videoMenungguPutar) return;
      if (e.target && e.target.closest && e.target.closest('button')) return;
      if (e.pointerType === 'touch' && performance.now() - videoMulaiAt > 450) tutupVideo(true);
    });
  }
  function putarVideoCutscene(src, { ariaLabel = 'Video Pusaka Wanagiri', onSelesai, onGagal } = {}) {
    if (!layarVideoEl || !videoEl || !src) {
      if (onGagal) onGagal(); else if (onSelesai) onSelesai();
      return;
    }
    if (videoTimerFade) { clearTimeout(videoTimerFade); videoTimerFade = null; }
    const sesi = ++videoSesi;
    videoOpsi = { onSelesai, onGagal };
    videoAktif = true; videoMenutup = false; videoMenungguPutar = false; videoMulaiAt = performance.now();
    terapkanVolume();
    if (typeof SuaraNPC !== 'undefined') SuaraNPC.henti();
    $('cerita').hidden = true;
    if (btnPutarVideo) btnPutarVideo.hidden = true;
    layarVideoEl.setAttribute('aria-label', ariaLabel);
    layarVideoEl.classList.remove('tampil');
    layarVideoEl.hidden = false;
    void layarVideoEl.offsetWidth;
    layarVideoEl.classList.add('tampil');
    videoEl.muted = bisu;
    videoEl.src = src;
    videoEl.load();
    let janji = null;
    try { janji = videoEl.play(); } catch { gagalVideo(); return; }
    if (janji && typeof janji.catch === 'function') {
      janji.catch(err => {
        if (sesi !== videoSesi || !videoAktif || videoMenutup) return;
        if (err && err.name === 'NotAllowedError' && btnPutarVideo) {
          videoMenungguPutar = true;
          btnPutarVideo.hidden = false;
        } else {
          gagalVideo();
        }
      });
    }
  }
  function mulaiCerita(nama, kustom) {
    menu.tutup(); S.nama = nama; terapkanKustom(kustom); namaDiLayar();
    mode = 'cerita'; document.body.classList.add('mulai', 'bercerita');
    kontrol.segarkanTampil(); segarkanMinimap();
    putarVideoCutscene('assets/video/pembuka.mp4', {
      ariaLabel: 'Video Pembuka Pusaka Wanagiri',
      onSelesai: () => { if (mode === 'cerita') mulaiBermain(); },
      onGagal: () => { if (mode === 'cerita') mulaiSlideCerita(); },
    });
  }
  function pasangAdegan(i) {
    const a = Pembuka.ADEGAN[adegan = i];
    umurAdegan = 0; fade = 1; snap = true; map = MAPS[a.peta];
    Object.assign(player, { x: a.x, y: a.y, dir: 'down', kebal: 0, moving: false });
    enemies = (a.musuh || []).map(([type, x, y]) => buatMusuh({ type, x: a.x + x, y: a.y + y }));
    const p = $('ceritaTeks'); p.textContent = teks(a.teks); p.classList.remove('muncul'); void p.offsetWidth; p.classList.add('muncul');
  }
  function adeganLanjut() { if (umurAdegan < 0.4) return; if (adegan + 1 < Pembuka.ADEGAN.length) pasangAdegan(adegan + 1); else mulaiBermain(); }
  function mulaiBermain() {
    $('cerita').hidden = true; document.body.classList.remove('bercerita');
    fade = 0; mode = 'main'; masuk('desa', Desa.start); refreshHud(); kontrol.segarkanTampil(); simpan();
    cekDongengBab('desa');
  }

  const layarSentuh = () => document.body.classList.contains('pakaiSentuh');
  // Di HP tidak ada keyboard: petunjuk tombol diganti dengan tombol di layar.
  const petunjukSentuh = t => t.replace('Tekan I untuk membuka tas, dan Q untuk cepat memakan bekalmu.', 'Sentuh tombol Tas untuk membuka tas, dan gambar makanan untuk cepat memakan bekalmu.').replace(/ \(E\)/g, '').replace(/Tekan Spasi/g, 'Sentuh tombol Tebas').replace(/tekan E di dekat meriam/g, 'sentuh tombol Tembak di dekat meriam')
    .replace(/tekan E\b/g, 'sentuh tombol Tembak').replace(/Tekan Enter/g, 'Ketuk layar');
  const teks = t => (layarSentuh() ? petunjukSentuh(t) : t).replace(/\bJaka\b/g, () => S.nama);
  function namaDiLayar() { $('kalahJudul').textContent = teks('Jaka pingsan'); }

  let pesanT = 0;
  function pesan(isi, lama = 3) { $('pesan').textContent = teks(isi); $('pesan').hidden = false; pesanT = lama; }
  function pop(x, y, teksIsi, warna = '#fffaf0') { pops.push({ x, y, teks: String(teksIsi), warna, t: 0.78, vy: -24 }); }
  function catatPustaka(id, kalah = false) {
    if (!id) return;
    if (!S.pustaka) S.pustaka = {};
    if (!S.pustaka[id]) S.pustaka[id] = { temu: true, kalah: 0 };
    S.pustaka[id].temu = true;
    if (kalah) S.pustaka[id].kalah = (S.pustaka[id].kalah || 0) + 1;
  }

  function action() {
    if (mode === 'judul' || mode === 'jeda' || mode === 'jurnal') return;
    if (videoAktif) { tutupVideo(true); return; }
    if (mode === 'cerita') return adeganLanjut();
    if (mode === 'tamat') { if (fade >= 0.8) { $('tamat').hidden = true; fade = 0; mode = 'main'; kontrol.segarkanTampil(); if (S.quest >= 51 && map === Gerhana) pindah('desa'); } return; }
    if (mode === 'kalah' && fade >= 1) return bangun();
    if (mode === 'dialog') return nextLine();
    if (mode !== 'main') return;
    const t = nearest();
    if (t && !(t.aksi && t.aksi(S, api)) && t.bicara) openDialog(t);
  }

  const tujuanKini = () => (S.quest === 27 && S.bab5) ? 'Naiklah perahu lewat Pak Kusir menuju Danau Toba' : (TUJUAN[S.quest] || TUJUAN[TUJUAN.length - 1]);
  let hudLama = '';
  function refreshHud() {
    const petunjuk = `WASD: jalan · E: bicara${S.golok ? ' · Spasi (tahan): tebas/pamor' : ''} · Shift: guling${S.bekal ? ' · 1-3: bekal' : ''} · I: tas · Q/C: makan · P: peta & jurnal · Esc: menu`;
    const kunci = petunjuk + S.quest + (S.bab5 ? 'B5' : '') + (arena ? 'A' : '');
    if (kunci === hudLama) return;
    hudLama = kunci;
    $('petunjuk').textContent = petunjuk;
    $('tujuan').textContent = tujuanKini();
    $('tujuan').hidden = !!arena;
  }

  // ---------- TABRAKAN ----------
  const HW = 5, HH = 6;
  function blocked(x, y, self) {
    const x0 = x - HW, x1 = x + HW, y0 = y - HH, y1 = y;
    for (let ty = Math.floor(y0 / 16); ty <= Math.floor((y1 - 0.01) / 16); ty++)
      for (let tx = Math.floor(x0 / 16); tx <= Math.floor((x1 - 0.01) / 16); tx++)
        if (!map.solid[ty] || map.solid[ty][tx] !== 0) return true;
    for (const w of map.walls) if (x1 > w.x && x0 < w.x + w.w && y1 > w.y && y0 < w.y + w.h) return true;
    if (self === player) for (const n of map.npcs) if (Math.abs(x - n.x) < 11 && Math.abs(y - n.y) < 8) return true;
    return false;
  }

  function slide(o, dx, dy) {
    let moved = false;
    if (dx && !blocked(o.x + dx, o.y, o)) { o.x += dx; moved = true; }
    if (dy && !blocked(o.x, o.y + dy, o)) { o.y += dy; moved = true; }
    return moved;
  }

  function move(dx, dy) {
    if (slide(player, dx, dy)) return true;
    const n = Math.abs(dx || dy);
    for (const s of [1, -1]) {
      if (dx && !dy && !blocked(player.x + dx, player.y + s * 6, player) && !blocked(player.x, player.y + s * n, player)) { player.y += s * n; return true; }
      if (dy && !dx && !blocked(player.x + s * 6, player.y + dy, player) && !blocked(player.x + s * n, player.y, player)) { player.x += s * n; return true; }
    }
    return false;
  }

  // ---------- DIALOG EKSPRESIF ----------
  const BAB = [
    ['Akhir Bab 1', 'Keesokan paginya, Jaka dan Empu Wira meletakkan batu pamor kembali di altar candi. Hutan Wanagiri menghijau lagi, dan Buto Ijo menjaganya sebagai sahabat desa.', 'Namun di altar itu ada tiga lekuk. Dua di antaranya masih kosong.'],
    ['Akhir Bab 2', 'Malam itu, lentera Mak Rubayah menyala untuk terakhir kalinya. Dari kejauhan, kapal batu perlahan tenggelam dengan tenang.', 'Jaka menggenggam Batu Pamor Samudra. Di ufuk utara, puncak Argasari berpijar merah. Ki Durgasana sudah tiba lebih dulu.'],
    ['Akhir Bab 3', 'Pagi itu matahari terbit tepat di atas perahu batu. Untuk pertama kalinya, Sangkuriang menyambut fajar bersama ibunya.', 'Namun merpati dari Wanagiri membawa kabar buruk. Altar candi dirampok, dan batu pertama kini di tangan Ki Durgasana.', 'Jaka masih membawa dua batu. Di Kotaraja, dukun itu sudah menunggunya.'],
    ['Akhir Bagian Satu', 'Ketiga batu pamor bersinar kembali di altar candi, dijaga manusia dan Buto Ijo bersama-sama.', 'Di pesisir, sebuah lentera menyala. Di puncak gunung, seorang ibu dan anaknya menunggu fajar. Di pelataran, seorang putri belajar tertawa lagi.', 'Dan di bengkel kecil di Wanagiri, suara palu terdengar sampai sore. Namun kabar baru menanti dari Empu Wira.'],
    ['Akhir Bab 5', 'Ombak Danau Toba kembali tenang. Di tepi danau, Pak Toba dan Samosir berdiri bersebelahan sambil menatap air yang jernih.', 'Jaka menggenggam Cahaya Janji — cahaya pertama dari tiga penjuru Nusantara untuk menguatkan segel Batara Kala.', 'Di timur Jawa dan Bali, wabah senja mulai turun atas Desa Girah. Cahaya Welas menunggu di sana.'],
    ['Akhir Bab 6', 'Kabut wabah terangkat dari Desa Girah. Warga datang menyapa Ratna Manggali dengan senyum tulus, dan Barong kembali berjaga dengan tenang.', 'Jaka menggenggam Cahaya Welas. Di cakrawala timur, langit subuh Lombok berpendar merah muda — Cahaya Fajar menanti di Desa Sade.'],
    ['Akhir Bab 7', 'Ombak Pantai Seger mereda, meninggalkan ribuan cahaya nyale keemasan di atas karang. Ketiga pangeran berjabat tangan menjaga perdamaian Lombok.', 'Ketiga cahaya — Janji, Welas, dan Fajar — kini bersatu di tangan Jaka. Namun di langit, cincin gelap mulai menelan matahari. Wanagiri memanggil pulang!'],
    ['Tamat',
      'Matahari terbit hangat di seluruh Nusantara. Bilah keris pusaka telah dilebur, menutup segel Batara Kala untuk selamanya.',
      'Di Danau Toba, Pak Toba dan Samosir menanam jagung di ladang yang kering. Di Girah, Ratna Manggali merangkai bunga bersama para tetangga. Di Lombok, tiga pangeran merayakan musim nyale dalam damai.',
      'Di pesisir Karang Segara, lereng Argasari, dan pelataran Kotaraja, pagi kembali bersinar terang tanpa rasa takut.',
      'Dan di bengkel kecil di Desa Wanagiri, Jaka pulang sebagai pandai besi biasa — tetapi negerinya punya pagi lagi. Terima kasih sudah menemani Jaka sampai akhir!'],
  ];
  function tampilkanLayarTamat(i) {
    document.body.classList.remove('bercerita');
    mode = 'tamat'; fade = 0; $('tempat').classList.remove('tampil'); kontrol.segarkanTampil(); segarkanMinimap();
    $('babJudul').textContent = BAB[i][0]; $('babIsi').replaceChildren(...BAB[i].slice(1).map(t => { const p = document.createElement('p'); p.textContent = teks(t); return p; }));
    if (i === 3 || i === 7) {
      const p = document.createElement('p'), m = Math.round(S.waktu / 60); p.className = 'catatan';
      p.textContent = `Waktu bertualang: ${m >= 60 ? `${Math.floor(m / 60)} jam ` : ''}${m % 60} menit · ${i === 7 ? 'Ujian Delapan Penjaga kini terbuka di menu Peta & Jurnal (P)!' : 'Ujian Empat Penjaga kini terbuka di menu Peta & Jurnal (P)!'}`;
      $('babIsi').append(p);
    }
  }
  const VIDEO_AKHIR_BAB = {
    3: { src: 'assets/video/bab4_akhir.mp4', ariaLabel: 'Video Akhir Bagian Satu Pusaka Wanagiri' },
    6: { src: 'assets/video/bab8_gerhana.mp4', ariaLabel: 'Video Gerhana Bab 8 Pusaka Wanagiri' },
    7: { src: 'assets/video/penutup.mp4', ariaLabel: 'Video Penutup Pusaka Wanagiri' },
  };
  function akhirBab(i) {
    simpan();
    const vid = VIDEO_AKHIR_BAB[i];
    if (vid) {
      mode = 'cerita'; player.moving = false; tahanSerang = false; held.clear();
      document.body.classList.add('bercerita'); $('tempat').classList.remove('tampil');
      kontrol.segarkanTampil(); segarkanMinimap();
      putarVideoCutscene(vid.src, {
        ariaLabel: vid.ariaLabel,
        onSelesai: () => tampilkanLayarTamat(i),
        onGagal: () => tampilkanLayarTamat(i),
      });
      return;
    }
    tampilkanLayarTamat(i);
  }

  let talk = null;
  function nearest() {
    let best = null, bd = 1e9;
    for (const t of [...map.npcs, ...map.spots]) {
      if (t.lewati && t.lewati(S)) continue;
      const d = Math.hypot(t.x - player.x, (t.y - player.y) * 1.1) + (t.id ? 0 : 6);
      if (d < (t.range || 25) + (t.id ? 0 : 6) && d < bd) { best = t; bd = d; }
    }
    return best;
  }

  function idSuaraNpc(t, pemainBicara) {
    if (pemainBicara) return (S.kustom && S.kustom.gender === 'perempuan') ? 'pemain_perempuan' : 'pemain_laki';
    if (t.id) {
      if (t.id === 'kusir' || t.id === 'kusir2' || t.id === 'kusir3' || t.id === 'kusir4') return 'kusir';
      if (map.id === 'kotaraja' && t.id === 'petani') return 'pedagang_ikan';
      if (map.id === 'kotaraja' && t.id === 'prajurit') return 'prajurit_istana';
      if (t.name === 'Roro Jonggrang') return (map.id === 'pelataran' && S.quest < 26) ? 'jonggrang_batu' : 'jonggrang';
      return t.id;
    }
    return {
      'Buto Ijo': 'buto', 'Nakhoda Batu': 'nakhoda', 'Penjaga Kawah': 'penjaga', 'Ki Durgasana': 'durgasana', 'Naga Danau': 'naga',
      'Calon Arang (Rangda)': 'rangda', 'Panglima Ombak': 'ombak', 'Batara Kala': 'kala',
      Nelayan: 'nelayan', Arca: 'warga_arca',
    }[t.name] || null;
  }

  function aturBarisDialog() {
    if (!talk) return;
    if (typeof SuaraNPC !== 'undefined') SuaraNPC.henti();
    const raw = talk.lines[talk.i];
    const rawAsli = talk.rawLines[talk.i] || raw;
    const pref = `${S.nama}: `;
    const pemainBicara = raw.startsWith(pref) || rawAsli.startsWith('Jaka: ');
    talk.teksKini = raw.startsWith(pref) ? raw.slice(pref.length).replace(/^"|"$/g, '') : raw;
    const rawSpoken = rawAsli.startsWith('Jaka: ') ? rawAsli.slice(6).replace(/^"|"$/g, '') : rawAsli;
    talk.pembicara = pemainBicara ? S.nama : talk.t.name;
    $('nama').textContent = talk.pembicara;
    const p = $('potret'), pg = p.getContext('2d'), pHd = $('potretHd');
    pg.clearRect(0, 0, 16, 14);
    const charId = pemainBicara ? 'jaka' : talk.t.id;
    const urlHd = pakai3D() && charId && typeof SpritesHD !== 'undefined' ? SpritesHD.getPortrait(charId) : pakai3D() && !charId && talk.t.potret && typeof BosLukis !== 'undefined' ? BosLukis.potretBos(talk.t.name, talk.t.potret === map.bos?.potretKalah) : null;
    if (urlHd && pHd) {
      p.hidden = true; pHd.hidden = false; pHd.src = urlHd;
    } else {
      if (pHd) pHd.hidden = true;
      if (pemainBicara) {
        p.hidden = false; pg.drawImage(Sprites.chars.jaka.down[0], 0, 0);
      } else {
        p.hidden = !talk.t.id && !talk.t.potret;
        if (talk.t.potret) pg.drawImage(talk.t.potret, 15, 2, 38, 33, 0, 0, 16, 14);
        if (talk.t.id) pg.drawImage(Sprites.chars[talk.t.id].down[0], 0, 0);
      }
    }
    talk.shown = setelan.dialogCepat === 'instan' ? talk.teksKini.length : 0;
    talk.ketikSuara = 0;
    talk.adaSuara = false;
    if (!bisu && setelan.suaraDialog !== false && typeof SuaraNPC !== 'undefined') {
      const vid = idSuaraNpc(talk.t, pemainBicara);
      const vol = setelan.volSuara ?? 0.9;
      if (vid && vol > 0.001) talk.adaSuara = SuaraNPC.putar(vid, rawSpoken, vol, null, S.nama, layarSentuh());
    }
    $('teks').textContent = talk.teksKini.slice(0, talk.shown);
  }

  function openDialog(t) {
    $('pesan').hidden = true;
    mode = 'dialog'; player.moving = false; player.tebas = 0; tahanSerang = false; player.tahan = 0; kontrol.segarkanTampil();
    const dx = t.x - player.x, dy = t.y - player.y;
    player.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
    if (t.id) {
      t.dir = { up: 'down', down: 'up', left: 'right', right: 'left' }[player.dir];
      if (t.id === 'jonggrang' || t.id === 'jonggrangBatu') catatPustaka('jonggrang');
    }
    const isi = t.bicara(S);
    talk = { t, rawLines: isi.lines.slice(), lines: isi.lines.map(teks), after: isi.after, senyap: isi.senyap, i: 0, shown: 0, teksKini: '', pembicara: t.name, ketikSuara: 0, adaSuara: false };
    $('dialog').hidden = false;
    aturBarisDialog();
  }

  function nextLine() {
    if (talk.shown < talk.teksKini.length) { talk.shown = talk.teksKini.length; return; }
    if (typeof SuaraNPC !== 'undefined') SuaraNPC.henti();
    talk.i++;
    if (talk.i < talk.lines.length) { aturBarisDialog(); return; }
    const { t, after, senyap } = talk;
    if (t.id) t.dir = t.home;
    talk = null; mode = 'main'; $('dialog').hidden = true; $('potret').classList.remove('bicara'); if ($('potretHd')) $('potretHd').classList.remove('bicara');
    kontrol.segarkanTampil();
    if (after) { after(api); segarkanWarga(); if (!senyap) BUNYI[/Sumur|Pancuran|Gentong/.test(t.name) ? 'sehat' : 'penting'](); refreshHud(); simpan(); }
    if (!arena) {
      if (S.quest === 8 && !S.tamat) { S.tamat = true; akhirBab(0); }
      if (S.quest === 14 && !S.tamat2) { S.tamat2 = true; akhirBab(1); }
      if (S.quest === 21 && !S.tamat3) { S.tamat3 = true; akhirBab(2); }
      if (S.quest === 27 && !S.tamat4) { S.tamat4 = true; akhirBab(3); }
      if (S.quest === 33 && !S.tamat5) { S.tamat5 = true; akhirBab(4); }
      if (S.quest === 39 && !S.tamat6) { S.tamat6 = true; akhirBab(5); }
      if (S.quest === 45 && !S.tamat7) { S.tamat7 = true; akhirBab(6); }
      if (S.quest === 51 && !S.tamat8) { S.tamat8 = true; akhirBab(7); }
    }
  }

  // ---------- PINDAH PETA & ARENA BOS ----------
  function pindah(id) { mode = 'pindah'; tujuanPindah = id; fade = 0; player.moving = false; player.tebas = 0; tahanSerang = false; }

  const buatMusuh = d => ({
    def: d, type: d.type, x: d.x, y: d.y, hp: d.hp || MUSUH[d.type].hp, maxHp: d.hp || MUSUH[d.type].hp,
    state: d.type === 'awak' && !d.bangun ? 'patung' : 'santai', t: Math.random() * 2,
    a: Math.random() * 6.28, kx: 0, ky: 0, kedip: 0, bawa: 0, left: false, dir: 'down', langkah: 0,
  });

  // Warga yang baru muncul atau pergi sesudah percakapan. Yang tepat di tempat pemain menunggu dulu.
  function segarkanWarga() {
    const ada = new Set(map.npcs);
    map.npcs.splice(0, Infinity, ...map.semua.filter(n => (!n.muncul || n.muncul(S)) && (ada.has(n) || Math.abs(player.x - n.x) >= 12 || Math.abs(player.y - n.y) >= 9)));
    for (const n of new Set([...ada, ...map.npcs])) if (ada.has(n) !== map.npcs.includes(n)) puff(n.x, n.y - 10, '#ffe08a', 12);
  }

  function masuk(id, pos) {
    map = MAPS[id];
    Object.assign(player, { x: pos.x, y: pos.y, dir: pos.dir, kx: 0, ky: 0, tebas: 0, putar: 0, guling: 0, moving: false });
    fires = []; items = []; puffs = []; pops = []; hamparan = []; jejakKaki = []; bayangGuling = [];
    $('pesan').hidden = true;
    if (map.saatMasuk) map.saatMasuk(S);
    map.npcs.splice(0, Infinity, ...map.semua.filter(n => !n.muncul || n.muncul(S)));
    bos = map.bos && !(map.bos.pergi && map.bos.pergi(S)) ? map.bos.modul.baru() : null;
    if (bos && !arena && map.bos.selesai(S)) { bos.state = 'kalah'; bos.babak = 3; bos.hp = 0; }
    if (!arena) S.kunjung[id] = true;
    enemies = arena ? [] : (map.tenang && map.tenang(S) ? [] : map.enemies.filter(d => !sudahKalah.has(d)).map(buatMusuh));
    for (const e of enemies) catatPustaka(e.type);
    if (!arena && map.kantong && S.kantong === 0) items.push({ type: 'kantong', x: map.kantong.x, y: map.kantong.y, z: 0, vz: 0, t: Infinity });
    snap = true; refreshHud(); segarkanMinimap();
    const n = $('tempat');
    n.textContent = arena ? `Tantangan: ${map.bos.nama}` : map.nama;
    n.classList.remove('tampil'); void n.offsetWidth; n.classList.add('tampil');
  }

  function cekDongengBab(mapId) {
    if (arena || mode !== 'main' || typeof Dongeng === 'undefined') return;
    if (!S.dongengLihat) S.dongengLihat = {};
    const k = Dongeng.KISAH.find(x => x.peta === mapId);
    if (!k || S.dongengLihat[k.bab]) return;
    S.dongengLihat[k.bab] = true;
    simpan();
    Dongeng.putar(k.bab, api);
  }

  function mulaiArena(bosId, rush) {
    const jumlahRush = rush === 8 ? 8 : 4;
    const urut = rush ? Jurnal.BOS_ARENA.slice(0, jumlahRush).map(b => b.id) : [bosId];
    arena = {
      rush: rush ? jumlahRush : 0, urut, idx: 0, waktu: 0, luka: false,
      asal: { mapId: map.id, x: player.x, y: player.y, dir: player.dir, nyawa: S.nyawa, bonus: S.bonus },
    };
    S.nyawa = S.maks;
    masukBosArena(0);
  }
  function masukBosArena(idx) {
    arena.idx = idx;
    const info = Jurnal.BOS_ARENA.find(b => b.id === arena.urut[idx]);
    masuk(info.peta, { x: info.x, y: info.y, dir: 'up' });
    bos = map.bos.modul.baru();
    map.bos.pintu.atur(true);
    bos.state = 'diam';
    map.bos.modul.mulai(bos, api);
    catatPustaka(info.id);
    $('arenaHud').hidden = false;
    refreshHud();
  }
  function keluarArena(menangDialog) {
    const asal = arena.asal;
    arena = null; fade = 0; // sesudah pingsan layar masih gelap
    $('arenaHud').hidden = true;
    S.nyawa = S.maks; S.bonus = asal.bonus;
    masuk(asal.mapId, { x: asal.x, y: asal.y, dir: asal.dir });
    simpan();
    if (menangDialog) openDialog({ name: 'Tantangan Selesai', x: player.x, y: player.y, bicara: () => ({ lines: menangDialog, after() {} }) });
  }

  function bangun() {
    S.nyawa = S.maks; player.kebal = 1;
    if (arena) {
      $('kalah').hidden = true; mode = 'main';
      keluarArena(['Jaka mundur dari arena tantangan. Tenagamu sudah pulih — coba lagi kapan saja!']);
      return;
    }
    const asal = map.desaAsal;
    if (map.dungeon) masuk(map.id, map.start);
    else masuk(asal, S.inap === asal ? MAPS[asal].inap : MAPS[asal].start);
    $('kalah').hidden = true; mode = 'pindah'; tujuanPindah = null;
  }

  // ---------- API MESIN GAME ----------
  const api = {
    teks, S, player, pesan, pop, simpan, pindah, puff,
    bunyi: n => BUNYI[n](), guncang: t => { shake = Math.max(shake, t); }, lukai: (x, y) => lukaiJaka(x, y),
    hamparan: () => hamparan, kosongkan() { hamparan = []; fires = []; },
    tembak(x, y, a, v, jenis) { fires.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 3, air: jenis === 'air', batu: jenis === 'batu' }); BUNYI[jenis === 'air' ? 'lempar' : 'api'](); },
    shadow: (x, y, w) => shadow(x, y, w), flame: (x, y, i) => flame(x, y, i),
    menang() { menangT = 1.4; enemies = []; fires = []; player.kebal = 3; },
    nada, bos: () => bos, main: () => mode === 'main', map: () => map, enemies: () => enemies, tujuan: tujuanKini,
    geser: (dx, dy) => slide(player, dx, dy), geserBenda: (o, dx, dy) => slide(o, dx, dy),
    panggil(d) { enemies.push(buatMusuh(d)); catatPustaka(d.type); puff(d.x, d.y - 8, '#a9b3bb', 12); },
    aturMode(m) { mode = m; player.moving = false; tahanSerang = false; held.clear(); kontrol.segarkanTampil(); },
    setelan: () => setelan, bisu: () => bisu,
    putarDongeng(bab, cb) { if (typeof Dongeng !== 'undefined') Dongeng.putar(bab, api, cb); },
    tidur: () => pindah('#tidur'), mulaiArena,
    bukaDialogKhusus({ id, name, x, y, lines, after }) {
      openDialog({ id, name, x: x || player.x, y: y || player.y, home: 'down', bicara: () => ({ lines, after }) });
    },
    ambil(h) {
      if (h.jenis === 'mutiara') { S.mutiara++; pesan(`Jaka menemukan mutiara! (${S.mutiara} dari 3)`); pop(h.x, h.y - 16, 'MUTIARA!', '#a8f4ff'); }
      else if (h.jenis === 'wayang') { S.wayang++; pesan(`Jaka menemukan wayang kulit! (${S.wayang} dari 3)`); pop(h.x, h.y - 16, 'WAYANG!', '#ffd766'); }
      else if (h.jenis === 'edelweis') { S.edelweis++; pesan(`Jaka memetik edelweis! (${S.edelweis} dari 3)`); pop(h.x, h.y - 16, 'EDELWEIS!', '#fffaf0'); }
      else if (h.jenis === 'sisik') {
        S.sisik++;
        if (S.sisik >= 3 && S.quest === 29) S.quest = 30;
        pesan(S.sisik >= 3 ? 'Ketiga Sisik Emas terkumpul! Tunjukkan kepada Samosir!' : `Jaka menemukan Sisik Emas! (${S.sisik} dari 3)`);
        pop(h.x, h.y - 16, 'SISIK EMAS!', '#ffd766');
        refreshHud();
      }
      else if (h.jenis === 'benang') { S.benang++; pesan(`Jaka menemukan Benang Ulos! (${S.benang} dari 3)`); pop(h.x, h.y - 16, 'BENANG ULOS!', '#ff8a8a'); }
      else if (h.jenis === 'penawar') { S.penawar++; pesan(S.penawar >= 3 ? 'Ketiga Bahan Penawar terkumpul! Nyalakan 3 lentera desa lalu temui Ratna!' : `Jaka menemukan Bahan Penawar! (${S.penawar} dari 3)`); pop(h.x, h.y - 16, 'PENAWAR!', '#8ff29b'); }
      else if (h.jenis === 'kamboja') { S.kamboja++; pesan(`Jaka memetik Bunga Kamboja Suci! (${S.kamboja} dari 3)`); pop(h.x, h.y - 16, 'KAMBOJA!', '#fffaf0'); }
      else if (h.jenis === 'tandaDamai') {
        S.tandaDamai++;
        if (S.tandaDamai >= 3 && S.quest === 41) S.quest = 42;
        pesan(S.tandaDamai >= 3 ? 'Ketiga Tanda Damai terkumpul! Bawa kepada Putri Mandalika!' : `Jaka menemukan Tanda Damai! (${S.tandaDamai} dari 3)`);
        pop(h.x, h.y - 16, 'TANDA DAMAI!', '#8ff7d4');
        refreshHud();
      }
      else if (h.jenis === 'songket') { S.songket++; pesan(`Jaka menemukan Kain Songket! (${S.songket} dari 3)`); pop(h.x, h.y - 16, 'SONGKET!', '#ffd766'); }
      else if (h.jenis === 'peti' && h.koin) { S.koin += h.koin; pesan(`Peti berisi ${h.koin} koin!`); pop(h.x, h.y - 16, `+${h.koin} koin`, '#ffd766'); }
      else {
        const id = h.barang || 'pisang', n = h.n || 1, sisa = tas.tambah(id, n);
        if (sisa === n) { pesan('Tas Jaka sudah penuh.'); return; }
        pesan(`Jaka mendapat ${n - sisa} ${BARANG[id].nama.toLowerCase()}.`);
        pop(h.x, h.y - 16, `+${n - sisa} ${BARANG[id].nama}`, '#a9cf7a');
      }
      if (h.jenis !== 'pisang') S.peti[h.id] = true; else S.petik[h.id] = S.waktu;
      BUNYI[h.jenis !== 'pisang' ? 'penting' : 'koin'](); simpan();
    },
  };
  const tas = api.tas = buatTas(api);
  const jurnal = Jurnal.buatJurnal(api);
  const kontrol = Kontrol.buat({
    S, setelan: () => setelan, mode: () => mode, siapkanSuara, action, guling, lempar,
    mulaiTahanSerang, lepasTahanSerang, pakaiCepat: () => tas.pakaiCepat(), gantiCepat: () => tas.gantiCepat(),
    bukaTas: () => tas.bukaTas(), bukaJurnal: () => jurnal.buka(), tutupJurnal: () => jurnal.tutup(),
    tombolJurnal: c => jurnal.tombol(c), bukaJeda, nearest, jedaBekal: () => jedaBekal,
    makanan: () => S.cepat && tas.jumlah(S.cepat) ? { id: S.cepat, n: tas.jumlah(S.cepat), ikon: ikonHud(S.cepat) } : null,
  });
  let menangT = 0;

  function lempar(i) {
    if (mode !== 'main' || !S.bekal || jedaBekal > 0) return;
    const [ax, ay] = ARAH[player.dir];
    hamparan.push({ jenis: Bos.BEKAL[i], x: player.x + ax * 40, y: player.y - 2 + ay * 34, r: 20, t: 6, umur: 0, kena: new Set() });
    jedaBekal = 2; BUNYI.lempar();
  }

  const bosAktif = () => !!bos && map.bos.modul.aktif(bos);
  const bosIdPeta = { candi: 'buto', kapal: 'nakhoda', kawah: 'penjaga', istana: 'durgasana', dasar: 'naga', pura: 'rangda', seger: 'ombak', mulutkala: 'kala' };
  function updateBos(dt) {
    const B = map.bos;
    if (bos.state === 'diam' && player.y < 292) {
      B.pintu.atur(true); BUNYI.hentak(); shake = 0.3;
      catatPustaka(bosIdPeta[map.id]);
      openDialog({ name: B.nama, x: bos.x, y: bos.y, potret: B.potret, bicara: () => ({ lines: B.intro, after() { B.modul.mulai(bos, api); } }) });
      return;
    }
    B.modul.update(bos, dt, api);
    if (menangT > 0 && (menangT -= dt) <= 0) {
      const bId = bosIdPeta[map.id];
      catatPustaka(bId, true);
      if (arena) {
        if (!arena.rush) {
          const prev = S.rekorBos[bId], baru = { waktu: arena.waktu, tanpaLuka: !arena.luka };
          if (!prev || baru.waktu < prev.waktu || (baru.tanpaLuka && !prev.tanpaLuka)) {
            S.rekorBos[bId] = { waktu: prev ? Math.min(prev.waktu, baru.waktu) : baru.waktu, tanpaLuka: (prev && prev.tanpaLuka) || baru.tanpaLuka };
          }
          keluarArena([`${B.nama} berhasil ditaklukkan dalam ${Jurnal.fmtWaktu(arena.waktu)}!${!arena.luka ? ' Luar biasa — tanpa terluka sedikit pun!' : ''}`]);
        } else if (arena.idx + 1 < arena.urut.length) {
          S.nyawa = Math.min(S.maks, S.nyawa + 2);
          BUNYI.sehat();
          masukBosArena(arena.idx + 1);
          pesan(`Lanjut ke Penjaga ${arena.idx + 1}/${arena.urut.length}: ${map.bos.nama}!`, 3);
        } else {
          const kunciRekor = arena.rush === 8 ? 'rekorRush8' : 'rekorRush';
          const prev = S[kunciRekor], baru = { waktu: arena.waktu, tanpaLuka: !arena.luka };
          if (!prev || baru.waktu < prev.waktu || (baru.tanpaLuka && !prev.tanpaLuka)) {
            S[kunciRekor] = { waktu: prev ? Math.min(prev.waktu, baru.waktu) : baru.waktu, tanpaLuka: (prev && prev.tanpaLuka) || baru.tanpaLuka };
          }
          BUNYI.penting();
          keluarArena([
            `Selamat! ${arena.rush === 8 ? 'Kedelapan' : 'Keempat'} Penjaga Nusantara takluk dalam ${Jurnal.fmtWaktu(arena.waktu)}!`,
            !arena.luka ? 'Gelar "Pendekar Tanpa Cacat" diraih! Tidak satu pun serangan menyentuhmu.' : 'Catatan waktumu telah tersimpan di Peta & Pustaka Nusantara.',
          ]);
        }
        return;
      }
      openDialog({ name: B.nama, x: bos.x, y: bos.y, potret: B.potretKalah, bicara: () => ({
        lines: B.menang, after() { B.saatMenang(S); S.nyawa = S.maks; B.pintu.atur(false); enemies = []; },
      }) });
    }
  }

  // ---------- PERTARUNGAN ----------
  const ARAH = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  const LAMA_TEBAS = 0.24;
  const kuat = () => S.golok + (S.asah ? 1 : 0) + (S.gunungan ? 1 : 0) + (S.songketBerkah ? 1 : 0);
  const warnaGolok = () => S.gunungan ? '#ffd766' : S.asah ? '#a8f4ff' : S.golok > 1 ? '#ffe08a' : '#dfe6ea';

  function serang() {
    if (!S.golok || player.tebas > 0 || player.putar > 0 || player.jeda > 0 || player.guling > 0) return;
    player.tebas = LAMA_TEBAS; player.jeda = 0.32; player.kena = new Set();
    BUNYI.tebas();
  }
  function serangPamor() {
    player.putar = 0.28; player.tebas = 0.28; player.jeda = 0.42; player.kena = new Set();
    shake = Math.max(shake, 0.16);
    BUNYI.pamor();
    puff(player.x, player.y - 8, warnaGolok(), 12);
    pop(player.x, player.y - 26, 'PAMOR!', '#ffd766');
  }
  function guling() {
    if (mode !== 'main' || player.guling > 0 || player.jedaGuling > 0) return;
    let dx = 0, dy = 0;
    for (const k of held) { const d = DIRS[k]; if (d === 'left') dx = -1; if (d === 'right') dx = 1; if (d === 'up') dy = -1; if (d === 'down') dy = 1; }
    for (const d of kontrol.arah()) { if (d === 'left') dx = -1; if (d === 'right') dx = 1; if (d === 'up') dy = -1; if (d === 'down') dy = 1; }
    if (!dx && !dy) [dx, dy] = ARAH[player.dir];
    const m = Math.hypot(dx, dy) || 1;
    player.gx = dx / m; player.gy = dy / m;
    player.guling = 0.22; player.jedaGuling = 0.65;
    player.kebal = Math.max(player.kebal, 0.26);
    player.tebas = 0; player.putar = 0; tahanSerang = false; player.tahan = 0;
    BUNYI.guling();
    puff(player.x, player.y - 2, '#e9dfc6', 6);
  }

  function puff(x, y, warna, n = 8) {
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 20 + Math.random() * 50; puffs.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0.35 + Math.random() * 0.25, warna }); }
  }

  function jatuhkan(type, x, y) {
    const a = Math.random() * 6.28;
    items.push({ type, x, y, vx: Math.cos(a) * 28, vy: Math.sin(a) * 28, z: 4, vz: 70, t: 14 });
  }

  function lukaiJaka(x, y) {
    if (player.kebal > 0 || mode !== 'main') return;
    if (arena) arena.luka = true;
    if (S.bonus > 0) S.bonus--; else S.nyawa--;
    player.kebal = S.rompi ? 1.9 : 1.3; shake = 0.22; BUNYI.luka();
    const a = Math.atan2(player.y - y, player.x - x);
    player.kx = Math.cos(a) * 170; player.ky = Math.sin(a) * 170;
    puff(player.x, player.y - 8, '#fffaf0', 6);
    pop(player.x, player.y - 22, '-1', '#ff6b5a');
    if (S.nyawa <= 0) { mode = 'kalah'; fade = 0; player.moving = false; player.tebas = 0; tahanSerang = false; kontrol.segarkanTampil(); }
  }

  function kenaTebas(x, y, r) {
    if (player.putar > 0) return Math.hypot(x - player.x, y - (player.y - 7)) < 28 + r;
    const [ax, ay] = ARAH[player.dir], cx = player.x + ax * 14, cy = player.y - 7 + ay * 14;
    const w = ax ? 13 : 16, h = ay ? 13 : 16;
    return Math.abs(x - cx) < w + r && Math.abs(y - cy) < h + r;
  }

  function kalahkanMusuh(e) {
    const M = MUSUH[e.type];
    catatPustaka(e.type, true);
    BUNYI.mati(); puff(e.x, e.y - 8, { leak: '#ff9a3c', tuyul: '#cdd9bd', kepiting: '#ef7f4f', awak: '#a9b3bb', lutung: '#6d6675', banaspati: '#ff9a3c', arca: '#a59c8c', silumanIkan: '#7fd8e8', celuluk: '#d49eff', bajangLaut: '#7fe8f2', bayangKala: '#ffd766' }[e.type], 14);
    for (let i = 0; i < e.bawa; i++) jatuhkan('koin', e.x, e.y);
    for (let i = 0; i < M.koin + (Math.random() < 0.5); i++) jatuhkan('koin', e.x, e.y);
    if (Math.random() < (e.type === 'leak' ? 0.8 : 0.35)) jatuhkan('melati', e.x, e.y);
    if (e.type === 'tuyul' && Math.random() < 0.15) jatuhkan('pisang', e.x, e.y);
    if (e.def.sekali) sudahKalah.add(e.def);
  }

  function updateTebas() {
    const dmg = player.putar > 0 ? Math.ceil(kuat() * 1.8) : kuat();
    for (const e of enemies) {
      const M = MUSUH[e.type];
      if (player.kena.has(e) || !kenaTebas(e.x, e.y - (e.type === 'leak' ? 14 : 7), M.r - 2)) continue;
      player.kena.add(e);
      if (player.putar <= 0 && e.type === 'arca' && !['ayun', 'lelah'].includes(e.state) && e.dir === { up: 'down', down: 'up', left: 'right', right: 'left' }[player.dir]) {
        BUNYI.tang(); puff(e.x, e.y - 10, '#ffe9a8', 5); pop(e.x, e.y - 22, 'TANG!', '#ffe9a8'); continue;
      }
      e.hp -= dmg; e.kedip = 0.18; freeze = player.putar > 0 ? 0.06 : 0.045;
      const a = Math.atan2(e.y - player.y, e.x - player.x);
      e.kx = Math.cos(a) * (player.putar > 0 ? 230 : 190); e.ky = Math.sin(a) * (player.putar > 0 ? 230 : 190);
      pop(e.x, e.y - 20, `-${dmg}`, player.putar > 0 ? '#ffd766' : '#fffaf0');
      if (e.type === 'tuyul' && e.state === 'santai') e.state = 'kejar';
      if (e.type === 'awak' && e.state === 'patung') { e.state = 'santai'; e.t = 0.3; }
      if (e.hp > 0) { BUNYI.kena(); continue; }
      kalahkanMusuh(e);
    }
    enemies = enemies.filter(e => e.hp > 0);
    if (!enemies.length && map.saatBersih) map.saatBersih(api);
    if (bosAktif() && bos.z < 14 && !player.kena.has(bos) && kenaTebas(bos.x, bos.y - 16, 15)) { player.kena.add(bos); map.bos.modul.tebas(bos, dmg, api); }
    if (map === Hutan && !S.candiAman && Hutan.enemies.every(d => !d.sekali || sudahKalah.has(d))) { S.candiAman = true; BUNYI.penting(); }
    fires = fires.filter(f => { if (!kenaTebas(f.x, f.y, 4)) return true; puff(f.x, f.y, f.air ? '#8fe3e8' : f.batu ? '#a3a8aa' : '#ffb03b', 6); BUNYI.tang(); return false; });
  }

  function updatePesisir(e, dt, dx, dy, d) {
    let vx = 0, vy = 0;
    if (e.type === 'kepiting') {
      if (e.state === 'santai') {
        if (e.t <= 0) { e.t = 0.8 + Math.random(); e.a = Math.abs(e.x - e.def.x) > 34 ? Math.sign(e.def.x - e.x) : Math.random() < 0.5 ? -1 : 1; }
        vx = e.a * 24;
        if (d < 100) vy = Math.sign(dy) * Math.min(26, Math.abs(dy) * 4);
        if (d < 110 && Math.abs(dy) < 12) { e.state = 'siap'; e.t = 0.4; }
      } else if (e.state === 'siap') { if (e.t <= 0) { e.state = 'terjang'; e.t = 0.65; e.a = Math.sign(dx) || 1; } }
      else if (e.state === 'terjang') { vx = e.a * 150; if (e.t <= 0) { e.state = 'lelah'; e.t = 0.9; } }
      else if (e.t <= 0) { e.state = 'santai'; e.t = 0; }
      if (d < 13) lukaiJaka(e.x, e.y);
    } else {
      if (e.state === 'patung') { if (d < 58) { e.state = 'bangkit'; e.t = 0.55; BUNYI.geser(); } }
      else if (e.state === 'bangkit') { if (e.t <= 0) e.state = 'santai'; }
      else if (e.state === 'santai') {
        if (d < 170) { vx = dx / d * 42; vy = dy / d * 42; }
        if (d < 24 && e.t <= 0) { e.state = 'siap'; e.t = 0.42; vx = vy = 0; }
      } else if (e.state === 'siap') { if (e.t <= 0) { e.state = 'ayun'; e.t = 0.25; BUNYI.tebas(); if (d < 30) lukaiJaka(e.x, e.y); } }
      else if (e.t <= 0) { e.state = 'santai'; e.t = 0.7; }
      if (e.state !== 'patung' && e.state !== 'bangkit') e.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
    }
    e.gerak = vx || vy;
    if (e.gerak) { slide(e, vx * dt, vy * dt); e.langkah += dt * 7; }
  }

  function updateArca(e, dt, dx, dy, d) {
    let vx = 0, vy = 0;
    const hadap = () => { e.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); };
    if (e.state === 'santai') {
      if (d < 135) { hadap(); vx = dx / d * 38; vy = dy / d * 38; if (d < 27 && e.t <= 0) { e.state = 'siap'; e.t = 0.45; vx = vy = 0; } }
    } else if (e.state === 'siap') { if (e.t <= 0) { e.state = 'ayun'; e.t = 0.25; BUNYI.tebas(); if (d < 32) lukaiJaka(e.x, e.y); } }
    else if (e.state === 'ayun') { const [ax, ay] = ARAH[e.dir]; vx = ax * 70; vy = ay * 70; if (e.t <= 0) { e.state = 'lelah'; e.t = 1.2; } }
    else if (e.t <= 0) { e.state = 'santai'; e.t = 0.4; }
    e.gerak = vx || vy;
    if (e.gerak) { slide(e, vx * dt, vy * dt); e.langkah += dt * 7; }
  }

  function updateGunung(e, dt, dx, dy, d) {
    let vx = 0, vy = 0;
    if (e.type === 'lutung') {
      if (e.state === 'siap') {
        if (e.t <= 0) {
          const a = Math.atan2(dy, dx);
          fires.push({ x: e.x, y: e.y - 12, vx: Math.cos(a) * 115, vy: Math.sin(a) * 115, t: 1.7, batu: true });
          BUNYI.lempar(); e.state = 'santai'; e.t = 1.5 + Math.random();
        }
      } else if (d < 130) {
        if (d < 62) { vx = -dx / d * 56; vy = -dy / d * 56; }
        else if (d > 100) { vx = dx / d * 36; vy = dy / d * 36; }
        if (e.t <= 0) { e.state = 'siap'; e.t = 0.5; vx = vy = 0; }
      } else {
        if (e.t <= 0) { e.t = 0.8 + Math.random() * 1.4; e.a = Math.hypot(e.x - e.def.x, e.y - e.def.y) > 36 ? Math.atan2(e.def.y - e.y, e.def.x - e.x) : Math.random() * 6.28; e.jalan = Math.random() < 0.5; }
        if (e.jalan) { vx = Math.cos(e.a) * 24; vy = Math.sin(e.a) * 24; }
      }
    } else {
      if (e.state === 'santai') {
        if (d < 125) { const a = Math.atan2(dy, dx) + Math.sin(time * 3 + e.a) * 0.9; vx = Math.cos(a) * 34; vy = Math.sin(a) * 34; if (e.t <= 0 && d < 95) { e.state = 'siap'; e.t = 0.55; } }
        else { vx = Math.cos(time * 0.9 + e.a) * 16; vy = Math.sin(time * 1.3 + e.a) * 12; }
      } else if (e.state === 'siap') { if (e.t <= 0) { e.state = 'terjang'; e.t = 0.6; e.arah = Math.atan2(dy, dx); e.jejak = 0; BUNYI.api(); } }
      else if (e.state === 'terjang') {
        vx = Math.cos(e.arah) * 165; vy = Math.sin(e.arah) * 165;
        if ((e.jejak -= dt) <= 0) { e.jejak = 0.15; fires.push({ x: e.x, y: e.y - 3, vx: 0, vy: 0, t: 1.5 }); }
        if (e.t <= 0) { e.state = 'santai'; e.t = 1.6 + Math.random(); }
      }
      if (d < 13) lukaiJaka(e.x, e.y);
    }
    e.gerak = vx || vy;
    if (dx) e.left = dx < 0;
    if (e.gerak) { slide(e, vx * dt, vy * dt); e.langkah += dt * 8; }
  }

  function updateMusuh(e, dt) {
    const M = MUSUH[e.type], dx = player.x - e.x, dy = player.y - e.y, d = Math.hypot(dx, dy) || 1;
    e.t -= dt; e.kedip -= dt;
    if (Math.abs(e.kx) + Math.abs(e.ky) > 8) {
      if (e.type === 'leak') { e.x += e.kx * dt; e.y += e.ky * dt; } else slide(e, e.kx * dt, e.ky * dt);
      const k = Math.exp(-dt * 9); e.kx *= k; e.ky *= k;
    }

    // Efek khusus tiga bekal Timun Mas pada musuh biasa
    for (const h of hamparan) {
      if (Math.hypot(h.x - e.x, h.y - e.y) >= h.r + 3) continue;
      if (h.jenis === 'garam' && (e.type === 'banaspati' || e.type === 'leak') && !h.kena.has(e)) {
        h.kena.add(e); e.hp -= 2; e.kedip = 0.25;
        puff(e.x, e.y - 10, '#d9f1f3', 10); pop(e.x, e.y - 22, 'PADAM -2', '#a8f4ff'); BUNYI.kena();
        if (e.hp <= 0) { kalahkanMusuh(e); return; }
      }
      if (h.jenis === 'terasi' && e.type === 'arca' && e.state !== 'lelah' && !h.kena.has(e)) {
        h.kena.add(e); e.state = 'lelah'; e.t = 1.7;
        puff(e.x, e.y - 10, '#a8765c', 8); pop(e.x, e.y - 24, 'LENGAH!', '#ffe08a'); BUNYI.geser();
      }
      if (e.type !== 'leak' && h.jenis !== 'garam') { e.gerak = 0; return; }
    }

    let vx = 0, vy = 0;
    if (e.type === 'kepiting' || e.type === 'awak') { updatePesisir(e, dt, dx, dy, d); return; }
    if (e.type === 'arca') { updateArca(e, dt, dx, dy, d); return; }
    if (e.type === 'lutung' || e.type === 'banaspati') { updateGunung(e, dt, dx, dy, d); return; }
    if (e.type === 'silumanIkan' || e.type === 'celuluk' || e.type === 'bajangLaut' || e.type === 'bayangKala') {
      if (e.state === 'santai') {
        if (e.t <= 0) { e.t = 0.8 + Math.random() * 1.1; e.a = Math.hypot(e.x - e.def.x, e.y - e.def.y) > 42 ? Math.atan2(e.def.y - e.y, e.def.x - e.x) : Math.random() * 6.28; e.jalan = Math.random() < 0.65; }
        if (d < 130) { vx = dx / d * (e.type === 'bayangKala' ? 42 : 34); vy = dy / d * (e.type === 'bayangKala' ? 42 : 34); if (d < 92 && e.t <= 0) { e.state = 'siap'; e.t = 0.45; vx = vy = 0; } }
        else if (e.jalan) { vx = Math.cos(e.a) * 24; vy = Math.sin(e.a) * 24; }
      } else if (e.state === 'siap') {
        if (e.t <= 0) {
          e.arah = Math.atan2(dy, dx);
          if (e.type === 'bajangLaut' && d > 52) {
            fires.push({ x: e.x, y: e.y - 8, vx: Math.cos(e.arah) * 112, vy: Math.sin(e.arah) * 112, t: 2, air: true });
            BUNYI.lempar(); puff(e.x, e.y - 6, '#7fe8f2', 6);
            e.state = 'lelah'; e.t = 0.9;
          } else {
            e.state = 'terjang'; e.t = 0.5;
            BUNYI.lempar(); puff(e.x, e.y - 6, e.type === 'celuluk' ? '#d49eff' : e.type === 'bayangKala' ? '#ffd766' : '#7fd8e8', 5);
          }
        }
      } else if (e.state === 'terjang') {
        const spd = e.type === 'bayangKala' ? 172 : 155;
        vx = Math.cos(e.arah) * spd; vy = Math.sin(e.arah) * spd;
        if (e.t <= 0) { e.state = 'lelah'; e.t = 0.78; }
      } else if (e.t <= 0) { e.state = 'santai'; e.t = 0.4; }
      if (d < 13) lukaiJaka(e.x, e.y);
      e.gerak = vx || vy;
      if (dx) e.left = dx < 0;
      if (e.gerak) { slide(e, vx * dt, vy * dt); e.langkah += dt * 9; }
      return;
    }

    if (e.type === 'tuyul') {
      if (e.state === 'santai') {
        if (e.t <= 0) { e.t = 0.7 + Math.random() * 1.5; e.a = Math.hypot(e.x - e.def.x, e.y - e.def.y) > 40 ? Math.atan2(e.def.y - e.y, e.def.x - e.x) : Math.random() * 6.28; e.jalan = Math.random() < 0.6; }
        if (e.jalan) { vx = Math.cos(e.a) * 22; vy = Math.sin(e.a) * 22; }
        if (d < M.lihat) e.state = 'kejar';
      } else if (e.state === 'kejar') {
        vx = dx / d * M.speed; vy = dy / d * M.speed;
        if (d > M.lihat * 1.9) { e.state = 'santai'; e.t = 0; }
        if (d < 11 && player.kebal <= 0) {
          if (S.koin > 0) {
            const n = Math.min(3, S.koin);
            S.koin -= n; e.bawa += n; e.state = 'kabur'; e.t = 3.2; e.a = Math.atan2(-dy, -dx);
            player.kebal = 0.8; BUNYI.curi(); puff(player.x, player.y - 8, '#e3a93a', 6);
            pop(player.x, player.y - 22, `-${n} koin`, '#e3a93a');
          } else { lukaiJaka(e.x, e.y); e.state = 'kabur'; e.t = 1; e.a = Math.atan2(-dy, -dx); }
        }
      } else {
        vx = Math.cos(e.a) * M.lari; vy = Math.sin(e.a) * M.lari;
        if (e.t <= 0) e.state = 'kejar';
      }
      if (vx || vy) {
        const ox = e.x, oy = e.y;
        slide(e, vx * dt, vy * dt);
        if (Math.hypot(e.x - ox, e.y - oy) < Math.hypot(vx, vy) * dt * 0.5 && e.state !== 'kejar') e.a += 1.2 + Math.random() * 2;
      }
      e.gerak = vx || vy;
    } else {
      const jauh = Math.hypot(player.x - e.def.x, player.y - e.def.y) > M.wilayah + 40;
      let tx = e.def.x + Math.cos(time * 0.8 + e.a) * 18, ty = e.def.y + Math.sin(time * 1.1 + e.a) * 10, sp = 30;
      if (e.state === 'santai') { if (d < M.lihat && !jauh) { e.state = 'intai'; e.t = 1.2; } }
      else if (jauh) e.state = 'santai';
      else if (e.state === 'intai') {
        const a = e.a + time * 0.7;
        tx = player.x + Math.cos(a) * 58; ty = player.y + Math.sin(a) * 46; sp = M.speed;
        if (e.t <= 0) { e.state = 'siap'; e.t = 0.6; }
      } else {
        tx = e.x; ty = e.y;
        if (e.t <= 0) {
          const ey = e.y - 12, a = Math.atan2(player.y - 7 - ey, player.x - e.x);
          fires.push({ x: e.x, y: ey, vx: Math.cos(a) * M.api, vy: Math.sin(a) * M.api, t: 2.4 });
          BUNYI.api(); e.state = 'intai'; e.t = M.jeda + Math.random() * 0.6;
        }
      }
      const gx = tx - e.x, gy = ty - e.y, gd = Math.hypot(gx, gy);
      if (gd > 2) { vx = gx / gd * sp; vy = gy / gd * sp; e.x += vx * dt; e.y += vy * dt; }
      const hx = e.x - e.def.x, hy = e.y - e.def.y, hd = Math.hypot(hx, hy);
      if (hd > M.wilayah) { e.x = e.def.x + hx / hd * M.wilayah; e.y = e.def.y + hy / hd * M.wilayah; }
      if (d < 12) lukaiJaka(e.x, e.y);
    }
    if (vx) e.left = vx < 0;
  }

  function updateItems(dt) {
    items = items.filter(i => {
      i.t -= dt;
      if (i.z > 0 || i.vz > 0) { i.vz -= 300 * dt; i.z = Math.max(0, i.z + i.vz * dt); if (i.vx) slide(i, i.vx * dt, i.vy * dt); }
      if (i.z < 5 && Math.hypot(i.x - player.x, i.y - player.y) < 13) {
        if (i.type === 'koin') { S.koin++; BUNYI.koin(); pop(player.x, player.y - 20, '+1', '#ffd766'); return false; }
        if (i.type === 'melati') { S.nyawa = Math.min(S.maks, S.nyawa + 1); BUNYI.sehat(); pop(player.x, player.y - 20, '+1 ♥', '#a9cf7a'); return false; }
        if (BARANG[i.type]) { if (tas.tambah(i.type)) return i.t > 0; BUNYI.koin(); pesan(`${BARANG[i.type].nama} masuk ke tas.`, 2); return false; }
        S.kantong = 1;
        openDialog({ name: 'Kantong Uang', x: i.x, y: i.y, bicara: () => ({ lines: ['Jaka menemukan kantong uang bersulam padi. Ini pasti milik Pak Tani!'], after() {} }) });
        return false;
      }
      return i.t > 0;
    });
  }

  // ---------- PERBARUI ----------
  const melayang = Array.from({ length: 18 }, () => ({ x: Math.random() * 704, y: Math.random() * 544, s: Math.random() * 6 }));
  const smoke = [];
  let smokeT = 0, simpanT = 0;

  function updateMain(dt) {
    if (!arena) S.waktu += dt;
    else {
      arena.waktu += dt;
      $('arenaHud').textContent = `${arena.rush ? `Ujian ${arena.idx + 1}/${arena.urut.length}` : map.bos.nama} · ${Jurnal.fmtWaktu(arena.waktu)}${arena.luka ? '' : ' ★'}`;
    }
    player.cepat = Math.max(0, player.cepat - dt);
    player.kebal = Math.max(0, player.kebal - dt);
    player.jeda = Math.max(0, player.jeda - dt);
    player.jedaGuling = Math.max(0, player.jedaGuling - dt);
    if (player.putar > 0) player.putar = Math.max(0, player.putar - dt);

    if (tahanSerang && S.golok && player.tebas <= 0 && player.guling <= 0) {
      const sebelum = player.tahan;
      player.tahan += dt;
      if (sebelum < 0.42 && player.tahan >= 0.42) { player.siapPamor = true; BUNYI.siapPamor(); puff(player.x, player.y - 8, warnaGolok(), 6); }
    }

    if (player.tebas > 0) { updateTebas(); player.tebas = Math.max(0, player.tebas - dt); }

    if (player.guling > 0) {
      player.guling = Math.max(0, player.guling - dt);
      const v = SPEED * 2.55 * dt;
      player.moving = move(player.gx * v, player.gy * v);
      bayangGuling.push({ x: player.x, y: player.y, dir: player.dir, t: 0.16 });
    } else {
      let dx = 0, dy = 0, last = null;
      for (const k of held) {
        const d = last = DIRS[k];
        if (d === 'left') dx = -1; if (d === 'right') dx = 1; if (d === 'up') dy = -1; if (d === 'down') dy = 1;
      }
      for (const d of kontrol.arah()) {
        last = d;
        if (d === 'left') dx = -1; if (d === 'right') dx = 1; if (d === 'up') dy = -1; if (d === 'down') dy = 1;
      }
      if ((dx || dy) && player.tebas <= 0) {
        const facing = { left: dx < 0, right: dx > 0, up: dy < 0, down: dy > 0 };
        if (!facing[player.dir]) player.dir = facing[last] ? last : dx ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
        const tahanFaktor = tahanSerang && player.tahan > 0.12 ? 0.72 : 1;
        const v = SPEED * (player.cepat > 0 ? 1.4 : 1) * (S.terompah ? 1.12 : 1) * tahanFaktor * dt * (dx && dy ? Math.SQRT1_2 : 1);
        if (player.cepat > 0 && Math.random() < dt * 14) puffs.push({ x: player.x, y: player.y - 1, vx: 0, vy: -8, t: 0.3, warna: '#e9dfc6' });
        player.moving = move(dx * v, dy * v);
        if (player.moving && (map.id === 'karang' || map.id === 'bakau')) {
          player.langkahJejak += dt;
          if (player.langkahJejak > 0.2) {
            player.langkahJejak = 0;
            jejakKaki.push({ x: player.x + (Math.random() - 0.5) * 4, y: player.y - 1, t: 2.4, warna: map.id === 'karang' ? '#b8945e' : '#3a3927' });
          }
        }
        if (!player.moving && map.dorong && !(dx && dy)) { dorongT += dt; if (dorongT > 0.18) { dorongT = 0; map.dorong(player, player.dir, api); } } else dorongT = 0;
      } else player.moving = false;
    }

    player.walk = player.moving ? player.walk + dt * 8 : 0;
    if (Math.abs(player.kx) + Math.abs(player.ky) > 8) {
      slide(player, player.kx * dt, player.ky * dt);
      const k = Math.exp(-dt * 11); player.kx *= k; player.ky *= k;
    }

    jedaBekal = Math.max(0, jedaBekal - dt);
    for (const h of hamparan) { h.t -= dt; h.umur += dt; }
    hamparan = hamparan.filter(h => h.t > 0);
    if (bos) { updateBos(dt); if (mode !== 'main') return; }
    for (const e of enemies) { updateMusuh(e, dt); if (mode !== 'main') return; }
    enemies = enemies.filter(e => e.hp > 0);
    for (const f of fires) {
      f.x += f.vx * dt; f.y += f.vy * dt; f.t -= dt;
      if (!f.batu && hamparan.some(h => h.jenis === 'garam' && Math.hypot(h.x - f.x, h.y - f.y) < h.r)) { f.t = 0; puff(f.x, f.y, '#d9f1f3', 5); continue; }
      if (Math.abs(f.x - player.x) < 7 && Math.abs(f.y - (player.y - 8)) < 10 && player.kebal <= 0) { f.t = 0; lukaiJaka(f.x - f.vx * 0.1, f.y - f.vy * 0.1 + 8); if (mode !== 'main') return; }
    }
    fires = fires.filter(f => f.t > 0);
    updateItems(dt);
    if (mode !== 'main') return;

    if (!arena) {
      const ke = map.keluar(player);
      if (ke) pindah(ke);
    }
  }

  function updateSuasana(dt) {
    for (const c of map.chickens) {
      c.wait -= dt;
      const scared = Math.hypot(c.x - player.x, c.y - player.y) < 16;
      if (scared && mode === 'main') {
        const a = Math.atan2(c.y - player.y, c.x - player.x);
        c.vx = Math.cos(a) * 60; c.vy = Math.sin(a) * 60; c.wait = 0.5;
      } else if (c.wait <= 0) {
        const far = Math.hypot(c.x - c.hx, c.y - c.hy) > 40;
        const a = far ? Math.atan2(c.hy - c.y, c.hx - c.x) : Math.random() * 6.28;
        const go = far || Math.random() < 0.5;
        c.vx = go ? Math.cos(a) * 16 : 0; c.vy = go ? Math.sin(a) * 16 : 0; c.wait = 0.6 + Math.random() * 1.8;
      }
      if (c.vx) c.left = c.vx < 0;
      slide(c, c.vx * dt, c.vy * dt);
    }
    for (const l of melayang) {
      if (map.id === 'kawah') { l.x += Math.sin(time * 1.8 + l.s * 3) * 10 * dt; l.y -= (14 + (l.s % 3) * 5) * dt; }
      else if (map.malam) { l.x += Math.cos(time * 0.9 + l.s * 3) * 9 * dt; l.y += Math.sin(time * 1.2 + l.s * 5) * 9 * dt; }
      else { l.x += (10 + Math.sin(time * 1.5 + l.s) * 12) * dt; l.y += 12 * dt; }
    }
    if (map === Desa) {
      smokeT -= dt;
      if (smokeT <= 0) { smokeT = 0.35; smoke.push({ x: 212 + Math.random() * 3, y: 196, a: 0 }); }
      for (const s of smoke) { s.a += dt; s.y -= 11 * dt; s.x += 4 * dt; }
      while (smoke.length && smoke[0].a > 2.6) smoke.shift();
    }
    for (const p of puffs) { p.x += p.vx * dt; p.y += p.vy * dt; p.t -= dt; }
    puffs = puffs.filter(p => p.t > 0);
    for (const p of pops) { p.y += p.vy * dt; p.vy *= 0.94; p.t -= dt; }
    pops = pops.filter(p => p.t > 0);
    for (const j of jejakKaki) j.t -= dt;
    jejakKaki = jejakKaki.filter(j => j.t > 0);
    for (const b of bayangGuling) b.t -= dt;
    bayangGuling = bayangGuling.filter(b => b.t > 0);
  }

  function update(dt) {
    kontrol.updateGamepad(); kontrol.segarkanAksi();
    time += dt; shake = Math.max(0, shake - dt);
    if (freeze > 0) { freeze -= dt; return; }
    if (mode === 'main') updateMain(dt);
    else if (mode === 'cerita' && !videoAktif) { umurAdegan += dt; fade = Math.max(0, fade - dt * 1.4); }
    else if (mode === 'pindah') {
      if (tujuanPindah) {
        fade += dt * 3.5;
        if (fade >= 1) {
          fade = 1;
          if (tujuanPindah === '#tidur') { S.nyawa = S.maks; S.bonus = 2; S.inap = map.id; BUNYI.sehat(); pesan('Jaka tidur nyenyak. Badannya terasa segar!'); }
          else { const ke = MAPS[tujuanPindah]; masuk(tujuanPindah, (ke.dari && ke.dari[map.id]) || ke.start); }
          tujuanPindah = null; simpan();
        }
      } else { fade -= dt * 3; if (fade <= 0) { fade = 0; mode = 'main'; kontrol.segarkanTampil(); cekDongengBab(map.id); } }
    } else if (mode === 'kalah') {
      fade = Math.min(1, fade + dt * 0.9);
      if (fade >= 1 && $('kalah').hidden) {
        $('kalahTeks').textContent = teks(arena ? 'Tantangan terhenti. Tekan Enter untuk kembali dengan tenaga penuh.' : (map.teksKalah || 'Warga menemukannya dan membawanya pulang ke desa.'));
        $('kalah').hidden = false;
      }
    } else if (mode === 'tamat') {
      fade = Math.min(0.82, fade + dt * 0.7);
      if (fade >= 0.8) $('tamat').hidden = false;
    }
    if (map.update) map.update(dt, api);
    if (pesanT > 0 && (pesanT -= dt) <= 0) $('pesan').hidden = true;
    simpanT += dt; if (simpanT > 8 && mode === 'main') { simpanT = 0; simpan(); }
    if (talk) {
      const laju = setelan.dialogCepat === 'instan' ? 9999 : setelan.dialogCepat === 'cepat' ? 95 : 45;
      const lamaShown = Math.floor(talk.shown);
      talk.shown = Math.min(talk.teksKini.length, talk.shown + dt * laju);
      const kiniShown = Math.floor(talk.shown);
      const s = talk.teksKini.slice(0, kiniShown);
      if ($('teks').textContent !== s) $('teks').textContent = s;
      const selesai = talk.shown >= talk.teksKini.length;
      const bicaraAktif = !selesai || (talk.adaSuara && typeof SuaraNPC !== 'undefined' && SuaraNPC.sedangBicara());
      $('potret').classList.toggle('bicara', bicaraAktif);
      if ($('potretHd')) $('potretHd').classList.toggle('bicara', bicaraAktif);
      if (!selesai && !talk.adaSuara && kiniShown > lamaShown && (talk.ketikSuara += kiniShown - lamaShown) >= 3) {
        talk.ketikSuara = 0;
        if (talk.teksKini[kiniShown - 1] !== ' ') suaraBicara(talk.pembicara);
      }
      $('lanjut').style.visibility = selesai ? 'visible' : 'hidden';
    }
    updateSuasana(dt);

    const b = bosAktif() ? 0.5 : 0;
    const c = mode === 'cerita' && !videoAktif && Pembuka.ADEGAN[adegan];
    const fx = c ? c.x + Math.min(1, umurAdegan / 12) * (c.geser || 0) : mode === 'judul' ? 336 + Math.sin(time / 6) * 60 : player.x + (b && (bos.x - player.x) * b);
    const fy = c ? c.y + vh * 0.1 : mode === 'judul' ? 250 : player.y - 8 + (b && Math.max(-(map.bos.jauh || 60), (bos.y - 24 - player.y) * b));
    const clampX = v => Math.max(0, Math.min(map.PX - vw, v)), clampY = v => Math.max(0, Math.min(map.PY - vh, v));
    const k = snap ? 1 : 1 - Math.exp(-dt * 9); snap = false;
    cam.x = clampX(cam.x + (clampX(fx - vw / 2) - cam.x) * k); cam.y = clampY(cam.y + (clampY(fy - vh / 2) - cam.y) * k);
  }

  // ---------- PENANDA MISI NPC ----------
  function tandaNpc(n) {
    const id = n.id;
    if (id === 'empu') {
      if ([0, 2, 7, 8, 26, 46, 50].includes(S.quest) || (S.quest === 27 && !S.bab5)) return '!';
      if (S.golok === 1 && S.koin >= 20) return '?';
    }
    if (id === 'mbok' && [1, 5].includes(S.quest)) return '!';
    if (id === 'prajurit' && S.quest === 3) return '!';
    if (id === 'kusir' && (S.quest === 9 || (S.quest === 27 && S.bab5) || S.quest === 33 || S.quest === 39 || S.quest === 45)) return '!';
    if (id === 'pelautToba' && S.quest === 33) return '!';
    if (id === 'pelautBali' && S.quest === 39) return '!';
    if (id === 'pelautLombok' && S.quest === 45) return '!';
    if (id === 'kusir2' && S.quest === 14) return '!';
    if (id === 'kusir3' && S.quest === 21) return '!';
    if (id === 'nara' && S.quest === 10) return '!';
    if (id === 'rubayah' && [11, 13].includes(S.quest)) return '!';
    if (id === 'arga' && S.quest === 15) return '!';
    if (id === 'dayang' && [16, 18, 20].includes(S.quest)) return '!';
    if (id === 'patih' && S.quest === 22) return '!';
    if ((id === 'jonggrangBatu' || id === 'jonggrang') && (S.quest === 23 && !S.jonggrang || S.quest === 24)) return '!';
    if (id === 'samosir' && [28, 30].includes(S.quest)) return '!';
    if (id === 'toba' && [29, 32].includes(S.quest)) return '!';
    if (id === 'made' && [34, 38].includes(S.quest)) return '!';
    if (id === 'ratna' && [35, 36].includes(S.quest)) return '!';
    if (id === 'barong' && S.quest === 37) return '!';
    if (id === 'mandalika' && [40, 42].includes(S.quest)) return '!';
    if (id === 'pangeranRinjani' && S.quest === 44) return '!';
    if (map.id === 'gerhana' && S.quest < 51 && (id === 'mbok' ? !S.lesung : S.lesung === 1 && ['rubayah', 'dayang', 'ratna'].includes(id) && !S.ajak[id])) return '?';
    if (id === 'petani' && S.kantong === 1) return '?';
    if (id === 'buyung' && !S.asah && S.mutiara >= 3) return '?';
    if (id === 'lilis' && !S.jamuAkar && S.edelweis >= 3) return '?';
    if (id === 'dalang' && !S.gunungan && S.wayang >= 3) return '?';
    if (id === 'tiur' && !S.ulosBerkah && S.benang >= 3) return '?';
    if (id === 'niluh' && !S.kambojaBerkah && S.kamboja >= 3) return '?';
    if (id === 'inaqSari' && !S.songketBerkah && S.songket >= 3) return '?';
    return null;
  }

  // ---------- GAMBAR ----------
  function shadow(x, y, w) {
    G.fillStyle = 'rgba(20,18,26,.3)';
    G.fillRect(x - w, y - 2, w * 2, 3); G.fillRect(x - w + 2, y - 3, w * 2 - 4, 5);
  }

  function drawPerson(sheet, x, y, dir, frame, tint) {
    x = Math.round(x); y = Math.round(y);
    shadow(x, y, 6);
    const img = sheet[dir][frame];
    const src = tint ? Sprites.warnai(img, tint) : img;
    g.drawImage(src, x - 8, y - 20 - (frame % 2));
  }

  function sprite(img, x, y, left, putih) {
    const src = putih ? Sprites.warnai(img, '#ffffff') : img;
    if (left) { g.save(); g.translate(x, 0); g.scale(-1, 1); g.drawImage(src, -(src.width >> 1), y - src.height); g.restore(); }
    else g.drawImage(src, x - (src.width >> 1), y - src.height);
  }

  function flame(x, y, i) {
    const f = Math.floor(time * 9 + i * 1.7) % 3;
    G.fillStyle = '#e2581f'; G.fillRect(x - 2, y - 5 - f, 5, 6 + f);
    G.fillStyle = '#ffb03b'; G.fillRect(x - 1, y - 3 - (f & 1), 3, 4);
    G.fillStyle = '#ffeaa0'; G.fillRect(x, y - 1, 1, 2);
  }

  function drawGolok(ctx = g) {
    const bilah = warnaGolok();
    const px = Math.round(player.x), py = Math.round(player.y) - 7;
    if (player.putar > 0) {
      const p = 1 - player.putar / 0.28;
      const a0 = p * Math.PI * 2.4;
      for (let i = 0; i < 10; i++) {
        const a = a0 - i * 0.26;
        ctx.fillStyle = i < 3 ? bilah : 'rgba(255,224,138,0.45)';
        for (let r = 12; r <= 27; r += 3) ctx.fillRect(Math.round(px + Math.cos(a) * r) - 1, Math.round(py + Math.sin(a) * r) - 1, 3, 3);
      }
      return;
    }
    const p = 1 - player.tebas / LAMA_TEBAS, [ax, ay] = ARAH[player.dir], tengah = Math.atan2(ay, ax);
    const putar = player.dir === 'left' ? -1 : 1;
    const sudut = t => tengah + putar * (-1.25 + 2.5 * Math.min(1, t * 1.4));
    const gx = px + ax * 4, gy = py + ay * 3;
    const garis = (a, r0, r1, lebar, warna) => { ctx.fillStyle = warna; for (let r = r0; r <= r1; r++) ctx.fillRect(Math.round(gx + Math.cos(a) * r - lebar / 2), Math.round(gy + Math.sin(a) * r - lebar / 2), lebar, lebar); };
    for (let i = 1; i <= 5; i++) garis(sudut(Math.max(0, p - i * 0.06)), 11, 18, 2, `rgba(255,244,214,${0.42 - i * 0.07})`);
    const a = sudut(p);
    garis(a, 2, 19, 4, '#2b1a17'); garis(a, 3, 6, 2, '#8a5a35'); garis(a, 7, 18, 2, bilah);
  }

  const DIGIT = ['111101101101111', '010110010010111', '111001111100111', '111001111001111', '101101111001001', '111100111001111', '111100111101111', '111001001001001', '111101111101111', '111101111001111'];
  function hurufQ(x, y) {
    for (const [d, warna] of [[1, '#2b1a17'], [0, '#fff6dd']]) {
      g.fillStyle = warna;
      for (const [a, b, w, h] of [[2, 0, 5, 2], [0, 2, 2, 5], [7, 2, 2, 5], [2, 7, 4, 2], [4, 5, 2, 2], [6, 7, 2, 2], [8, 9, 2, 2]]) g.fillRect(x + a + d, y + b + d, w, h);
    }
  }
  function angka(n, x, y) {
    for (const [dx, dy, warna] of [[1, 1, '#2b1a17'], [0, 0, '#fff6dd']]) {
      g.fillStyle = warna;
      [...String(n)].forEach((c, i) => [...DIGIT[c]].forEach((b, j) => { if (b === '1') g.fillRect(x + dx + i * 8 + (j % 3) * 2, y + dy + (j / 3 | 0) * 2, 2, 2); }));
    }
  }

  function drawHamparan(h, ctx = g) {
    const x = Math.round(h.x), y = Math.round(h.y), r = Math.round(h.r * Math.min(1, h.umur * 6, h.t * 3 + 0.2)), ry = Math.round(r * 0.75);
    const bulat = (rx, ryy, c) => { ctx.fillStyle = c; for (let j = -ryy; j <= ryy; j++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - j * j / (ryy * ryy + 0.5)))); ctx.fillRect(x - w, y + j, w * 2 + 1, 1); } };
    if (h.jenis === 'timun') {
      bulat(r, ry, '#3f6b30'); bulat(r - 2, ry - 2, '#4f8038');
      for (let i = 0; i < 16; i++) { const a = i * 2.4, d = r * 0.9 * Math.sqrt((i + 1) / 17), px = Math.round(x + Math.cos(a) * d), py = Math.round(y + Math.sin(a) * d * 0.75); ctx.fillStyle = i % 3 ? '#8fc24d' : '#b5dd72'; ctx.fillRect(px - 2, py - 2, 4, 3); if (i % 4 === 0) { ctx.fillStyle = '#2f5a2a'; ctx.fillRect(px, py, 6, 3); ctx.fillStyle = '#7fb341'; ctx.fillRect(px, py, 5, 1); } }
    } else if (h.jenis === 'garam') {
      bulat(r, ry, '#d9f1f3'); bulat(r - 2, ry - 2, '#3b8ba6'); bulat(r - 6, ry - 5, '#4aa3b5');
      ctx.fillStyle = '#d9f1f3'; for (let i = 0; i < 5; i++) ctx.fillRect(Math.round(x - r * 0.6 + i * r * 0.28), Math.round(y + Math.sin(time * 5 + i * 1.6) * ry * 0.45), 5, 1);
    } else {
      bulat(r, ry, '#3d2720'); bulat(r - 2, ry - 2, '#5a3a2c');
      for (let i = 0; i < 6; i++) { const f = (time * 1.3 + i * 0.37) % 1, a = i * 1.9; ctx.fillStyle = f < 0.7 ? '#7d5340' : '#a8765c'; const z = f < 0.7 ? 3 : 2; ctx.fillRect(Math.round(x + Math.cos(a) * r * 0.6), Math.round(y + Math.sin(a) * ry * 0.6 - f * 3), z, z); }
    }
  }

  const gelap = document.createElement('canvas'), gg = gelap.getContext('2d');
  function drawGelap(cx, cy) {
    if (gelap.width !== vw || gelap.height !== vh) { gelap.width = vw; gelap.height = vh; }
    gg.globalCompositeOperation = 'source-over'; gg.clearRect(0, 0, vw, vh);
    gg.fillStyle = map.gelap || 'rgba(10,7,24,.66)'; gg.fillRect(0, 0, vw, vh);
    gg.globalCompositeOperation = 'destination-out';
    const terang = (x, y, r) => { for (const [k, a] of [[1, 0.35], [0.78, 0.45], [0.55, 0.8]]) { gg.fillStyle = `rgba(0,0,0,${a})`; gg.beginPath(); gg.arc(Math.round(x - cx), Math.round(y - cy), r * k, 0, 6.3); gg.fill(); } };
    terang(player.x, player.y - 8, (map.terang || 74) + (S.lentera ? 12 : 0));
    for (const l of map.lampu) if (l.r) terang(l.x, l.y, l.r + Math.sin(time * 7 + l.x) * 1.5);
    for (const f of fires) if (!f.batu) terang(f.x, f.y, 24);
    for (const e of enemies) if (e.type === 'banaspati') terang(e.x, e.y - 12, 40);
    if (bosAktif()) terang(bos.x, bos.y - 24, 70);
    g.drawImage(gelap, cx, cy);
  }

  // Pijar hangat lembut di sekitar obor, api, dan lentera
  function drawCahaya(cx, cy) {
    g.save(); g.globalCompositeOperation = 'lighter';
    const pijar = (x, y, r, col) => {
      if (x + r < cx || x - r > cx + vw || y + r < cy || y - r > cy + vh) return;
      g.fillStyle = col;
      g.beginPath(); g.arc(Math.round(x), Math.round(y), r, 0, 6.3); g.fill();
    };
    if (map.lampu) for (const l of map.lampu) if (l.r) {
      const f = Math.sin(time * 6 + l.x) * 1.5;
      pijar(l.x, l.y + 4, 20 + f, 'rgba(255,155,55,0.08)');
      pijar(l.x, l.y + 4, 10 + f * 0.5, 'rgba(255,215,120,0.09)');
    }
    if (map.malam && (S.lentera || S.kain)) pijar(player.x, player.y - 10, 26, S.kain ? 'rgba(255,220,140,0.07)' : 'rgba(255,180,90,0.06)');
    for (const f of fires) if (!f.batu) pijar(f.x, f.y, 13, 'rgba(255,140,40,0.14)');
    for (const e of enemies) if (e.type === 'banaspati') pijar(e.x, e.y - 10, 18, 'rgba(255,130,40,0.14)');
    g.restore();
  }

  let miniT = 0;
  function segarkanMinimap() {
    const tampil = setelan.minimap && mode === 'main' && !bosAktif();
    minimapEl.hidden = !tampil;
    if (tampil) Jurnal.buatJurnal && jurnal.gambarMini(minimapEl, map, player, S, bos, enemies, 2);
  }

  // SVG Bunga Melati/Kamboja terlukis halus untuk HUD 2.5D Nusantara
  const svgMelati = (emas, kosong) => `<svg class="bunga${kosong ? ' kosong' : ''}" viewBox="0 0 40 40" aria-hidden="true">
    <g stroke="#4a2b17" stroke-width="1.6">
      <ellipse cx="20" cy="10" rx="6.2" ry="9" fill="${emas ? '#ffe88a' : '#fffdf6'}"/>
      <ellipse cx="29.5" cy="16.8" rx="6.2" ry="9" transform="rotate(72 29.5 16.8)" fill="${emas ? '#ffdf6b' : '#fff7e6'}"/>
      <ellipse cx="25.8" cy="28" rx="6.2" ry="9" transform="rotate(144 25.8 28)" fill="${emas ? '#ffd652' : '#f7ecd6'}"/>
      <ellipse cx="14.2" cy="28" rx="6.2" ry="9" transform="rotate(216 14.2 28)" fill="${emas ? '#ffdf6b' : '#f7ecd6'}"/>
      <ellipse cx="10.5" cy="16.8" rx="6.2" ry="9" transform="rotate(288 10.5 16.8)" fill="${emas ? '#ffe88a' : '#fff7e6'}"/>
    </g>
    <circle cx="20" cy="20" r="5.6" fill="${emas ? '#ffae19' : '#f5b82e'}"/>
    <circle cx="19" cy="19" r="2.2" fill="#fff5b8"/>
  </svg>`;
  const ikonBarangCache = {};
  const ikonHud = id => ikonBarangCache[id] || (ikonBarangCache[id] = (Sprites.barang[id] || Sprites.bekal[id] || Sprites.koin).toDataURL());
  let hudHdLama = '';
  const hudMelatiEl = $('hudMelati');
  if (hudMelatiEl) hudMelatiEl.addEventListener('pointerdown', e => {
    const b = e.target.closest('[data-hudq]');
    if (b) { e.stopPropagation(); siapkanSuara(); tas.gantiCepat(); }
  });

  function renderHudHD() {
    if (!hudMelatiEl || mode === 'judul' || mode === 'cerita') return;
    const gBar = player.jedaGuling > 0 ? Math.round((1 - player.jedaGuling / 0.65) * 100) : 0;
    const cBar = player.cepat > 0 ? Math.round(Math.min(1, player.cepat / 12) * 100) : 0;
    const bCd = jedaBekal > 0 ? Math.ceil(jedaBekal) : 0;
    const jenisMakan = new Set(S.tas.map(t => t.id)).size;
    const kunci = `${S.nyawa}/${S.maks}/${S.bonus}/${S.koin}/${S.cepat}/${S.cepat ? tas.jumlah(S.cepat) : 0}/${jenisMakan}/${layarSentuh()}/${S.bekal}/${bCd}/${S.kantong}/${gBar > 0 ? (gBar >> 3) : 0}/${cBar > 0 ? (cBar >> 3) : 0}`;
    if (kunci === hudHdLama) return;
    hudHdLama = kunci;
    let bunga = '';
    for (let i = 0; i < S.maks; i++) bunga += svgMelati(false, i >= S.nyawa);
    for (let i = 0; i < S.bonus; i++) bunga += svgMelati(true, false);
    const koinHtml = `<span class="lencana"><img src="${ikonHud('koin')}" alt="">${S.koin}</span>`;
    // Di HP jumlahnya sudah ada di tombol makan, jadi lencana ini hanya untuk mengganti makanan.
    const qHtml = layarSentuh() ? (S.cepat && jenisMakan > 1 ? `<span class="lencana klik" data-hudq="1"><img src="${ikonHud(S.cepat)}" alt="">Ganti${cBar ? ' ⚡' : ''}</span>` : '') : S.cepat ? `<span class="lencana klik" data-hudq="1" title="Klik atau tekan C untuk ganti"><img src="${ikonHud(S.cepat)}" alt="">Q · ${tas.jumlah(S.cepat)}${cBar ? ' ⚡' : ''}</span>` : '';
    const bekalHtml = S.bekal && !layarSentuh() ? `<span class="lencana" style="opacity:${bCd ? 0.55 : 1}">1·2·3 Bekal${bCd ? ` (${bCd}d)` : ''}</span>` : '';
    const gulingHtml = gBar > 0 ? `<div class="gulingBar"><i style="width:${gBar}%"></i></div>` : '';
    hudMelatiEl.innerHTML = `<div class="pita">${bunga}</div><div class="barisBawah">${koinHtml}${qHtml}${bekalHtml}</div>${gulingHtml}`;
  }

  function renderHud() {
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (fade > 0) { g.fillStyle = `rgba(16,9,8,${Math.min(1, fade)})`; g.fillRect(0, 0, vw, vh); }
    if (mode !== 'judul' && mode !== 'cerita') {
      document.body.classList.toggle('duel', bosAktif());
      if (pakai3D()) {
        renderHudHD();
        if (bosAktif()) {
          // Layar tegak: papan nyawa bos turun ke sebelah tombol Menu supaya tidak tertutup nyawa pemain.
          if (innerHeight > innerWidth) {
            const m = document.body.classList.contains('sentuhAktif') ? $('tombolJeda').getBoundingClientRect().top : 82;
            Bos.bar(g, bos, vw, Math.round(120 / innerWidth * vw), map.bos.nama, Math.round((m + 4) / innerHeight * vh));
          } else Bos.bar(g, bos, vw, 110, map.bos.nama);
        }
        return;
      }
      for (let i = 0; i < S.maks; i++) g.drawImage(i < S.nyawa ? Sprites.melati : Sprites.melatiKosong, 5 + i * 14, 5);
      for (let i = 0; i < S.bonus; i++) g.drawImage(Sprites.melatiEmas, 5 + (S.maks + i) * 14, 5);
      if (player.jedaGuling > 0) {
        const bw = 28, isi = Math.round(bw * (1 - player.jedaGuling / 0.65));
        g.fillStyle = '#2b1a17'; g.fillRect(5, 18, bw + 2, 3);
        g.fillStyle = '#f2c55c'; g.fillRect(6, 19, isi, 1);
      }
      if (S.cepat) {
        const x = S.bekal ? 66 : 5;
        g.fillStyle = '#2b1a17'; g.fillRect(x, 36, 19, 17); g.fillStyle = '#3f6b4a'; g.fillRect(x + 1, 37, 17, 15);
        g.drawImage(Sprites.barang[S.cepat], x + 3, 38); hurufQ(x + 5, 55); angka(tas.jumlah(S.cepat), x + 22, 40);
        if (player.cepat > 0) {
          g.fillStyle = '#2b1a17'; g.fillRect(x, 32, 19, 3);
          g.fillStyle = '#8fd8ff'; g.fillRect(x + 1, 33, Math.round(17 * Math.min(1, player.cepat / 12)), 1);
        }
      }
      g.drawImage(Sprites.koin, 7, 22); angka(S.koin, 20, 22);
      if (S.bekal) Bos.BEKAL.forEach((b, i) => {
        const x = 5 + i * 19;
        g.fillStyle = '#2b1a17'; g.fillRect(x, 36, 17, 17); g.fillStyle = jedaBekal > 0 ? '#4a3b3b' : '#8a5a35'; g.fillRect(x + 1, 37, 15, 15);
        g.globalAlpha = jedaBekal > 0 ? 0.45 : 1; g.drawImage(Sprites.bekal[b], x + 3, 39); g.globalAlpha = 1;
        if (jedaBekal > 0) {
          const h = Math.round(15 * (jedaBekal / 2));
          g.fillStyle = 'rgba(20,12,12,0.55)'; g.fillRect(x + 1, 37 + 15 - h, 15, h);
        }
        angka(i + 1, x + 6, 55);
      });
      document.body.classList.toggle('duel', bosAktif());
      if (bosAktif()) Bos.bar(g, bos, vw, 14 * (S.maks + S.bonus) + (S.kantong === 1 ? 20 : 2), map.bos.nama);
      if (S.kantong === 1) g.drawImage(Sprites.kantong, 5 + 14 * (S.maks + S.bonus) + 4, 4);
    }
  }

  function render3D() {
    for (const h of map.harta) h.o.img = Peta.hartaSiap(S, h) ? { peti: Sprites.petiTutup, pisang: Sprites.pisangBuah, mutiara: Sprites.kerangTutup, edelweis: Sprites.edelweisAda, wayang: Sprites.wayangAda, sisik: Sprites.sisikAda, benang: Sprites.benangAda, penawar: Sprites.penawarAda, kamboja: Sprites.kambojaAda, tandaDamai: Sprites.tandaDamaiAda, songket: Sprites.songketAda }[h.jenis] : { peti: Sprites.petiBuka, pisang: Sprites.pisangKosong, mutiara: Sprites.kerangBuka, edelweis: Sprites.edelweisPetik, wayang: Sprites.wayangAmbil, sisik: Sprites.sisikAmbil, benang: Sprites.benangAmbil, penawar: Sprites.penawarAmbil, kamboja: Sprites.kambojaAmbil, tandaDamai: Sprites.tandaDamaiAmbil, songket: Sprites.songketAmbil }[h.jenis];

    diorama.render({
      map, S, player, bos, bosAktif: bosAktif(), enemies, items, fires, puffs, smoke, melayang, hamparan, jejakKaki, bayangGuling, mode, time, shake, adegan, umurAdegan,
      drawFloorHook(fg) {
        for (const s of map.sparkles) {
          const a = Math.sin(time * 2 + s.t);
          if (a > 0.35) { fg.fillStyle = a > 0.75 ? '#a9dad8' : '#6fb3bb'; fg.fillRect(s.x, s.y, a > 0.75 ? 4 : 2, 1); }
        }
        if (map.id === 'karang') {
          for (let x = 8; x < map.PX - 8; x += 28) {
            const y = Math.round(418 + Math.sin(x / 80) * 11 + Math.sin(time * 2.2 + x * 0.04) * 3);
            fg.fillStyle = 'rgba(242,250,248,0.55)'; fg.fillRect(x, y, 14, 1);
          }
        }
        for (const j of jejakKaki) {
          fg.fillStyle = j.warna; fg.globalAlpha = Math.min(0.55, j.t * 0.35);
          fg.fillRect(Math.round(j.x) - 1, Math.round(j.y), 2, 2);
        }
        fg.globalAlpha = 1;
        if (map.gambarBawah) map.gambarBawah(fg, time);
        if (bos && map.bos.modul.drawLantai) map.bos.modul.drawLantai(fg, bos, time, true);
        for (const h of hamparan) drawHamparan(h, fg);
      },
      drawTopHook(tg) {
        let ada = false;
        if (map.gambarAtas) { map.gambarAtas(tg, time); ada = true; }
        if (bos && map.bos.modul.drawJatuh) { map.bos.modul.drawJatuh(tg, bos, time); ada = true; }
        if (mode === 'cerita' && !videoAktif) { Pembuka.gambar(tg, Pembuka.ADEGAN[adegan], umurAdegan, time); ada = true; }
        if (player.tebas > 0) { drawGolok(tg); ada = true; }
        if (tahanSerang && player.tahan > 0.14) {
          const r = player.siapPamor ? 14 + Math.sin(time * 18) * 2 : 16 - Math.min(1, player.tahan / 0.42) * 8;
          const n = player.siapPamor ? 6 : 3;
          tg.fillStyle = player.siapPamor ? warnaGolok() : '#ffe08a';
          for (let i = 0; i < n; i++) { const a = time * (player.siapPamor ? 9 : 5) + i * 6.28 / n; tg.fillRect(Math.round(player.x + Math.cos(a) * r) - 1, Math.round(player.y - 8 + Math.sin(a) * r * 0.7) - 1, 2, 2); }
          ada = true;
        }
        return ada;
      },
      drawBossCanvas(bg) {
        G = bg;
        map.bos.modul.draw(bg, bos, time, api);
        G = g;
      },
    });

    // Bersihkan kanvas 2D overlay lalu gambar penanda tajam terproyeksi 3D + HUD
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, vw, vh);
    const toHud = (wx, wy, wz) => {
      const p = diorama.project(wx, wy, wz);
      if (!p) return null;
      return { x: Math.round(p.x / innerWidth * vw), y: Math.round(p.y / innerHeight * vh) };
    };

    // Penanda misi NPC (! / ?) tajam di atas kepala
    if (mode === 'main') {
      for (const n of map.npcs) {
        const mk = tandaNpc(n); if (!mk) continue;
        const p = toHud(n.x, 35 + Math.sin(time * 5.5) * 1.5, n.y); if (!p) continue;
        g.fillStyle = '#2b1a17'; g.fillRect(p.x - 4, p.y - 5, 9, 10);
        g.fillStyle = mk === '!' ? '#f2c55c' : '#8fc24d'; g.fillRect(p.x - 3, p.y - 4, 7, 8);
        g.fillStyle = '#2b1a17';
        if (mk === '!') { g.fillRect(p.x, p.y - 3, 1, 4); g.fillRect(p.x, p.y + 2, 1, 1); }
        else { g.fillRect(p.x - 1, p.y - 3, 3, 1); g.fillRect(p.x + 1, p.y - 2, 1, 1); g.fillRect(p.x, p.y - 1, 1, 2); g.fillRect(p.x, p.y + 2, 1, 1); }
      }
      // Bar HP mini musuh yang terluka
      for (const e of enemies) {
        if (e.hp >= e.maxHp || e.hp <= 0) continue;
        const p = toHud(e.x, e.type === 'leak' ? 32 : 24, e.y); if (!p) continue;
        g.fillStyle = '#2b1a17'; g.fillRect(p.x - 8, p.y - 1, 16, 4);
        g.fillStyle = '#5b2a2a'; g.fillRect(p.x - 7, p.y, 14, 2);
        g.fillStyle = '#e8684a'; g.fillRect(p.x - 7, p.y, Math.max(1, Math.round(14 * e.hp / e.maxHp)), 2);
      }
      // Tanda interaksi E
      const t = nearest();
      if (t) {
        const p = toHud(t.id ? t.x : player.x, 38 + Math.sin(time * 5), t.id ? t.y : player.y);
        if (p) {
          g.fillStyle = '#2b1a17'; g.fillRect(p.x - 6, p.y - 5, 13, 11); g.fillRect(p.x - 1, p.y + 6, 3, 2);
          g.fillStyle = '#f6e7c1'; g.fillRect(p.x - 5, p.y - 4, 11, 9);
          g.fillStyle = '#7a2f2a'; if (layarSentuh()) for (const i of [-3, 0, 3]) g.fillRect(p.x + i, p.y, 1, 1); else { g.fillRect(p.x - 2, p.y - 2, 1, 5); g.fillRect(p.x - 1, p.y - 2, 3, 1); g.fillRect(p.x - 1, p.y, 2, 1); g.fillRect(p.x - 1, p.y + 2, 3, 1); }
        }
      }
    }
    // Popup angka damage melayang
    g.font = 'bold 7px monospace'; g.textAlign = 'center';
    for (const popItem of pops) {
      const p = toHud(popItem.x, 22 + (0.78 - popItem.t) * 26, popItem.y); if (!p) continue;
      g.globalAlpha = Math.min(1, popItem.t * 2.4);
      g.fillStyle = '#2b1a17'; g.fillText(popItem.teks, p.x + 1, p.y + 1);
      g.fillStyle = popItem.warna; g.fillText(popItem.teks, p.x, p.y);
    }
    g.globalAlpha = 1; g.textAlign = 'left';

    renderHud();
  }

  function render() {
    if (pakai3D()) { render3D(); return; }
    const guncang = shake > 0 ? Math.round(Math.sin(time * 90) * 2) : 0;
    const cx = Math.max(0, Math.min(map.PX - vw, Math.round(cam.x) + guncang)), cy = Math.round(cam.y);
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.drawImage(map.gambar, cx, cy, vw, vh, 0, 0, vw, vh);
    g.translate(-cx, -cy);

    for (const s of map.sparkles) {
      const a = Math.sin(time * 2 + s.t);
      if (a > 0.35) { g.fillStyle = a > 0.75 ? '#a9dad8' : '#6fb3bb'; g.fillRect(s.x, s.y, a > 0.75 ? 4 : 2, 1); }
    }
    // Riak ombak pantai Karang Segara
    if (map.id === 'karang') {
      for (let x = 8; x < map.PX - 8; x += 28) {
        const y = Math.round(418 + Math.sin(x / 80) * 11 + Math.sin(time * 2.2 + x * 0.04) * 3);
        g.fillStyle = 'rgba(242,250,248,0.55)'; g.fillRect(x, y, 14, 1);
      }
    }
    // Jejak kaki di pasir & lumpur
    for (const j of jejakKaki) {
      g.fillStyle = j.warna; g.globalAlpha = Math.min(0.55, j.t * 0.35);
      g.fillRect(Math.round(j.x) - 1, Math.round(j.y), 2, 2);
    }
    g.globalAlpha = 1;

    if (map.gambarBawah) map.gambarBawah(g, time);
    if (bos && map.bos.modul.drawLantai) map.bos.modul.drawLantai(g, bos, time);
    for (const h of hamparan) drawHamparan(h);

    for (const h of map.harta) h.o.img = Peta.hartaSiap(S, h) ? { peti: Sprites.petiTutup, pisang: Sprites.pisangBuah, mutiara: Sprites.kerangTutup, edelweis: Sprites.edelweisAda, wayang: Sprites.wayangAda, sisik: Sprites.sisikAda, benang: Sprites.benangAda, penawar: Sprites.penawarAda, kamboja: Sprites.kambojaAda, tandaDamai: Sprites.tandaDamaiAda, songket: Sprites.songketAda }[h.jenis] : { peti: Sprites.petiBuka, pisang: Sprites.pisangKosong, mutiara: Sprites.kerangBuka, edelweis: Sprites.edelweisPetik, wayang: Sprites.wayangAmbil, sisik: Sprites.sisikAmbil, benang: Sprites.benangAmbil, penawar: Sprites.penawarAmbil, kamboja: Sprites.kambojaAmbil, tandaDamai: Sprites.tandaDamaiAmbil, songket: Sprites.songketAmbil }[h.jenis];

    const list = [];
    map.objects.forEach((o, i) => {
      if (o.x > cx + vw || o.x + o.img.width < cx || o.y > cy + vh || o.y + o.img.height < cy) return;
      list.push({ y: o.base, f: () => {
        const src = o.kilau > 0 ? Sprites.warnai(o.img, '#ffe9a8') : o.img;
        g.drawImage(src, o.x, o.y);
        if (o.name === 'obor') flame(o.x + 4, o.y + 6, i);
        if (o.nyala) flame(o.x + 5, o.y + 3, i);
        if (o.name === 'altar' && S.quest < 7) g.drawImage(Sprites.keris, o.x + 10, o.y - 20 + Math.round(Math.sin(time * 2) * 2));
      } });
    });
    for (const n of map.npcs) list.push({ y: n.y, f: () => {
      drawPerson(Sprites.chars[n.id], n.x, n.y, n.dir, 0);
      if (n.spear) {
        g.fillStyle = '#6d4229'; g.fillRect(n.x - 9, n.y - 24, 1, 24);
        g.fillStyle = '#d5dde2'; g.fillRect(n.x - 10, n.y - 29, 3, 4); g.fillRect(n.x - 9, n.y - 31, 1, 2);
      }
      const mk = mode === 'main' && tandaNpc(n);
      if (mk) {
        const mx = Math.round(n.x), my = Math.round(n.y - 27 + Math.sin(time * 5.5) * 1.5);
        g.fillStyle = '#2b1a17'; g.fillRect(mx - 4, my - 5, 9, 10);
        g.fillStyle = mk === '!' ? '#f2c55c' : '#8fc24d'; g.fillRect(mx - 3, my - 4, 7, 8);
        g.fillStyle = '#2b1a17';
        if (mk === '!') { g.fillRect(mx, my - 3, 1, 4); g.fillRect(mx, my + 2, 1, 1); }
        else { g.fillRect(mx - 1, my - 3, 3, 1); g.fillRect(mx + 1, my - 2, 1, 1); g.fillRect(mx, my - 1, 1, 2); g.fillRect(mx, my + 2, 1, 1); }
      }
    } });
    for (const c of map.chickens) list.push({ y: c.y, f: () => {
      const x = Math.round(c.x), y = Math.round(c.y);
      shadow(x, y, 4);
      sprite(Sprites.ayam[c.vx ? Math.floor(time * 8) % 2 : Math.sin(time * 1.3 + c.hx) > 0.6 ? 1 : 0], x, y + 1, c.left);
    } });
    for (const i of items) list.push({ y: i.y, f: () => {
      if (i.t < 3 && Math.floor(time * 8) % 2) return;
      const x = Math.round(i.x), y = Math.round(i.y);
      shadow(x, y, 3);
      sprite(Sprites[i.type] || Sprites.barang[i.type], x, y - Math.round(i.z + (i.type === 'koin' ? 0 : 1 + Math.sin(time * 4))));
    } });
    for (const e of enemies) list.push({ y: e.y + (e.type === 'leak' ? 44 : 0), f: () => {
      const x = Math.round(e.x), y = Math.round(e.y), putih = e.kedip > 0;
      const drawHp = dyBar => {
        if (e.hp < e.maxHp && e.hp > 0) {
          g.fillStyle = '#2b1a17'; g.fillRect(x - 8, y - dyBar - 1, 16, 4);
          g.fillStyle = '#5b2a2a'; g.fillRect(x - 7, y - dyBar, 14, 2);
          g.fillStyle = '#e8684a'; g.fillRect(x - 7, y - dyBar, Math.max(1, Math.round(14 * e.hp / e.maxHp)), 2);
        }
      };
      if (e.type === 'kepiting') { shadow(x, y, 9); sprite(Sprites.kepiting[Math.floor(e.langkah * 1.4) % 2], x + (e.state === 'siap' ? Math.round(Math.sin(time * 60)) : 0), y + 1, false, putih); drawHp(19); return; }
      if (e.type === 'arca') {
        const tint = putih ? '#ffffff' : e.state === 'siap' && Math.sin(time * 40) > 0 ? '#ffe9a8' : null;
        const perisai = () => { const [px, py, w] = { down: [x - 1, y - 13, 9], up: [x - 8, y - 13, 9], left: [x - 10, y - 14, 5], right: [x + 5, y - 14, 5] }[e.dir]; g.fillStyle = '#2b1a17'; g.fillRect(px - 1, py - 1, w + 2, 13); g.fillStyle = '#c9952f'; g.fillRect(px, py, w, 11); g.fillStyle = '#7a2f2a'; g.fillRect(px + 1, py + 2, w - 2, 7); g.fillStyle = '#ffd766'; g.fillRect(px + (w >> 1), py + 4, 1, 3); };
        const angkat = !['ayun', 'lelah'].includes(e.state);
        if (angkat && e.dir === 'up') perisai();
        drawPerson(Sprites.chars.arca, x, y + (e.state === 'lelah' ? 1 : 0), e.dir, e.gerak ? Math.floor(e.langkah) % 4 : 0, tint);
        if (angkat && e.dir !== 'up') perisai();
        if (e.state === 'ayun') { const [ax, ay] = ARAH[e.dir], a = Math.atan2(ay, ax); for (let i = -4; i <= 4; i++) { g.fillStyle = '#ffe9a8'; g.fillRect(Math.round(x + Math.cos(a + i * 0.2) * 19) - 1, Math.round(y - 8 + Math.sin(a + i * 0.2) * 19) - 1, 3, 3); } }
        if (e.state === 'lelah') for (let i = 0; i < 2; i++) { const a = time * 5 + i * 3.1; g.fillStyle = '#ffe08a'; g.fillRect(Math.round(x + Math.cos(a) * 7), Math.round(y - 23 + Math.sin(a) * 2), 2, 2); }
        drawHp(24);
        return;
      }
      if (e.type === 'lutung') {
        shadow(x, y, 7);
        sprite(Sprites.lutung[e.state === 'siap' ? 1 : e.gerak ? Math.floor(e.langkah) % 2 : 0], x + (e.state === 'siap' ? Math.round(Math.sin(time * 60)) : 0), y + 1, e.left, putih);
        if (e.state === 'siap') { g.fillStyle = '#2b1a17'; g.fillRect(x - 3, y - 31, 7, 7); g.fillStyle = '#a3a8aa'; g.fillRect(x - 2, y - 30, 5, 5); }
        drawHp(24);
        return;
      }
      if (e.type === 'banaspati') { shadow(x, y, 8); sprite(Sprites.banaspati[Math.floor(time * 9) % 2], x + (e.state === 'siap' ? Math.round(Math.sin(time * 60) * 1.5) : 0), y - 2 + Math.round(Math.sin(time * 4 + e.a) * 2), e.left, putih || e.state === 'siap' && Math.sin(time * 36) > 0.5); drawHp(24); return; }
      if (e.type === 'awak') {
        const tint = putih ? '#ffffff' : e.state === 'siap' && Math.sin(time * 40) > 0 ? '#dfe6ea' : null;
        const getar = e.state === 'bangkit' ? Math.sin(time * 70) : 0;
        drawPerson(Sprites.chars.awak, x + getar, y, e.dir, e.gerak ? Math.floor(e.langkah) % 4 : 0, tint);
        if (e.state === 'ayun') { const a = Math.atan2(player.y - e.y, player.x - e.x); for (let i = -4; i <= 4; i++) { g.fillStyle = '#dfe6ea'; g.fillRect(Math.round(x + Math.cos(a + i * 0.2) * 17) - 1, Math.round(y - 8 + Math.sin(a + i * 0.2) * 17) - 1, 3, 3); } }
        drawHp(24);
        return;
      }
      if (e.type === 'silumanIkan' || e.type === 'celuluk' || e.type === 'bajangLaut' || e.type === 'bayangKala') { shadow(x, y, 8); sprite(Sprites[e.type][Math.floor((e.langkah || time * 6)) % 2], x + (e.state === 'siap' ? Math.round(Math.sin(time * 60)) : 0), y + 1, e.left, putih || (e.state === 'siap' && Math.sin(time * 36) > 0.5)); drawHp(24); return; }
      if (e.type === 'tuyul') {
        shadow(x, y, 5);
        sprite(Sprites.tuyul[e.gerak ? Math.floor(time * (e.state === 'santai' ? 6 : 12)) % 4 : 0], x, y, e.left, putih);
        if (e.bawa) g.drawImage(Sprites.koin, x - 4, y - 25);
        drawHp(20);
      } else {
        shadow(x, y, 7);
        const getar = e.state === 'siap' ? Math.round(Math.sin(time * 60)) : 0;
        sprite(Sprites.leak[Math.floor(time * 7) % 2], x + getar, y - 5 + Math.round(Math.sin(time * 3 + e.a) * 2), e.left, putih);
        if (e.state === 'siap') flame(x, y - 14, 0);
        drawHp(27);
      }
    } });
    if (bos) list.push({ y: bos.y, f: () => map.bos.modul.draw(g, bos, time, api) });
    if (mode !== 'cerita' || videoAktif || Pembuka.ADEGAN[adegan].tokoh) list.push({ y: player.y, f: () => {
      // Bayangan gerakan guling
      for (const b of bayangGuling) {
        g.globalAlpha = b.t * 2.2;
        g.drawImage(Sprites.warnai(Sprites.chars.jaka[b.dir][1], '#f2c55c'), Math.round(b.x) - 8, Math.round(b.y) - 20);
      }
      g.globalAlpha = 1;
      if (mode === 'kalah') {
        const x = Math.round(player.x), y = Math.round(player.y);
        shadow(x, y, 9); g.save(); g.translate(x, y - 6); g.rotate(Math.PI / 2); g.drawImage(Sprites.chars.jaka.down[0], -8, -10); g.restore(); return;
      }
      if (player.guling <= 0 && player.kebal > 0 && Math.floor(time * 16) % 2) return;
      // Aura pengisian Tebasan Pamor
      if (tahanSerang && player.tahan > 0.14) {
        const r = player.siapPamor ? 14 + Math.sin(time * 18) * 2 : 16 - Math.min(1, player.tahan / 0.42) * 8;
        const n = player.siapPamor ? 6 : 3;
        g.fillStyle = player.siapPamor ? warnaGolok() : '#ffe08a';
        for (let i = 0; i < n; i++) { const a = time * (player.siapPamor ? 9 : 5) + i * 6.28 / n; g.fillRect(Math.round(player.x + Math.cos(a) * r) - 1, Math.round(player.y - 8 + Math.sin(a) * r * 0.7) - 1, 2, 2); }
      }
      if (player.tebas > 0 && player.dir === 'up') drawGolok();
      const tint = player.guling > 0 ? '#ffe9a8' : null;
      drawPerson(Sprites.chars.jaka, player.x, player.y - (player.guling > 0 ? 3 : 0), player.dir, player.tebas > 0 ? 1 : player.moving ? Math.floor(player.walk) % 4 : 0, tint);
      if (player.tebas > 0 && player.dir !== 'up') drawGolok();
    } });
    list.sort((a, b) => a.y - b.y).forEach(o => o.f());

    if (map === Desa) for (const s of smoke) {
      g.fillStyle = `rgba(225,215,205,${0.4 * (1 - s.a / 2.6)})`;
      const z = 3 + Math.floor(s.a * 2);
      g.fillRect(Math.round(s.x), Math.round(s.y), z, z);
    }
    if (map === Hutan) { g.fillStyle = 'rgba(16,24,58,.2)'; g.fillRect(cx, cy, vw, vh); }
    if (map.lampu) drawGelap(cx, cy);
    drawCahaya(cx, cy);
    if (map.gambarAtas) map.gambarAtas(g, time);
    if (bos && map.bos.modul.drawJatuh) map.bos.modul.drawJatuh(g, bos, time);

    if (mode === 'cerita' && !videoAktif) Pembuka.gambar(g, Pembuka.ADEGAN[adegan], umurAdegan, time);

    for (const f of fires) {
      const x = Math.round(f.x), y = Math.round(f.y), k = Math.floor(time * 14) % 2;
      if (f.batu) { g.fillStyle = '#2b1a17'; g.fillRect(x - 4, y - 3, 8, 6); g.fillRect(x - 3, y - 4, 6, 8); g.fillStyle = '#a3a8aa'; g.fillRect(x - 3, y - 3, 6, 6); g.fillStyle = '#73797f'; g.fillRect(x - 2, y + 1, 5, 2); continue; }
      if (f.air) { g.fillStyle = '#1b5a70'; g.fillRect(x - 5 - k, y - 4, 10 + k * 2, 8); g.fillStyle = '#5bd2e6'; g.fillRect(x - 3, y - 3, 6, 6); g.fillStyle = '#e6ffff'; g.fillRect(x - 2, y - 2, 3, 2); continue; }
      for (let i = 3; i > 0; i--) { g.fillStyle = i > 1 ? '#a8361a' : '#e2581f'; g.fillRect(Math.round(f.x - f.vx * i * 0.045) - 3 + i, Math.round(f.y - f.vy * i * 0.045) - 3 + i, 7 - i * 2, 7 - i * 2); }
      g.fillStyle = '#e2581f'; g.fillRect(x - 4 - k, y - 3, 9 + k * 2, 7); g.fillRect(x - 3, y - 4 - k, 7, 9 + k * 2);
      g.fillStyle = '#ffb03b'; g.fillRect(x - 2, y - 2, 5, 5); g.fillStyle = '#fff0b0'; g.fillRect(x - 1, y - 1, 3, 3);
    }
    for (const p of puffs) { g.fillStyle = p.warna; const z = p.t > 0.25 ? 3 : 2; g.fillRect(Math.round(p.x), Math.round(p.y), z, z); }

    // Angka damage & popup melayang
    g.font = 'bold 7px monospace'; g.textAlign = 'center';
    for (const p of pops) {
      g.globalAlpha = Math.min(1, p.t * 2.4);
      g.fillStyle = '#2b1a17'; g.fillText(p.teks, Math.round(p.x) + 1, Math.round(p.y) + 1);
      g.fillStyle = p.warna; g.fillText(p.teks, Math.round(p.x), Math.round(p.y));
    }
    g.globalAlpha = 1; g.textAlign = 'left';

    // Partikel suasana: bara api di kawah, kunang-kunang di malam, daun gugur di siang
    for (const l of melayang) {
      const x = cx + (((l.x - cx) % vw) + vw) % vw, y = cy + (((l.y - cy) % vh) + vh) % vh;
      if (map.id === 'kawah') {
        const a = 0.5 + 0.5 * Math.sin(time * 4 + l.s * 3);
        g.fillStyle = `rgba(255,160,50,${a * 0.8})`; g.fillRect(Math.round(x), Math.round(y), 2, 2);
      } else if (map.malam) {
        const a = Math.sin(time * 2 + l.s * 4);
        if (a > 0) { g.fillStyle = `rgba(230,240,130,${a * 0.25})`; g.fillRect(Math.round(x) - 1, Math.round(y) - 1, 3, 3); g.fillStyle = `rgba(250,250,190,${a})`; g.fillRect(Math.round(x), Math.round(y), 1, 1); }
      } else { g.fillStyle = l.s > 3 ? '#d9a441' : '#a8c25a'; g.fillRect(Math.round(x), Math.round(y), 2, 1); }
    }

    // Tanda "bisa diajak bicara"
    const t = mode === 'main' && nearest();
    if (t) {
      const x = Math.round(t.id ? t.x : player.x), y = Math.round((t.id ? t.y : player.y) - 34 + Math.sin(time * 5));
      g.fillStyle = '#2b1a17'; g.fillRect(x - 6, y - 5, 13, 11); g.fillRect(x - 1, y + 6, 3, 2);
      g.fillStyle = '#f6e7c1'; g.fillRect(x - 5, y - 4, 11, 9);
      g.fillStyle = '#7a2f2a'; if (layarSentuh()) for (const i of [-3, 0, 3]) g.fillRect(x + i, y, 1, 1); else { g.fillRect(x - 2, y - 2, 1, 5); g.fillRect(x - 1, y - 2, 3, 1); g.fillRect(x - 1, y, 2, 1); g.fillRect(x - 1, y + 2, 3, 1); }
    }

    renderHud();
  }

  let prev = performance.now();
  function loop(now) {
    const dt = Math.max(0, Math.min(0.05, (now - prev) / 1000)); prev = now; // bingkai pertama bisa bernilai minus
    update(dt); render();
    if ((miniT += dt) >= 0.12) { miniT = 0; segarkanMinimap(); }
    if (audio && !bisu && audio.state === 'running' && mode !== 'judul' && !videoAktif) {
      if (setelan.volMusik > 0.001) Musik.update(audio, musik, mode === 'tamat' || (!arena && (S.quest === 8 || S.quest === 26 || (S.quest === 27 && !S.bab5) || S.quest >= 51) && map === Desa) ? 'tamat' : bosAktif() ? (map === Istana ? 'durgasana' : map === MulutKala ? 'kala' : 'bos') : map.id);
      if (setelan.volSfx > 0.001 && mode === 'main' && !bosAktif()) Musik.ambience(audio, sfx, map.id, player, dt);
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  let langsung = null;
  try { langsung = sessionStorage.getItem(LANGSUNG); sessionStorage.removeItem(LANGSUNG); } catch { /* tampilkan judul saja */ }
  const terakhir = langsung && Simpanan.baca(0);
  if (terakhir) mulaiMain(terakhir); else menu.judul();

  // Untuk uji coba lewat konsol browser
  window.WANAGIRI = {
    S, player, api, lempar, guling, serangPamor, jurnal, kontrol, akhirBab,
    get bos() { return bos; }, get hamparan() { return hamparan; }, blocked, nearest, masuk,
    get mode() { return mode; }, get map() { return map; }, get enemies() { return enemies; },
    get fires() { return fires; }, get items() { return items; }, get arena() { return arena; },
    step: dt => { update(dt); render(); },
  };
})();
