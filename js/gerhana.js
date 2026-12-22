// Bab 8 — Wanagiri dalam Gerhana: peta baru terpisah (tidak mengubah desa.js), tempat tokoh 7 bab berkumpul & Pilihan Akhir.
const Gerhana = (() => {
  const T = Peta.T, W = 44, H = 34, PX = W * T, PY = H * T;
  const grid = () => Peta.grid(W, H), fill = Peta.fill;
  const path = grid(), water = grid(), brick = grid(), sawah = grid(), bridge = grid(), solid = grid();

  fill(path, 20, 0, 21, 31);
  fill(path, 4, 17, 42, 18);
  fill(path, 8, 14, 15, 16);
  fill(brick, 16, 14, 25, 20);
  for (let y = 0; y < H; y++) { const x = 31 + Math.round(Math.sin(y / 5)); fill(water, x, y, x + 2, y); }
  fill(bridge, 30, 17, 34, 18);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const edge = (y <= 3 && x !== 20 && x !== 21) || y >= 32 || x <= 1 || x >= 42;
    if (edge || (water[y][x] && !bridge[y][x])) solid[y][x] = 1;
  }

  const objects = [], walls = [], lampu = [], put = Peta.placer(objects, walls);
  const rumah = (name, tx, ty) => put(name, tx * T + 40, (ty + 4) * T + 1, [70, 26]);
  rumah('rumahMerah', 6, 10);
  rumah('rumahCokelat', 24, 7);
  rumah('rumahJerami', 7, 21);
  rumah('rumahCokelat', 24, 22);

  put('tanggaBatu', 336, 74, null);
  put('gerbangKala', 336, 62, null);
  put('beringin', 336, 290, [28, 12]);
  put('sumur', 278, 318, [26, 12]);
  put('tungku', 212, 236, [28, 16]);
  put('lesung', 336, 368, [46, 14]);
  put('gongBesar', 416, 356, [34, 14]);

  for (const [x, y] of [[262, 236], [410, 236], [262, 334], [410, 334], [286, 98], [386, 98], [184, 290], [468, 290]]) {
    put('obor', x, y, [6, 4]); lampu.push({ x, y: y - 16, r: 68 });
  }
  const palangLangit = Peta.penghalang(objects, walls, put('palang', 336, 86, [36, 10]));

  const r = Sprites.rng(808);
  for (let x = 6; x < PX; x += 25) {
    if (x > 260 && x < 412) continue;
    put('pohonC', x + r() * 6, 46 + r() * 5, null);
  }
  for (let y = 90; y < 500; y += 26) {
    put('pohonC', 10 + r() * 6, y, null);
    if (y < 256 || y > 316) put('pohonD', PX - 12, y, null);
  }

  // Pilihan Akhir Bab 8 (Lebur Keris vs Simpan Keris — tidak selesai sampai keris dilebur!)
  function bukaPilihanAkhir(api) {
    const s = api.S;
    api.tas.tanya('Pilihan Akhir — Kunci Segel Gerhana', [
      {
        nama: 'Lebur keris pusaka untuk menutup segel',
        ket: 'Menutup segel Batara Kala selamanya dan mengembalikan pagi bagi seluruh Nusantara.',
        lakukan() {
          s.quest = 51; s.kerisDilebur = true;
          api.simpan();
          api.bunyi('penting');
          api.bukaDialogKhusus({
            id: 'empu', name: 'Empu Wira', x: 184, y: 262,
            lines: [
              'Jaka meletakkan keris pusaka bersama tiga cahaya Nusantara di atas bara tungku Empu Wira.',
              'Cahaya Janji, Cahaya Welas, dan Cahaya Fajar melebur bilah keris menjadi sinar keemasan yang melesat ke langit.',
              'Segel gerhana tertutup sempurna. Di ufuk timur, matahari terbit hangat menyinari seluruh Wanagiri!',
              'Empu Wira tersenyum sambil mengusap bahu Jaka. "Kita tidak butuh pusaka bertuah lagi, Nak. Negeri ini punya pagi lagi — dan aku bangga menjadi ayah dari seorang pandai besi biasa."',
            ],
            after() {},
          });
        },
      },
      {
        nama: 'Simpan keris pusaka',
        ket: 'Mempertahankan keris buatan leluhur meski segel di langit belum tertutup sempurna.',
        lakukan() {
          api.guncang(0.25); api.bunyi('raung');
          api.bukaDialogKhusus({
            id: 'empu', name: 'Empu Wira', x: 184, y: 262,
            lines: [
              'Seketika cincin gelap di langit kembali menyempit, dan sinar matahari yang baru muncul meredup lagi.',
              'Mbok Randa memandang langit dengan sedih. "Selama bilah itu disimpan demi nama besar, segelnya akan selalu retak kembali, Le."',
              'Samosir dan Ratna Manggali mengangguk pelan. "Kami sudah belajar melepaskan amarah dan kebanggaan lama, Jaka. Kami percaya padamu."',
              'Empu Wira menatap Jaka dengan tenang. "Keputusan ada di tanganmu, Nak. Pikirkan sekali lagi..."',
            ],
            after(a2) { bukaPilihanAkhir(a2); },
          });
        },
      },
    ]);
  }

  const npcs = [
    { id: 'empu', name: 'Empu Wira', x: 184, y: 262, dir: 'down', bicara(s) {
      if (s.quest <= 46) return {
        lines: [
          'Matahari telah ditelan Batara Kala, Nak. Lihat — sahabat-sahabatmu dari seluruh Nusantara datang membawa lesung dan gong!',
          'Ada satu rahasia lagi yang baru kutemukan di catatan kakek buyutmu... rahasia yang selama ini kami sembunyikan.',
          'Bilah keris pusaka leluhur kita itu sendiri adalah kunci segel Batara Kala. Dulu leluhur kita tahu, tapi menyimpannya demi nama besar keluarga.',
          'Dengan Cahaya Janji, Cahaya Welas, dan Cahaya Fajar di tanganmu, tangga Jalan Langit di utara desa kini terbuka. Naiklah menuju Mulut Kala!',
        ],
        after() { s.quest = 47; palangLangit.atur(false); },
      };
      if (s.quest >= 47 && s.quest < 50) return { lines: ['Tangga Jalan Langit di utara desa sudah terbuka, Nak. Kami semua akan memukul lesung dan gong dari sini untuk membantumu!'] };
      if (s.quest === 50) return {
        lines: [
          'Matahari kembali tampak di balik awan! Kau berhasil membuat Batara Kala memuntahkannya, Nak!',
          'Tapi lihat celah gelap di langit — segelnya belum menutup rapat. Hanya ada satu cara: melebur bilah keris pusaka bersama ketiga cahaya di tungku ini.',
          'Jika keris itu dilebur, nama besar pusaka leluhur kita berakhir hari ini... tetapi seluruh Nusantara akan memiliki pagi selamanya.',
        ],
        after(api) { bukaPilihanAkhir(api); },
      };
      return { lines: ['Pagi telah kembali, Nak. Terima kasih sudah berani memilih hal yang benar. Mari kembali ke Desa Wanagiri yang terang!'] };
    } },
    { id: 'kusir', name: 'Pak Kusir', x: 98, y: 316, dir: 'down', bicara: s => Layanan.pedati(s, 'gerhana') },
    { id: 'mbok', name: 'Mbok Randa', x: 266, y: 368, dir: 'right', bicara: () => ({ lines: ['Semua warga sudah memegang alu dan lesung, Le! Saat kau berhadapan dengan Batara Kala, ikuti irama pukulan kami!'] }) },
    { id: 'rubayah', name: 'Mak Rubayah', x: 288, y: 256, dir: 'down', bicara: () => ({ lines: ['Lentera dari Karang Segara kubawa kemari untuk menerangi jalanmu menuju langit, Nak!'] }) },
    { id: 'dayang', name: 'Dayang Sumbi', x: 386, y: 256, dir: 'down', bicara: () => ({ lines: ['Kain Fajar yang kutenun akan menjaga agar cahaya di tanganmu tidak cepat padam di atas awan.'] }) },
    { id: 'jonggrang', name: 'Roro Jonggrang', x: 364, y: 322, dir: 'down', bicara: () => ({ lines: ['Seribu tahun aku menunggu fajar, Jaka. Jangan biarkan malam ini mengambilnya lagi dari kita.'] }) },
    { id: 'toba', name: 'Pak Toba', x: 438, y: 312, dir: 'left', bicara: () => ({ lines: ['Aku dan Samosir datang jauh-jauh dari Danau Toba. Kami siap memukul gong sekuat tenaga untukmu!'] }) },
    { id: 'samosir', name: 'Samosir', x: 454, y: 326, dir: 'left', bicara: () => ({ lines: ['Semangat, Kak Jaka! Aku pukul gongnya paling keras supaya Batara Kala tersedak!'] }) },
    { id: 'ratna', name: 'Ratna Manggali', x: 310, y: 322, dir: 'down', bicara: () => ({ lines: ['Ibuku menitipkan doa dari Girah, Jaka. Cahaya Welas akan selalu menyertai langkahmu.'] }) },
    { id: 'pangeranRinjani', name: 'Pangeran Rinjani', x: 404, y: 382, dir: 'up', bicara: () => ({ lines: ['Atas nama seluruh Lombok dan cahaya nyale Putri Mandalika, kami berdiri di belakangmu, Jaka!'] }) },
  ];

  const spots = [
    { name: 'Sumur Wanagiri', x: 278, y: 318, range: 24, bicara: s => s.nyawa < s.maks
      ? { lines: ['Jaka meminum air sumur yang sejuk. Tenaganya pulih sepenuhnya!'], after() { s.nyawa = s.maks; } }
      : { lines: ['Permukaan air sumur memantulkan cincin gerhana emas di langit.'] } },
    { name: 'Lesung Panjang', x: 336, y: 374, range: 30, bicara: () => ({ lines: ['Lesung kayu panjang yang dipukul serempak oleh warga Nusantara untuk mengusir gerhana.'] }) },
    { name: 'Gong Besar', x: 416, y: 362, range: 28, bicara: () => ({ lines: ['Gong perunggu besar. Dentumannya akan menuntun irama tebasanmu di Mulut Kala!'] }) },
  ];
  put('butoTamu', 456, 200, [34, 12]);
  spots.push({ name: 'Buto Ijo', x: 456, y: 204, range: 34, potret: Sprites.buto.jalan[0], bicara: () => ({ lines: ['Hrrm. Matahari hilang bikin bungaku layu. Cepat kembalikan, Jaka! Aku ikut jaga desa!'] }) });

  const harta = Peta.harta(put, spots, [{ jenis: 'peti', id: 'gerhanaA', x: 96, y: 378, barang: 'jamu', n: 2 }]);

  const petak = { W, H, path, water, brick, sawah, bridge };
  return {
    id: 'gerhana', nama: 'Wanagiri dalam Gerhana', T, W, H, PX, PY, solid, walls, objects, npcs, spots, harta, lampu,
    malam: true, gelap: 'rgba(8,8,24,.58)', terang: 100, desaAsal: 'gerhana',
    chickens: [], enemies: [], sparkles: Peta.kilau(petak, 70, r),
    start: { x: 136, y: 262, dir: 'right' },
    dari: { jalanlangit: { x: 336, y: 66, dir: 'down' }, desa: { x: 136, y: 262, dir: 'right' } },
    keluar: p => p.y < 32 ? 'jalanlangit' : null,
    saatMasuk(s) {
      if (s.quest === 45) s.quest = 46;
      palangLangit.atur(s.quest < 47);
    },
    drawGround: () => Peta.ground(petak, 'hutan', R => { Peta.papan(R, 30, 17, 34, 18); }),
  };
})();
