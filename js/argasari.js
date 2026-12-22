// Argasari: desa penenun dan kebun teh di kaki gunung.
const Argasari = (() => {
  const T = Peta.T, W = 46, H = 38, PX = W * T, PY = H * T;
  const grid = () => Peta.grid(W, H), fill = Peta.fill;
  const path = grid(), water = grid(), brick = grid(), sawah = grid(), bridge = grid(), solid = grid();

  fill(path, 22, 0, 23, 32);                              // dari gerbang gunung ke selatan
  fill(path, 3, 22, 40, 23);                              // jalan utama
  fill(path, 8, 19, 8, 22); fill(path, 32, 19, 32, 22); fill(path, 38, 19, 38, 22);
  fill(path, 23, 31, 34, 32); fill(path, 38, 12, 38, 19);
  fill(brick, 19, 20, 26, 25);
  fill(water, 36, 8, 41, 11);                             // pemandian air panas
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const edge = (y <= 4 && x !== 22 && x !== 23) || x <= 1 || x >= 44 || y >= 35;
    if (edge || water[y][x]) solid[y][x] = 1;
  }

  const objects = [], walls = [], put = Peta.placer(objects, walls);
  const rumah = (name, tx, ty) => put(name, tx * T + 40, (ty + 4) * T + 1, [70, 26]);
  rumah('rumahCokelat', 6, 15); rumah('rumahMerah', 30, 15); rumah('rumahCokelat', 36, 15); rumah('rumahMerah', 32, 27);
  put('pedati', 62, 346, [54, 12]);
  put('lapak', 256, 342, [52, 12]);
  put('papanInap', 566, 316, [6, 4]);
  put('sumur', 334, 402, [26, 12]);
  for (const [x, y] of [[336, 96], [400, 96], [306, 322], [430, 322], [306, 418], [430, 418], [566, 206], [664, 206]]) put('obor', x, y, [6, 4]);
  for (const [x, y] of [[186, 306], [482, 306], [606, 500], [500, 500]]) put('gentong', x, y, [10, 6]);
  for (const [x, y] of [[250, 190], [180, 160], [90, 180], [290, 250], [450, 150], [500, 200], [60, 250], [460, 250], [680, 330], [640, 420], [690, 480], [400, 540], [300, 540]]) put('pinus', x, y, [10, 6]);
  for (const [x, y] of [[130, 220], [440, 220], [690, 390], [470, 460]]) put('batu', x, y, [12, 6]);
  for (let y = 452; y < 550; y += 32) for (let x = 60; x < 260; x += 44) put('teh', x, y, [34, 6]);
  const r = Sprites.rng(71);
  for (let x = 8; x < PX; x += 22) { if (Math.abs(x - 368) < 38) continue; put('pinus', x + r() * 6, 60 + r() * 6, null); put('pinus', x + 11, 80 + r() * 4, null); }
  for (let y = 104; y < PY; y += 26) { put('pinus', 10 + r() * 8, y, null); put('pinus', PX - 10 - r() * 8, y, null); }
  for (let x = 20; x < PX; x += 24) put('pinus', x + r() * 6, PY - 2 + r() * 8, null);

  const npcs = [
    { id: 'kusir3', name: 'Pak Kusir', x: 104, y: 340, dir: 'down', bicara: s => Layanan.pedati(s, 'argasari') },
    { id: 'arga', name: 'Ki Arga', x: 404, y: 346, dir: 'down', bicara(s) {
      if (s.quest >= 26) return { lines: ['Gunung sudah tenang, dan kabar dari Kotaraja pun baik. Di usiaku ini, dua kabar baik sekaligus itu mewah sekali.'] };
      if (s.quest <= 15) return {
        lines: ['Jadi kau Jaka dari Wanagiri. Pak Nara mengirim kabar lewat burung merpati.', 'Tiga malam lalu seorang dukun berjubah hitam naik ke kawah. Sejak itu gunung bergemuruh dan mata air kami menghangat.',
          'Di dalam kawah ada penjaga tua. Orang menyebutnya Sangkuriang.', 'Hanya satu orang yang benar-benar mengenalnya: Dayang Sumbi, penenun di rumah selatan. Temuilah beliau.'],
        after() { s.quest = 16; },
      };
      if (s.quest === 16) return { lines: ['Dayang Sumbi tinggal di rumah selatan. Ikuti jalan setapak dari alun-alun.'] };
      if (s.quest < 20) return { lines: ['Gerbang gunung ada di utara. Di punggung bukit anginnya kencang sekali.', 'Kalau debu mulai beterbangan, berlindunglah tepat di selatan batu tegak. Tunggu sampai anginnya reda.'] };
      if (s.quest === 20) return { lines: ['Gunungnya tenang kembali! Cepat, beri tahu Dayang Sumbi.'] };
      return { lines: ['Merpati dari Wanagiri membawa kabar buruk: altar candi dirampok malam tadi.', 'Orang melihat jubah hitam di jalan menuju Kotaraja. Bersiaplah, Jaka.'] };
    } },
    { id: 'dayang', name: 'Dayang Sumbi', x: 560, y: 514, dir: 'down', muncul: s => s.quest !== 26, bicara(s) {
      if (s.quest >= 27) return { lines: ['Kemarin Sangkuriang turun ke desa untuk pertama kalinya. Ia malu-malu, tapi ia menghabiskan dua piring ubi.'] };
      if (s.quest < 16) return { lines: ['Benang ini kutenun sejak sebelum desa ini ada. Ada perlu apa, Nak? Sapalah dulu Ki Arga di alun-alun.'] };
      if (s.quest === 16) return {
        lines: ['Sangkuriang... sudah lama tak ada yang menyebut nama itu di depanku. Ia putraku.', 'Kami terpisah sejak ia kecil. Saat bertemu lagi, ia tak mengenaliku dan ingin meminangku.', 'Aku takut mengatakan yang sebenarnya. Jadi kuminta sebuah perahu besar, selesai sebelum fajar.',
          'Ia hampir berhasil. Maka kubentangkan kain putih di timur, dan ayam pun berkokok. Fajar palsu.', 'Ia menendang perahunya sampai terbalik, lalu menghilang ke kawah. Sampai kini ia mengira malam itu belum berakhir.',
          'Aku bisa menenun kain itu sekali lagi. Tapi torakku hilang di lereng barat gunung, tempat Tumang biasa menunggu.', 'Tumang itu anjing kami yang paling setia. Carikan torakku, Nak.'],
        after() { s.quest = 17; },
      };
      if (s.quest === 17) return { lines: ['Torakku ada di lereng barat gunung, dekat patung Tumang. Naiklah lewat gerbang utara.'] };
      if (s.quest === 18) return {
        lines: ['Torakku! Tumang masih menjaganya sesudah sekian lama...', 'Dayang Sumbi menenun sepanjang sore. Benangnya berpendar seperti langit pagi.', 'Jaka menerima Kain Fajar! Kini Jaka bisa menahan panas kawah.',
          'Di dalam kawah ada empat tungku tua. Nyalakan semuanya, dan kain ini akan memantulkan cahayanya menjadi fajar.', 'Dulu fajar itu kupakai untuk menipunya. Kali ini, pakailah untuk membangunkannya.'],
        after() { s.quest = 19; s.kain = true; },
      };
      if (s.quest === 19) return { lines: ['Mulut kawah ada di puncak, di bawah perahu yang terbalik. Kain Fajar akan melindungimu dari panasnya.'] };
      if (s.quest === 20) return {
        lines: ['Gemuruhnya berhenti. Kau... kau bertemu dengannya?', 'Jaka: "Ia sudah tahu semuanya. Ia bilang, malamnya sudah selesai, dan ia tidak marah lagi."', '...Bertahun-tahun aku takut pada satu kebenaran. Ternyata ia hanya butuh mendengarnya.', 'Terima kasih, Jaka. Besok aku akan naik ke puncak dan menemuinya. Kali ini di bawah fajar yang sungguhan.'],
        after() { s.quest = 21; },
      };
      return { lines: ['Tiap pagi aku membawakan ubi bakar ke puncak. Kami tak banyak bicara, tapi itu sudah cukup.'] };
    } },
    { id: 'ujang', name: 'Kang Ujang', x: 256, y: 328, dir: 'down', range: 36, bicara: () => ({
      lines: ['Wedang jahe, ubi bakar! Cocok untuk udara dingin begini.'], senyap: true,
      after(api) { api.tas.bukaToko('Lapak Kang Ujang', ['ubi', 'wedang', 'nasi', 'jamu'], ['terompah', 'jimat', 'tas']); },
    }) },
    { id: 'inah', name: 'Bi Inah', x: 540, y: 318, dir: 'down', bicara: s => Layanan.penginapan(s, 'Penginapan Bi Inah', 'Malam di gunung dingin sekali. Masuklah, selimutnya tebal dan tungkunya hangat.') },
    { id: 'lilis', name: 'Neng Lilis', x: 280, y: 440, dir: 'down', bicara(s) {
      if (s.jamuAkar) return { lines: ['Nenek bilang akar gunung membuat orang panjang umur. Kakak sehat, kan?'] };
      if (s.edelweis >= 3) return {
        lines: ['Tiga bunga edelweis! Nenek pasti senang. Ini, beliau titip sesuatu untuk Kakak.', 'Jaka meminum jamu akar gunung. Pahitnya luar biasa!', 'Nyawa Jaka bertambah satu melati!'],
        after() { s.jamuAkar = true; s.maks++; s.nyawa = s.maks; },
      };
      return { lines: ['Nenekku sakit dan rindu melihat bunga edelweis.', `Bunganya tumbuh di lereng gunung. Kami hanya butuh tiga. ${s.edelweis ? `Kakak sudah punya ${s.edelweis}!` : 'Kakak mau mencarikannya?'}`] };
    } },
  ];

  const spots = [
    { name: 'Sumur Alun-alun', x: 334, y: 402, range: 24, bicara: s => s.nyawa < s.maks
      ? { lines: ['Jaka meminum air gunung yang dingin. Tenaganya pulih sepenuhnya!'], after() { s.nyawa = s.maks; } }
      : { lines: ['Air gunung yang dingin dan jernih.'] } },
    { name: 'Pancuran Air Panas', x: 616, y: 200, range: 30, bicara: s => s.nyawa < s.maks
      ? { lines: ['Jaka berendam sebentar. Pegalnya hilang, tenaganya pulih sepenuhnya!'], after() { s.nyawa = s.maks; } }
      : { lines: ['Uapnya hangat dan berbau belerang. Enak untuk berendam.'] } },
    { name: 'Kebun Teh', x: 170, y: 436, range: 22, bicara: () => ({ lines: ['Pucuk teh muda berbaris rapi. Wanginya sampai ke jalan.'] }) },
  ];
  const harta = Peta.harta(put, spots, [
    { jenis: 'pisang', id: 'arga1', x: 440, y: 520 }, { jenis: 'peti', id: 'argaA', x: 96, y: 140, koin: 20 },
  ]);

  const petak = { W, H, path, water, brick, sawah, bridge };
  return {
    id: 'argasari', nama: 'Desa Argasari', T, W, H, PX, PY, solid, walls, objects, npcs, spots, harta,
    chickens: [[200, 390], [480, 380], [660, 370]].map(([x, y]) => ({ x, y, hx: x, hy: y })),
    enemies: [], sparkles: Peta.kilau(petak, 24, r), desaAsal: 'argasari', inap: { x: 518, y: 336, dir: 'down' },
    start: { x: 112, y: 368, dir: 'right' }, dari: { lereng: { x: 368, y: 30, dir: 'down' } },
    keluar: p => p.y < 12 ? 'lereng' : null,
    saatMasuk(s) { if (s.quest === 14) s.quest = 15; },
    drawGround: () => Peta.ground(petak, 'gunung'),
    // uap di atas pemandian
    gambarAtas(g, time) {
      for (let i = 0; i < 9; i++) { const f = (time * 0.25 + i * 0.37) % 1; g.fillStyle = `rgba(240,246,246,${0.3 * (1 - f)})`; const z = 5 + Math.round(f * 7); g.fillRect(Math.round(584 + (i * 47) % 80 + Math.sin(time + i) * 3), Math.round(186 - f * 34 - (i % 3) * 14), z, z); }
    },
  };
})();
