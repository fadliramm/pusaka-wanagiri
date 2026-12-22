// Bab 7 — Desa Sade (Lombok): rumah adat Sasak, lumbung, alat tenun songket, Putri Mandalika & tiga pangeran.
const Sade = (() => {
  const T = Peta.T, W = 48, H = 36, PX = W * T, PY = H * T;
  const grid = () => Peta.grid(W, H), fill = Peta.fill;
  const path = grid(), water = grid(), brick = grid(), sawah = grid(), bridge = grid(), solid = grid();

  fill(path, 22, 0, 23, 26);
  fill(path, 5, 16, 41, 17);
  fill(path, 12, 11, 13, 16);
  fill(path, 35, 11, 36, 16);
  fill(path, 15, 18, 16, 24);
  fill(path, 32, 18, 33, 24);
  fill(brick, 19, 13, 26, 20);

  for (let x = 0; x < W; x++) {
    const tepi = 27 + Math.round(Math.sin(x / 7) * 1.2);
    fill(water, x, tepi, x, H - 1);
  }
  fill(bridge, 22, 26, 23, 30);

  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (water[y][x] && !bridge[y][x]) solid[y][x] = 1;
    if ((y < 4 && (x < 21 || x > 24)) || x < 2 || x >= W - 2) solid[y][x] = 1;
  }

  const objects = [], walls = [], put = Peta.placer(objects, walls);
  put('rumahSasak', 148, 162, [66, 26]);
  put('rumahSasak', 532, 162, [66, 26]);
  put('rumahSasak', 178, 356, [66, 26]);
  put('rumahSasak', 536, 356, [66, 26]);
  put('lumbungSasak', 256, 154, [44, 20]);
  put('lumbungSasak', 626, 242, [44, 20]);
  put('alatTenun', 238, 366, [30, 14]);
  put('lapakLaut', 298, 242, [44, 14]);
  put('papanInap', 506, 368, [12, 8]);
  put('sumur', 432, 294, [24, 12]);
  put('perahuCadik', 148, 494, null);
  put('perahuCadik', 304, 514, null);
  put('perahuCadik', 454, 506, null);

  for (const [x, y] of [[336, 98], [400, 98], [312, 218], [428, 218], [332, 424], [404, 424]]) put('obor', x, y, [6, 4]);
  for (const [x, y] of [[92, 212], [278, 198], [456, 188], [678, 188], [76, 316], [682, 316], [92, 404], [648, 404]]) put('kelapa', x, y, [10, 6]);
  for (const [x, y] of [[156, 292], [476, 296], [630, 386]]) put('batuKarang', x, y, [20, 10]);

  const r = Sprites.rng(707);
  for (let x = 10; x < PX; x += 26) {
    if (Math.abs(x - 368) < 42) continue;
    put('kelapa', x + r() * 6, 56 + r() * 6, null);
  }
  for (let y = 104; y < 420; y += 28) {
    put('pohonB', 12 + r() * 6, y, null);
    put('pohonB', PX - 12 - r() * 6, y, null);
  }

  const npcs = [
    { id: 'pelautLombok', name: 'Pak Lalu', x: 112, y: 248, dir: 'down', bicara: s => Layanan.pedati(s, 'sade') },
    { id: 'mandalika', name: 'Putri Mandalika', x: 368, y: 214, dir: 'down', muncul: s => s.quest < 43, bicara(s) {
      if (s.quest <= 40) return {
        lines: [
          'Selamat datang di Desa Sade, Jaka. Langit subuh di sini tampak tenang, tapi negeri ini di ambang perang.',
          'Tiga pangeran — Bima, Rinjani, dan Selaparang — berselisih memperebutkan tanganku. Bila aku memilih satu, rakyat mereka akan saling berperang.',
          'Aku sudah mengambil keputusan: saat laut surut nanti, aku akan menyatu menjadi cahaya laut nyale supaya semua orang mendapat berkah, bukan perang.',
          'Sebelum fajar tiba, tolong temui ketiga pangeran dan kumpulkan 3 Tanda Damai di Bukit Merese di utara, agar amarah mereka tidak menelan pantai ini.',
        ],
        // Tanda Damai bisa saja sudah diambil sebelum tugas ini diberikan.
        after() { s.quest = s.tandaDamai >= 3 ? 42 : 41; },
      };
      if (s.quest === 41) return { lines: ['Ketiga pangeran berdiri di sekitar alun-alun, dan tiga Tanda Damai tersebar di Bukit Merese di utara. Bicaralah pada hati mereka, Jaka.'], after() { if (s.tandaDamai >= 3) s.quest = 42; } };
      if (s.quest === 42) return {
        lines: [
          'Kau sudah membawa ketiga Tanda Damai! Terima kasih, Jaka... sekarang mereka akhirnya mau mendengar.',
          'Tapi sisa amarah peperangan telah menggumpal di Pantai Seger di balik Bukit Merese, berwujud Panglima Ombak.',
          'Ikutilah cahaya nyale saat air surut di Pantai Seger. Aku akan hadir sebagai cahaya di atas karang untuk menuntun langkahmu.',
          'Jaka: "Aku tidak akan membiarkan amarah itu merusak pengorbananmu, Putri."',
        ],
        after() { s.quest = 43; },
      };
      return { lines: ['Ikutilah cahaya nyale di Pantai Seger di utara Bukit Merese.'] };
    } },
    { id: 'pangeranBima', name: 'Pangeran Bima', x: 326, y: 296, dir: 'right', bicara(s) {
      if (s.quest < 41) return { lines: ['Pasukanku sudah bersiap di balik bukit. Tak seorang pun boleh mendahuluiku!'] };
      if (s.quest < 44) return { lines: ['Kalau benar Putri Mandalika memilih kedamaian bagi seluruh Lombok... aku bersedia menurunkan pedangku, asal kedua pangeran lain juga berjanji sama.'] };
      return { lines: ['Ombak amarah kami telah reda. Aku malu pernah hampir mengorbankan rakyat sendiri demi gengsi.'] };
    } },
    { id: 'pangeranRinjani', name: 'Pangeran Rinjani', x: 368, y: 318, dir: 'up', bicara(s) {
      if (s.quest < 41) return { lines: ['Kami bertiga sama-sama mencintai negeri ini, tapi tak ada yang mau mengalah!'] };
      if (s.quest < 44) return { lines: ['Carilah tiga Tanda Damai di Bukit Merese, Jaka. Tunjukkan pada kami bahwa jalan damai masih mungkin ditempuh.'] };
      if (s.quest === 44) return {
        lines: [
          'Gelombang di Pantai Seger akhirnya surut, dan cahaya nyale berpendar keemasan di seluruh teluk!',
          'Kami bertiga telah berjabat tangan dan bersumpah menjaga Lombok bersama-sama, seperti pesan Putri Mandalika.',
          'Jaka: "Putri Mandalika tidak pergi meninggalkan kalian. Ia hadir di setiap fajar dan musim nyale sebagai pengingat damai."',
          'Dari cakrawala timur, cahaya subuh berwarna merah muda keemasan memancar lembut lalu hinggap di telapak tangan Jaka.',
          'Jaka menerima Cahaya Fajar!',
        ],
        after() { s.quest = 45; s.cahayaFajar = true; },
      };
      return { lines: ['Ketiga cahaya Nusantara sudah bersamamu, Jaka! Cepatlah pulang ke Wanagiri — lihat, matahari mulai meredup di seluruh langit!'] };
    } },
    { id: 'pangeranSela', name: 'Pangeran Selaparang', x: 410, y: 296, dir: 'left', bicara(s) {
      if (s.quest < 41) return { lines: ['Selaparang tak pernah mundur! Kecuali sang putri sendiri yang memberi tanda.'] };
      if (s.quest < 44) return { lines: ['Jika amarah kami berubah menjadi Panglima Ombak di Pantai Seger, tolong tenangkan ia, Jaka. Kami menunggumu di sini.'] };
      return { lines: ['Mulai hari ini, setiap musim nyale kami akan merayakan persaudaraan, bukan peperangan.'] };
    } },
    { id: 'inaqSari', name: 'Inaq Sari', x: 298, y: 258, dir: 'down', range: 36, bicara(s) {
      if (!s.songketBerkah && s.songket >= 3) return {
        lines: [
          'Tiga helai kain tenun songket pusaka! Motipnya berkilau terkena cahaya subuh.',
          'Biar kubalut gagang golokmu dengan benang emas songket ini — tebasanmu akan jauh lebih bertenaga!',
          'Kekuatan golok Jaka bertambah satu!',
        ],
        after() { s.songketBerkah = true; },
      };
      return {
        lines: [s.songketBerkah ? 'Silakan beli ikan bakar, nasi, atau jamu sebelum melaut, Jaka!' : `Selamat datang di lapak tenun Inaq Sari! Kalau kau menemukan 3 kain songket yang terbawa angin ke Bukit dan Pantai (${s.songket || 0}/3), bawakan ke sini ya.`],
        senyap: true,
        after(api) { api.tas.bukaToko('Lapak Inaq Sari', ['ikan', 'nasi', 'sate', 'jamu'], ['rompi', 'jimat', 'terompah']); },
      };
    } },
    { id: 'amaqLalu', name: 'Amaq Lalu', x: 536, y: 392, dir: 'down', bicara: s => Layanan.penginapan(s, 'Penginapan Amaq Lalu', 'Angin pantai subuh segar tapi dingin. Istirahatlah dulu di Bale kami.') },
  ];

  const spots = [
    { name: 'Sumur Desa Sade', x: 432, y: 306, range: 24, bicara: s => s.nyawa < s.maks
      ? { lines: ['Jaka meminum air tawar yang sejuk. Tenaganya pulih sepenuhnya!'], after() { s.nyawa = s.maks; } }
      : { lines: ['Air sumur jernih di tengah halaman desa Sasak.'] } },
    { name: 'Alat Tenun Songket', x: 238, y: 374, range: 24, bicara: () => ({ lines: ['Alat tenun kayu Sasak. Benang merah dan emas tersusun rapi menunggu ditenun.'] }) },
  ];

  const harta = Peta.harta(put, spots, [
    { jenis: 'songket', id: 'songket1', x: 642, y: 374 },
    { jenis: 'peti', id: 'sadeA', x: 96, y: 368, koin: 45 },
    { jenis: 'pisang', id: 'sade1', x: 154, y: 398 },
  ]);

  const petak = { W, H, path, water, brick, sawah, bridge };
  return {
    id: 'sade', nama: 'Desa Sade', T, W, H, PX, PY, solid, walls, objects, npcs, spots, harta,
    chickens: [[220, 310], [462, 330]].map(([x, y]) => ({ x, y, hx: x, hy: y })),
    enemies: [], sparkles: Peta.kilau(petak, 120, r), desaAsal: 'sade', inap: { x: 516, y: 398, dir: 'down' },
    start: { x: 112, y: 272, dir: 'right' }, dari: { bukit: { x: 368, y: 34, dir: 'down' } },
    keluar: p => p.y < 14 ? 'bukit' : null,
    saatMasuk(s) { if (s.quest === 39) s.quest = 40; },
    drawGround: () => Peta.ground(petak, 'pantai', R => { Peta.papan(R, 22, 26, 23, 30); }),
  };
})();
