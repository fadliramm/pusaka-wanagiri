// Pelataran Seribu Candi: di antara ratusan arca, tiga di antaranya adalah orang yang masih hidup.
const Pelataran = (() => {
  const T = Peta.T, W = 48, H = 46, PX = W * T, PY = H * T;
  const grid = () => Peta.grid(W, H), fill = Peta.fill;
  const path = grid(), water = grid(), brick = grid(), sawah = grid(), bridge = grid(), solid = grid();
  fill(path, 0, 37, 24, 38); fill(path, 23, 12, 24, 38); fill(path, 7, 17, 41, 18); fill(path, 24, 30, 38, 31);
  fill(brick, 19, 7, 28, 12);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (y <= 4 || y >= 43 || x >= 46 || (x <= 1 && y !== 37 && y !== 38)) solid[y][x] = 1;

  const objects = [], walls = [], lampu = [], put = Peta.placer(objects, walls);
  const r = Sprites.rng(1000);
  for (let x = 10; x < PX; x += 40) { put('candiKecil', x, 74 + r() * 4, null); put('candiKecil', x, PY + 6, null); }
  for (let y = 116; y < PY; y += 44) { if (y < 560 || y > 640) put('candiKecil', 16, y, null); put('candiKecil', PX - 14, y, null); }
  for (const [x, y] of [[92, 170], [150, 170], [208, 170], [560, 170], [618, 170], [676, 170], [92, 350], [150, 350], [208, 350], [266, 350], [500, 350], [558, 350], [616, 350], [674, 350], [92, 440], [150, 440], [208, 440], [266, 440],
    [92, 520], [208, 520], [266, 520], [500, 570], [558, 570], [616, 570], [674, 570], [500, 650], [616, 650], [150, 670], [266, 670], [208, 670]]) put('candiKecil', x, y, [34, 12]);
  for (const [x, y] of [[300, 206], [468, 206], [340, 330], [428, 330], [340, 460], [428, 460], [340, 580], [430, 580], [90, 320], [230, 320], [540, 320], [690, 320], [450, 540], [600, 520], [120, 580], [230, 580]]) { put('obor', x, y, [6, 4]); lampu.push({ x, y: y - 20, r: 50 }); }

  // ---------- ARCA BERJAJAR ----------
  // hidup = orang yang disihir. Matanya sesekali meneteskan air mata.
  const KELOMPOK = [[[96, 254], [136, 254], [176, 254], [216, 254], 2], [[552, 254], [592, 254], [632, 254], [672, 254], 0], [[456, 472], [496, 472], [536, 472], [576, 472], 3]];
  const TERIMA = ['Aku... bisa bergerak! Kukira aku akan berdiri di sini selamanya.', 'Sudah berapa malam aku menghitung bintang? Terima kasih, Nak!', 'Air mataku ternyata ada gunanya. Aku pulang dulu, anakku menunggu!'];
  const arca = [];
  KELOMPOK.forEach((k, kel) => k.slice(0, 4).forEach(([x, y], i) => {
    const hidup = k[4] === i;
    arca.push({ x, y, kel, hidup, ada: true, p: Peta.penghalang(objects, walls, put((i + kel) % 2 ? 'arcaA' : 'arcaB', x, y, [12, 6])) });
  }));
  const bebas = s => [0, 1, 2].filter(i => s.peti['warga' + i]).length;

  const jonggrangNpc = { id: 'jonggrangBatu', name: 'Roro Jonggrang', x: 384, y: 150, dir: 'down', muncul: s => s.quest !== 26, bicara(s) {
      if (s.quest < 23) return { lines: ['Arca seorang putri. Wajahnya begitu halus, seolah ia hanya sedang menahan napas.'] };
      if (s.quest === 23 && bebas(s) < 3) return { lines: s.jonggrang ? [`Baru ${bebas(s)} dari tiga orang yang kau bebaskan. Carilah arca yang menangis.`] : [
        'Jangan takut, Jaka. Hanya suaraku yang tersisa di batu ini.', 'Dahulu Bandung Bondowoso kuminta membangun seribu candi dalam semalam. Kugagalkan dengan fajar palsu, dan ia mengutukku menjadi arca ke-1000.', 'Ki Durgasana mencuri ilmu kutukan itu. Tiga warga kota telah ia jadikan arca di pelataran ini.',
        'Bebaskan mereka, dan ilmunya akan melemah. Lihatlah baik-baik: batu tidak bisa menangis, tapi mereka bisa.', 'Jangan salah sentuh. Arca yang lain adalah prajurit, dan mereka tidak suka dibangunkan.'], after() { s.jonggrang = true; } };
      if (s.quest === 23 || s.quest === 24) return {
        lines: ['Kau membebaskan ketiganya. Lihat, asap ungu di atas istana menipis.', 'Dengarkan mantra ini, dan ucapkan di depan gerbang: "Yang dibangun dengan dusta, runtuh oleh kejujuran."', 'Jaka menerima Mantra Jonggrang!',
          'Satu pesan lagi. Durgasana pandai membuat tiruan dirinya, tapi bayangan tak bisa ditiru. Yang tak berbayang bukanlah dia.', 'Dan ilmunya sendiri adalah kelemahannya. Kembalikan apa yang ia lemparkan kepadamu.'],
        after() { s.quest = 25; },
      };
      if (s.quest === 25) return { lines: ['Ucapkan mantranya di gerbang istana. Ingat: yang asli punya bayangan, dan ilmunya bisa kau tebas kembali.'] };
      return { lines: ['Aku bisa merasakan angin di wajahku lagi. Seribu tahun, Jaka. Seribu tahun!', 'Kini arca ke-1000 adalah Durgasana sendiri. Rasanya... adil.'] };
    } };
  const npcs = [jonggrangNpc];

  const spots = [
    { name: 'Alas Arca', x: 384, y: 150, range: 26, lewati: s => s.quest !== 26, bicara: () => ({ lines: ['Alas arca ke-1000 sudah kosong. Sepasang jejak kaki kecil berjalan menuju Wanagiri.'] }) },
    ...arca.map(a => ({ name: 'Arca', x: a.x, y: a.y + 1, range: 21, lewati: s => !a.ada || (a.hidup && s.peti['warga' + a.kel]), aksi(s, api) {
      if (s.quest !== 23 || !s.jonggrang) return false;
      if (a.hidup) return false;
      a.ada = false; a.p.atur(false); api.bunyi('raung'); api.guncang(0.2); api.pesan('Salah! Arca itu prajurit yang tertidur!');
      api.panggil({ type: 'arca', x: a.x, y: a.y, bangun: true }); return true;
    }, bicara(s) {
      if (s.quest !== 23 || !s.jonggrang) return { lines: ['Arca batu dengan wajah yang sangat hidup. Jaka merasa sedang diperhatikan.'] };
      return { lines: ['Jaka menyeka air mata di pipi arca itu. Batunya retak, lalu luruh seperti debu!', TERIMA[a.kel], ...(bebas(s) === 2 ? ['Ketiga warga sudah bebas. Kembalilah kepada Roro Jonggrang.'] : [])],
        after() { s.peti['warga' + a.kel] = true; if (bebas(s) === 3) s.quest = 24; segarkan(s); } };
    } })),
  ];
  const harta = Peta.harta(put, spots, [
    { jenis: 'wayang', id: 'wayang2', x: 660, y: 480 }, { jenis: 'peti', id: 'pelA', x: 150, y: 480, koin: 40 }, { jenis: 'peti', id: 'pelB', x: 700, y: 620, barang: 'sate', n: 1 }, { jenis: 'pisang', id: 'pel1', x: 90, y: 620 },
  ]);
  let cerita = 0, sudah = {};
  function segarkan(s) {
    cerita = s.quest; sudah = s.peti;
    for (const a of arca) { a.ada = true; a.p.atur(!(a.hidup && s.peti['warga' + a.kel])); }
  }

  const petak = { W, H, path, water, brick, sawah, bridge };
  return {
    id: 'pelataran', nama: 'Pelataran Seribu Candi', T, W, H, PX, PY, solid, walls, objects, npcs, spots, harta, lampu, malam: true, gelap: 'rgba(30,20,58,.5)', terang: 96, arca,
    chickens: [], sparkles: [], desaAsal: 'kotaraja', tenang: s => s.quest >= 26,
    enemies: [{ type: 'arca', x: 300, y: 610 }, { type: 'leak', x: 384, y: 400 }, { type: 'arca', x: 300, y: 296 }, { type: 'arca', x: 500, y: 296 }, { type: 'banaspati', x: 560, y: 510 }, { type: 'leak', x: 620, y: 420 }, { type: 'arca', x: 180, y: 390 }],
    start: { x: 30, y: 612, dir: 'right' }, keluar: p => p.x < 8 ? 'kotaraja' : null,
    saatMasuk(s) { segarkan(s); jonggrangNpc.id = s.quest >= 26 ? 'jonggrang' : 'jonggrangBatu'; },
    drawGround: () => Peta.ground(petak, 'hutan'),
    gambarAtas(g, time) {
      if (cerita !== 23) return;
      for (const a of arca) if (a.hidup && !sudah['warga' + a.kel]) {
        const f = (time * 0.45 + a.kel * 0.3) % 1;       // setetes air mata, lalu jeda
        if (f < 0.55) { const k = f / 0.55; g.fillStyle = '#8fd8ff'; g.fillRect(a.x - 3, Math.round(a.y - 12 + k * 10), 2, 3); if (k < 0.25) { g.fillStyle = '#e8f8ff'; g.fillRect(a.x - 3, a.y - 13, 2, 1); } }
      }
    },
  };
})();
