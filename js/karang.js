// Karang Segara: desa nelayan di pesisir.
const Karang = (() => {
  const T = Peta.T, W = 48, H = 36, PX = W * T, PY = H * T;
  const grid = () => Peta.grid(W, H), fill = Peta.fill;
  const path = grid(), water = grid(), brick = grid(), sawah = grid(), bridge = grid(), solid = grid();

  fill(path, 3, 14, 47, 15);                              // jalan utama
  fill(path, 22, 15, 23, 25);                             // ke dermaga
  fill(path, 16, 13, 16, 14); fill(path, 30, 13, 30, 14);
  fill(path, 38, 15, 38, 23); fill(path, 8, 15, 8, 18); fill(path, 8, 22, 8, 23); fill(path, 8, 23, 22, 23);
  for (let x = 0; x < W; x++) fill(water, x, 26 + Math.round(Math.sin(x / 5) * 0.8), x, H - 1);
  fill(bridge, 22, 25, 23, 32); fill(bridge, 20, 31, 25, 33);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const edge = y <= 4 || x <= 1 || (x >= 46 && y !== 14 && y !== 15) || y >= H - 1;
    if (edge || (water[y][x] && !bridge[y][x])) solid[y][x] = 1;
  }

  const objects = [], walls = [], put = Peta.placer(objects, walls);
  const rumah = (name, tx, ty) => put(name, tx * T + 40, (ty + 4) * T + 1, [70, 26]);
  rumah('rumahBiru', 14, 9); rumah('rumahJerami', 28, 9); rumah('rumahBiru', 36, 19); rumah('rumahJerami', 6, 18);
  put('pedati', 62, 222, [54, 12]);
  put('lapakLaut', 300, 286, [52, 12]);
  put('papanInap', 456, 222, [6, 4]);
  put('sumur', 424, 290, [26, 12]);
  put('jemuran', 232, 330, [36, 5]); put('jemuran', 520, 330, [36, 5]);
  put('perahu', 130, 408, [44, 10]); put('perahu', 560, 414, [44, 10]);
  put('perahu', 290, 486, null); put('perahu', 460, 520, null); put('perahu', 660, 500, null);
  for (const [x, y] of [[346, 222], [410, 222], [346, 392], [410, 392], [318, 494], [420, 494]]) put('obor', x, y, [6, 4]);
  for (const [x, y] of [[314, 212], [214, 214], [668, 372], [184, 356]]) put('gentong', x, y, [10, 6]);
  for (const [x, y] of [[180, 296], [560, 196], [700, 340], [60, 320], [480, 300], [340, 330], [690, 180], [120, 160], [600, 290], [40, 390]]) put('kelapa', x, y, [10, 6]);
  for (const [x, y] of [[270, 340], [500, 380], [90, 380], [640, 210], [390, 180]]) put('batu', x, y, [12, 6]);
  const r = Sprites.rng(12);
  for (let x = 8; x < PX; x += 24) { put(r() < 0.6 ? 'kelapa' : 'pohonB', x + r() * 6, 58 + r() * 6, null); put(r() < 0.4 ? 'kelapa' : 'pohonB', x + 12, 78 + r() * 5, null); }
  for (let y = 104; y < 410; y += 26) { put('pohonB', 8 + r() * 8, y, null); if (y < 200 || y > 290) put(r() < 0.5 ? 'kelapa' : 'pohonB', PX - 8 + r() * 6, y, null); }

  // Kabut di jalan timur, hilang setelah Jaka membawa lentera.
  const kabut = Peta.penghalang(objects, walls, put('kabut', 734, 262, [34, 44]));
  const patung = [[300, 388], [474, 396], [190, 392]].map(([x, y]) => put('nelayanBatu', x, y, [12, 6]));

  const npcs = [
    { id: 'kusir2', name: 'Pak Kusir', x: 104, y: 216, dir: 'down', bicara: s => Layanan.pedati(s, 'karang') },
    { id: 'nara', name: 'Pak Nara', x: 264, y: 222, dir: 'down', muncul: s => s.quest !== 26, bicara(s) {
      if (s.quest >= 27) return { lines: ['Sejak pulang dari Wanagiri, semua nelayan bercerita bahwa mereka bersalaman dengan Buto Ijo. Padahal cuma aku yang berani!'] };
      if (s.quest <= 10) return {
        lines: ['Kau datang dari Wanagiri? Selamat datang di Karang Segara... walau desa ini sedang berduka.', 'Seorang dukun berjubah hitam datang membawa batu bercahaya. Malam itu juga, kapal batu muncul dari kabut di timur.',
          'Tiap nelayan yang mendekatinya pulang sebagai patung. Lihatlah mereka di pantai.', 'Mak Rubayah tahu asal-usul kapal itu. Rumahnya di tepi pantai timur.'],
        after() { s.quest = 11; },
      };
      if (s.quest === 11) return { lines: ['Temuilah Mak Rubayah di tepi pantai timur. Bicaralah pelan-pelan, hatinya sedang sedih.'] };
      if (s.quest < 14) return { lines: ['Kapal batu itu ada di balik hutan bakau. Hati-hati dengan kepiting dan awak kapalnya.'] };
      return { lines: ['Nelayan kami sudah kembali! Karang Segara berutang budi kepadamu, Jaka.', 'Dukun itu kabur ke arah gunung. Kudengar ia menuju Argasari.'] };
    } },
    { id: 'rubayah', name: 'Mak Rubayah', x: 636, y: 386, dir: 'down', muncul: s => s.quest !== 26, bicara(s) {
      if (s.quest >= 27) return { lines: ['Lentera itu Mak nyalakan lagi, Nak. Bukan untuk memanggil Malin pulang, tapi supaya kapal lain tidak tersesat.'] };
      if (s.quest < 11) return { lines: ['Laut mengambil, laut mengembalikan... Maaf, Nak. Bicaralah dulu dengan Pak Nara.'] };
      if (s.quest === 11) return {
        lines: ['Kau bertanya soal kapal batu itu? Nakhodanya... anakku sendiri. Malin.', 'Ia merantau, menjadi kaya, lalu malu mengakuiku. Dalam amarah aku berdoa, dan ia menjadi batu.', 'Tiap malam aku menyesal. Kini seseorang membangunkannya dengan batu ajaib, tapi hatinya masih membatu.',
          'Bawalah lentera ini. Dulu kunyalakan tiap malam supaya Malin menemukan jalan pulang.', 'Jaka menerima Lentera Ibu! Kabut di jalan timur kini bisa ditembus.', 'Kalau kau bertemu dengannya, katakan... ibunya sudah lama memaafkannya.'],
        after() { s.quest = 12; s.lentera = true; kabut.atur(false); },
      };
      if (s.quest === 12) return { lines: ['Ikuti jalan ke timur, lalu seberangi hutan bakau. Semoga cahaya lentera itu melindungimu.'] };
      if (s.quest === 13) return {
        lines: ['Kabut di laut menghilang... Kau bertemu dengannya?', 'Jaka: "Ia minta maaf, Mak. Ia bilang, lentera itu selalu terlihat dari laut."', '...Terima kasih, Nak. Malam ini akan kunyalakan lentera sekali lagi. Bukan untuk memanggil, tapi untuk melepas.', 'Lihat, para nelayan bergerak! Kutukannya sudah hilang!'],
        after() { s.quest = 14; segarkan(s); },
      };
      return { lines: ['Ombak malam ini tenang sekali. Seperti waktu Malin masih kecil.'] };
    } },
    { id: 'sari', name: 'Uni Sari', x: 300, y: 272, dir: 'down', range: 36, bicara: () => ({
      lines: ['Ikan bakar, kelapa muda, semuanya segar! Silakan, Jaka.'], senyap: true,
      after(api) { api.tas.bukaToko('Lapak Uni Sari', ['ikan', 'kelapa', 'nasi', 'jamu'], ['jimat', 'tas']); },
    }) },
    { id: 'uda', name: 'Uda Rantau', x: 510, y: 222, dir: 'down', bicara: s => Layanan.penginapan(s, 'Penginapan Uda Rantau', 'Capek setelah perjalanan jauh? Suara ombak di sini membuat tidur nyenyak.') },
    { id: 'buyung', name: 'Buyung', x: 436, y: 386, dir: 'down', bicara(s) {
      if (s.asah) return { lines: ['Golokmu berkilau sekali! Kelak aku mau berpetualang juga.'] };
      if (s.mutiara >= 3) return {
        lines: ['Wah, tiga mutiara! Kakek, lihat!', 'Kakekku menggosok golokmu dengan bubuk mutiara. Tajamnya bukan main!', 'Kekuatan golok Jaka bertambah satu!'],
        after() { s.asah = true; },
      };
      return { lines: ['Kakekku bisa menajamkan golok dengan bubuk mutiara!', `Tapi kerang mutiaranya ada di hutan bakau. Kami butuh tiga. ${s.mutiara ? `Kau sudah punya ${s.mutiara}.` : 'Kau mau mencarinya?'}`] };
    } },
  ];

  const spots = [
    { name: 'Sumur Desa', x: 424, y: 290, range: 24, bicara: s => s.nyawa < s.maks
      ? { lines: ['Jaka meminum air sumur yang sejuk. Tenaganya pulih sepenuhnya!'], after() { s.nyawa = s.maks; } }
      : { lines: ['Aneh, airnya tawar walau sedekat ini dengan laut.'] } },
    { name: 'Kabut Tebal', x: 720, y: 240, range: 28, lewati: s => s.quest >= 12, bicara: () => ({ lines: ['Kabutnya begitu tebal sampai tangan sendiri tak terlihat. Jaka butuh cahaya khusus untuk menembusnya.'] }) },
    ...patung.map((o, i) => ({ name: 'Nelayan', x: o.x + 9, y: o.base + 1, range: 22, bicara: s => ({ lines: s.quest >= 14
      ? [['Badanku pegal sekali! Rasanya seperti tidur setahun.', 'Terakhir kuingat, ada cahaya dari kapal itu... lalu gelap.', 'Terima kasih! Besok kami bisa melaut lagi.'][i]]
      : ['Seorang nelayan yang menjadi batu. Wajahnya tampak terkejut.'] }) })),
  ];
  const harta = Peta.harta(put, spots, [
    { jenis: 'pisang', id: 'karang1', x: 560, y: 262 }, { jenis: 'peti', id: 'karangA', x: 368, y: 520, koin: 12 },
  ]);

  function segarkan(s) {
    kabut.atur(s.quest < 12);
    for (const o of patung) o.img = s.quest >= 14 ? Sprites.chars.petani.down[0] : Sprites.obj.nelayanBatu;
  }

  const petak = { W, H, path, water, brick, sawah, bridge };
  return {
    id: 'karang', nama: 'Karang Segara', T, W, H, PX, PY, solid, walls, objects, npcs, spots, harta,
    chickens: [[200, 262], [600, 262]].map(([x, y]) => ({ x, y, hx: x, hy: y })),
    enemies: [], sparkles: Peta.kilau(petak, 150, r), desaAsal: 'karang', inap: { x: 488, y: 236, dir: 'down' },
    start: { x: 112, y: 244, dir: 'right' }, dari: { bakau: { x: 742, y: 252, dir: 'left' } },
    keluar: p => p.x > PX - 8 ? 'bakau' : null,
    saatMasuk(s) { if (s.quest === 9) s.quest = 10; segarkan(s); },
    drawGround: () => Peta.ground(petak, 'pantai', R => { Peta.papan(R, 22, 25, 23, 32); Peta.papan(R, 20, 31, 25, 33); }),
  };
})();
