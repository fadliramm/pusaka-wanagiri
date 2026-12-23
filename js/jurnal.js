// Peta mini, peta wilayah Nusantara, jurnal misi sampingan, Pustaka Nusantara (bestiary), dan Tantangan Bos.
const Jurnal = (() => {
  const PUSTAKA = [
    {
      id: 'tuyul', nama: 'Tuyul', jenis: 'Makhluk Hutan', asal: 'Folklore Jawa',
      sprite: () => Sprites.tuyul[0],
      ket: 'Makhluk kecil gundul yang gemar mengincar koin pelancong. Ia lari kencang begitu berhasil mencuri.',
      taktik: 'Kejar dan tebas untuk mengambil kembali koinmu. Biji timun (1) dapat menjerat langkahnya.',
    },
    {
      id: 'leak', nama: 'Leak', jenis: 'Makhluk Udara', asal: 'Folklore Bali',
      sprite: () => Sprites.leak[0],
      ket: 'Roh pemuja ilmu hitam yang melayang di atas pepohonan sambil menyemburkan bola api.',
      taktik: 'Bola apinya dapat ditebas hingga lenyap. Garam (2) mampu memadamkan apinya dan melukainya.',
    },
    {
      id: 'kepiting', nama: 'Kepiting Karang', jenis: 'Satwa Pesisir', asal: 'Pesisir Karang Segara',
      sprite: () => Sprites.kepiting[0],
      ket: 'Kepiting raksasa bercapit keras yang menjaga pulau-pulau lumpur hutan bakau.',
      taktik: 'Hindari saat ia bergetar dan bersiap menerjang menyamping, lalu serang saat ia kelelahan.',
    },
    {
      id: 'awak', nama: 'Awak Kapal Batu', jenis: 'Kutukan Laut', asal: 'Legenda Malin Kundang',
      sprite: () => Sprites.chars.awak.down[0],
      ket: 'Para kelasi kapal dagang yang ikut membatu bersama nakhodanya, lalu dibangkitkan oleh batu pamor.',
      taktik: 'Mereka diam seperti patung sampai didekati. Gunakan guling (Shift) saat mereka mengayun.',
    },
    {
      id: 'lutung', nama: 'Lutung Gunung', jenis: 'Satwa Pegunungan', asal: 'Lereng Argasari',
      sprite: () => Sprites.lutung[0],
      ket: 'Kera hitam gesit yang menjaga jarak di lereng curam sambil melempari batu.',
      taktik: 'Tebas batu yang melayang atau dekati cepat dengan guling (Shift) sebelum ia kabur.',
    },
    {
      id: 'banaspati', nama: 'Banaspati', jenis: 'Roh Api', asal: 'Folklore Jawa',
      sprite: () => Sprites.banaspati[0],
      ket: 'Bola api melayang yang melesat cepat dan meninggalkan jejak bara di belakangnya.',
      taktik: 'Hindari jejak baranya atau padamkan dengan tebasan & bekal Garam (2).',
    },
    {
      id: 'arca', nama: 'Prajurit Arca', jenis: 'Penjaga Candi', asal: 'Legenda Roro Jonggrang',
      sprite: () => Sprites.chars.arca.down[0],
      ket: 'Arca batu bersenjata tombak dan perisai emas yang dibangkitkan di Pelataran Seribu Candi.',
      taktik: 'Perisainya menangkis serangan dari depan! Pancing ia menebas, lalu serang saat ia pusing atau gunakan Terasi (3).',
    },
    {
      id: 'buto', nama: 'Buto Ijo', jenis: 'Penjaga Hutan (Bos Bab 1)', asal: 'Kisah Timun Mas',
      sprite: () => Sprites.buto.jalan[0],
      ket: 'Raksasa penjaga rimba yang murka karena batu jantung hutan diambil leluhur manusia.',
      taktik: 'Taklukkan 3 fasenya dengan bekal Timun Mas: Biji Timun (1) saat menyeruduk, Garam (2) saat menyala, Terasi (3) saat melompat.',
    },
    {
      id: 'nakhoda', nama: 'Nakhoda Batu (Malin)', jenis: 'Penjaga Laut (Bos Bab 2)', asal: 'Legenda Malin Kundang',
      sprite: () => Sprites.nakhoda.jalan[0],
      ket: 'Nakhoda kaya yang membatu karena durhaka dan malu mengakui ibunya. Jiwanya terperangkap amarah.',
      taktik: 'Pancing ke garis tembak meriam geladak lalu tekan E untuk meretakkan kulit batunya.',
    },
    {
      id: 'penjaga', nama: 'Penjaga Kawah (Sangkuriang)', jenis: 'Penjaga Gunung (Bos Bab 3)', asal: 'Legenda Tangkuban Perahu',
      sprite: () => Sprites.penjaga.jalan[0],
      ket: 'Pemuda sakti yang menendang perahunya hingga terbalik, terkurung dalam malam panjang di dasar kawah.',
      taktik: 'Nyalakan keempat tungku bersamaan agar Kain Fajar memunculkan cahaya pagi yang melemahkannya.',
    },
    {
      id: 'jonggrang', nama: 'Roro Jonggrang', jenis: 'Tokoh Legenda', asal: 'Legenda Prambanan',
      sprite: () => Sprites.chars.jonggrang.down[0],
      ket: 'Putri yang dikutuk menjadi arca ke-1000 oleh Bandung Bondowoso selama seribu tahun.',
      taktik: 'Bebaskan 3 warga yang menangis di Pelataran Seribu Candi untuk menerima mantranya.',
    },
    {
      id: 'durgasana', nama: 'Ki Durgasana', jenis: 'Dukun Keraton (Bos Bab 4)', asal: 'Antagonis Bagian Satu',
      sprite: () => Sprites.durga.jalan[0],
      ket: 'Dukun serakah yang menghasut luka lama para penjaga demi mengumpulkan ketiga Batu Pamor.',
      taktik: 'Tebas balik bola ilmunya tepat saat mendekat. Di fase tiruan, hanya sosok asli yang memiliki bayangan di lantai.',
    },
    {
      id: 'silumanIkan', nama: 'Siluman Ikan', jenis: 'Makhluk Air', asal: 'Legenda Danau Toba',
      sprite: () => Sprites.silumanIkan[0],
      ket: 'Penjaga air bersisik biru-emas yang melompat dari aliran Hulu Pinus dan Gua Dasar Danau.',
      taktik: 'Menghindar dengan guling (Shift) saat tubuhnya bergetar bersiap menerjang, lalu balas saat ia kelelahan.',
    },
    {
      id: 'naga', nama: 'Naga Danau', jenis: 'Penjaga Danau (Bos Bab 5)', asal: 'Asal-Usul Danau Toba',
      sprite: () => Sprites.naga.jalan[0],
      ket: 'Wujud murka sang ibu ikan emas yang janji suaminya diingkari hingga melahirkan Danau Toba.',
      taktik: 'Buka kedua Pintu Air Arena kiri dan kanan bersamaan (E) untuk menyurutkan air hingga ia terdampar, lalu tebas!',
    },
    {
      id: 'celuluk', nama: 'Celuluk', jenis: 'Roh Malam', asal: 'Folklore Bali',
      sprite: () => Sprites.celuluk[0],
      ket: 'Pengikut malam bertopeng pucat yang menerjang cepat di sela kabut Setra Beringin.',
      taktik: 'Guling (Shift) saat ia bergetar lalu balas tebas ketika ia kelelahan.',
    },
    {
      id: 'rangda', nama: 'Calon Arang (Rangda)', jenis: 'Penjaga Senja (Bos Bab 6)', asal: 'Kisah Calon Arang',
      sprite: () => Sprites.rangda.jalan[0],
      ket: 'Seorang ibu yang hatinya hancur karena putrinya dikucilkan, lalu amarahnya mewujud menjadi badai kutukan.',
      taktik: 'Berdirilah di dalam lingkaran Perisai Cahaya Barong lalu tebas tepat saat kutukannya mendekat untuk memantulkannya!',
    },
    {
      id: 'bajangLaut', nama: 'Bajang Laut', jenis: 'Roh Ombak', asal: 'Pesisir Lombok',
      sprite: () => Sprites.bajangLaut[0],
      ket: 'Makhluk air laut yang lahir dari gelombang pasang dan menyemburkan percikan ombak.',
      taktik: 'Tebas bola airnya atau dekati cepat dengan guling (Shift).',
    },
    {
      id: 'ombak', nama: 'Panglima Ombak', jenis: 'Penjaga Teluk (Bos Bab 7)', asal: 'Legenda Putri Mandalika',
      sprite: () => Sprites.ombak.jalan[0],
      ket: 'Wujud amarah tiga pangeran yang hampir berperang memperebutkan Putri Mandalika.',
      taktik: 'Berdirilah di jalur karang bercahaya nyale agar selamat dari 3 ombak besar, lalu tebas saat ia kelelahan!',
    },
    {
      id: 'bayangKala', nama: 'Bayang Gerhana', jenis: 'Roh Gerhana', asal: 'Jalan Langit',
      sprite: () => Sprites.bayangKala[0],
      ket: 'Serpihan gelap cincin gerhana yang berpatroli di sepanjang tangga batu di atas awan.',
      taktik: 'Hindari terjangan cepatnya dengan guling (Shift), lalu balas dengan Tebasan Pamor.',
    },
    {
      id: 'kala', nama: 'Batara Kala', jenis: 'Penelan Matahari (Bos Akhir)', asal: 'Kisah Gerhana Nusantara',
      sprite: () => Sprites.kala.jalan[0],
      ket: 'Sosok agung penelan matahari yang terlepas ketika segel tiga batu pamor dan kunci keris melemah.',
      taktik: 'Tebas TEPAT saat cincin cahaya di lantai menutup ke lingkaran emas mengikuti irama lesung dan gong warga!',
    },
  ];

  const WILAYAH = [
    { bab: 1, nama: 'Wanagiri', warna: '#6f9c46', peta: [['desa', 'Desa Wanagiri'], ['hutan', 'Hutan Wanagiri'], ['candi', 'Candi Wanagiri']] },
    { bab: 2, nama: 'Karang Segara', warna: '#4795a3', peta: [['karang', 'Desa Pesisir'], ['bakau', 'Hutan Bakau'], ['kapal', 'Kapal Batu']] },
    { bab: 3, nama: 'Argasari', warna: '#c47a44', peta: [['argasari', 'Desa Argasari'], ['lereng', 'Lereng Gunung'], ['kawah', 'Dasar Kawah']] },
    { bab: 4, nama: 'Kotaraja', warna: '#9e54b5', peta: [['kotaraja', 'Ibu Kota'], ['pelataran', 'Seribu Candi'], ['istana', 'Istana Kotaraja']] },
    { bab: 5, nama: 'Danau Toba', warna: '#3a9eb0', peta: [['toba', 'Desa Tepi Danau'], ['hulu', 'Hulu Pinus'], ['dasar', 'Gua Dasar Danau']] },
    { bab: 6, nama: 'Girah', warna: '#b85c9e', peta: [['girah', 'Desa Girah'], ['setra', 'Setra Beringin'], ['pura', 'Halaman Pura']] },
    { bab: 7, nama: 'Lombok', warna: '#e38a7a', peta: [['sade', 'Desa Sade'], ['bukit', 'Bukit Merese'], ['seger', 'Pantai Seger']] },
    { bab: 8, nama: 'Gerhana', warna: '#f2c55c', peta: [['gerhana', 'Wanagiri Gerhana'], ['jalanlangit', 'Jalan Langit'], ['mulutkala', 'Mulut Kala']] },
  ];

  const BOS_ARENA = [
    { id: 'buto', nama: 'Buto Ijo', peta: 'candi', buka: s => s.quest >= 7, x: 352, y: 270, ket: 'Bab 1 · Candi Wanagiri (Bekal 1-2-3)' },
    { id: 'nakhoda', nama: 'Nakhoda Batu', peta: 'kapal', buka: s => s.quest >= 13, x: 352, y: 270, ket: 'Bab 2 · Geladak Kapal Batu (Meriam)' },
    { id: 'penjaga', nama: 'Penjaga Kawah', peta: 'kawah', buka: s => s.quest >= 20, x: 352, y: 270, ket: 'Bab 3 · Dasar Kawah (Empat Tungku)' },
    { id: 'durgasana', nama: 'Ki Durgasana', peta: 'istana', buka: s => s.quest >= 26, x: 352, y: 270, ket: 'Bab 4 · Singgasana Istana (Tebas Balik)' },
    { id: 'naga', nama: 'Naga Danau', peta: 'dasar', buka: s => s.quest >= 32, x: 352, y: 270, ket: 'Bab 5 · Gua Dasar Danau (Dua Pintu Air)' },
    { id: 'rangda', nama: 'Calon Arang (Rangda)', peta: 'pura', buka: s => s.quest >= 38, x: 352, y: 270, ket: 'Bab 6 · Halaman Pura (Perisai Barong)' },
    { id: 'ombak', nama: 'Panglima Ombak', peta: 'seger', buka: s => s.quest >= 44, x: 352, y: 270, ket: 'Bab 7 · Pantai Seger (Jalur Nyale)' },
    { id: 'kala', nama: 'Batara Kala', peta: 'mulutkala', buka: s => s.quest >= 50, x: 352, y: 270, ket: 'Bab 8 · Mulut Kala (Irama Lesung & Gong)' },
  ];

  const PETI_IDS = [
    'hutanA', 'hutanB', 'candiA', 'candiB', 'karangA', 'bakauA', 'bakauB', 'kapalA', 'kapalB',
    'argaA', 'lerengA', 'lerengB', 'kawahA', 'kawahB', 'kotaA', 'pelA', 'pelB', 'istanaA', 'istanaB',
    'tobaA', 'huluA', 'huluB', 'dasarA', 'dasarB',
    'girahA', 'setraA', 'setraB', 'puraA', 'puraB',
    'sadeA', 'bukitA', 'bukitB', 'segerA', 'segerB',
    'gerhanaA', 'langitA', 'langitB', 'kalaA', 'kalaB',
  ];

  const ikonCache = {};
  function getIkon(entri) {
    if (!ikonCache[entri.id]) {
      let src = null;
      if (typeof SpritesHD !== 'undefined') {
        if (['buto', 'nakhoda', 'penjaga', 'durgasana', 'naga', 'rangda', 'ombak', 'kala'].includes(entri.id)) src = SpritesHD.getBoss(entri.id, 'jalan', 0);
        else if (entri.id === 'jonggrang') src = SpritesHD.getChar('jonggrang', 'down', 0);
        else src = SpritesHD.getEnemy(entri.id, 'santai', 0, 'down');
      }
      ikonCache[entri.id] = (src || entri.sprite()).toDataURL();
    }
    return ikonCache[entri.id];
  }

  // Bangun bitmap mini 1 piksel per petak agar super cepat digambar tiap frame.
  function bangunMini(m) {
    if (m._mini) return m._mini;
    const c = document.createElement('canvas');
    c.width = m.W; c.height = m.H;
    const g = c.getContext('2d');
    const lantai = m.dungeon ? (m.id === 'dasar' ? '#546c7a' : '#766b78') : m.id === 'karang' ? '#d9be89' : m.id === 'bakau' ? '#636146' : m.id === 'lereng' || m.id === 'argasari' || m.id === 'toba' ? '#7a965a' : m.id === 'hulu' ? '#457048' : '#6b9444';
    const dinding = m.dungeon ? (m.id === 'dasar' ? '#152430' : '#221b28') : m.id === 'karang' || m.id === 'bakau' || m.id === 'toba' ? '#2e6a78' : '#2d472c';
    for (let y = 0; y < m.H; y++) {
      for (let x = 0; x < m.W; x++) {
        g.fillStyle = m.solid[y][x] ? dinding : lantai;
        g.fillRect(x, y, 1, 1);
      }
    }
    return m._mini = c;
  }

  function gambarMiniCanvas(canvas, m, player, S, bos, enemies, skala = 2) {
    const w = m.W * skala, h = m.H * skala;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const g = canvas.getContext('2d');
    g.imageSmoothingEnabled = false;
    g.clearRect(0, 0, w, h);
    g.drawImage(bangunMini(m), 0, 0, w, h);

    // Harta yang masih bisa diambil
    if (m.harta) for (const hrt of m.harta) {
      if (hrt.jenis === 'pisang' || !Peta.hartaSiap(S, hrt)) continue;
      g.fillStyle = '#ffd766';
      g.fillRect(Math.round(hrt.x / 16 * skala) - 1, Math.round(hrt.y / 16 * skala) - 1, Math.max(2, skala), Math.max(2, skala));
    }
    // NPC
    if (m.npcs) for (const n of m.npcs) {
      g.fillStyle = '#7fe0ff';
      g.fillRect(Math.round(n.x / 16 * skala) - 1, Math.round(n.y / 16 * skala) - 1, Math.max(2, skala), Math.max(2, skala));
    }
    // Musuh (titik merah samar)
    if (enemies) for (const e of enemies) {
      g.fillStyle = '#e25a4a';
      g.fillRect(Math.round(e.x / 16 * skala), Math.round(e.y / 16 * skala), Math.max(1, skala - 1), Math.max(1, skala - 1));
    }
    // Bos
    if (bos && bos.state !== 'kalah') {
      g.fillStyle = '#ff5a3c';
      g.fillRect(Math.round(bos.x / 16 * skala) - 2, Math.round(bos.y / 16 * skala) - 2, Math.max(4, skala + 2), Math.max(4, skala + 2));
    }
    // Pemain (berkedip terang)
    const px = Math.round(player.x / 16 * skala), py = Math.round(player.y / 16 * skala);
    g.fillStyle = '#1d1412'; g.fillRect(px - 2, py - 2, 5, 5);
    g.fillStyle = Math.floor(performance.now() / 320) % 2 ? '#fffaf0' : '#f2c55c';
    g.fillRect(px - 1, py - 1, 3, 3);
  }

  function sinkronPustaka(S) {
    if (!S.pustaka) S.pustaka = {};
    const buka = id => { if (!S.pustaka[id]) S.pustaka[id] = { temu: true, kalah: 0 }; else S.pustaka[id].temu = true; };
    if (S.quest >= 4) { buka('tuyul'); buka('leak'); }
    if (S.quest >= 7) buka('buto');
    if (S.quest >= 12) { buka('kepiting'); buka('awak'); }
    if (S.quest >= 13) buka('nakhoda');
    if (S.quest >= 17) { buka('lutung'); buka('banaspati'); }
    if (S.quest >= 20) buka('penjaga');
    if (S.quest >= 23) { buka('arca'); buka('jonggrang'); }
    if (S.quest >= 26) buka('durgasana');
    if (S.quest >= 29) buka('silumanIkan');
    if (S.quest >= 32) buka('naga');
    if (S.quest >= 36) buka('celuluk');
    if (S.quest >= 38) buka('rangda');
    if (S.quest >= 41) buka('bajangLaut');
    if (S.quest >= 44) buka('ombak');
    if (S.quest >= 47) buka('bayangKala');
    if (S.quest >= 50) buka('kala');
  }

  // Misi lesung hanya ada selama gerhana; yang sudah tamat tanpa menyelesaikannya tetap bisa mencapai 100%.
  const lesungTerlewat = S => S.quest >= 51 && S.lesung !== 2;

  function hitungPersen(S) {
    sinkronPustaka(S);
    const peta = Object.keys(S.kunjung || {}).length;
    const peti = PETI_IDS.filter(id => S.peti && S.peti[id]).length;
    const side = [S.kantong === 2, S.golok >= 2, S.asah, S.jamuAkar, S.gunungan, S.ulosBerkah, S.kambojaBerkah, S.songketBerkah, S.lesung === 2].filter(Boolean).length;
    const istimewa = [S.tasMaks >= 12, S.jimat, S.terompah, S.rompi].filter(Boolean).length;
    const pustaka = PUSTAKA.filter(p => S.pustaka && S.pustaka[p.id] && S.pustaka[p.id].temu).length;
    const utama = Math.min(51, S.quest || 0);
    const total = utama + peta + peti + side * 3 + istimewa * 2 + pustaka;
    const maks = 51 + 24 + PETI_IDS.length + (lesungTerlewat(S) ? 24 : 27) + 8 + PUSTAKA.length;
    return { persen: Math.min(100, Math.round(total / maks * 100)), peta, peti, petiMaks: PETI_IDS.length, side, istimewa, pustaka };
  }

  const fmtWaktu = t => {
    if (!t || !Number.isFinite(t)) return '—';
    const m = Math.floor(t / 60), s = (t % 60).toFixed(1).padStart(4, '0');
    return `${m}:${s}`;
  };

  function buatJurnal(api) {
    const el = document.getElementById('jurnal');
    let tab = 'misi', aktif = false;

    function gambar() {
      const S = api.S, map = api.map(), p = hitungPersen(S);
      const nav = [
        ['misi', 'Jurnal & Misi'],
        ['peta', 'Peta Nusantara'],
        ['pustaka', `Pustaka (${p.pustaka}/${PUSTAKA.length})`],
        ['dongeng', 'Dongeng Bab'],
        ['tantangan', 'Tantangan Bos'],
      ].map(([id, label]) => `<button data-jtab="${id}" class="${tab === id ? 'aktif' : ''}">${label}</button>`).join('');

      let isi = '';
      if (tab === 'misi') {
        const sampingan = [
          { nama: 'Kantong Uang Pak Tani', lokasi: 'Desa & Hutan Wanagiri', selesai: S.kantong === 2, status: S.kantong === 2 ? 'Selesai (+1 Melati)' : S.kantong === 1 ? 'Bawa kembali ke Pak Tani' : 'Cari di cabang barat hutan' },
          { nama: 'Tempa Golok Pamor', lokasi: 'Empu Wira · Wanagiri', selesai: S.golok >= 2, status: S.golok >= 2 ? 'Selesai (Golok Pamor)' : S.golok >= 1 ? `Kumpulkan 20 koin (${S.koin}/20)` : 'Belum punya golok' },
          { nama: 'Tiga Mutiara Buyung', lokasi: 'Karang Segara & Bakau', selesai: S.asah, status: S.asah ? 'Selesai (+1 Kekuatan Golok)' : `${S.mutiara || 0}/3 mutiara ditemukan` },
          { nama: 'Tiga Bunga Edelweis', lokasi: 'Argasari & Lereng Gunung', selesai: S.jamuAkar, status: S.jamuAkar ? 'Selesai (+1 Melati)' : `${S.edelweis || 0}/3 edelweis dipetik` },
          { nama: 'Tiga Wayang Ki Dalang', lokasi: 'Kotaraja, Pelataran & Istana', selesai: S.gunungan, status: S.gunungan ? 'Selesai (+1 Kekuatan Golok)' : `${S.wayang || 0}/3 wayang ditemukan` },
          { nama: 'Tiga Benang Ulos Kak Tiur', lokasi: 'Danau Toba, Hulu Pinus & Gua Dasar', selesai: S.ulosBerkah, status: S.ulosBerkah ? 'Selesai (+1 Melati)' : `${S.benang || 0}/3 benang ulos ditemukan` },
          { nama: 'Tiga Bunga Kamboja Ni Luh', lokasi: 'Girah, Setra Beringin & Pura', selesai: S.kambojaBerkah, status: S.kambojaBerkah ? 'Selesai (+1 Melati)' : `${S.kamboja || 0}/3 bunga kamboja dipetik` },
          { nama: 'Tiga Kain Songket Inaq Sari', lokasi: 'Desa Sade, Bukit Merese & Pantai Seger', selesai: S.songketBerkah, status: S.songketBerkah ? 'Selesai (+1 Kekuatan Golok)' : `${S.songket || 0}/3 kain songket ditemukan` },
          { nama: 'Irama Lesung Nusantara', lokasi: 'Mbok Randa · Wanagiri dalam Gerhana', selesai: S.lesung === 2, status: S.lesung === 2 ? 'Selesai (+1 Melati)' : S.quest >= 51 ? 'Terlewat (hanya selama gerhana)' : S.lesung === 1 ? (Object.keys(S.ajak || {}).length >= 3 ? 'Pukul lesung mengikuti irama' : `${Object.keys(S.ajak || {}).length}/3 sahabat berkumpul`) : 'Temui Mbok Randa saat gerhana' },
        ];
        const barang = [
          ['Tas Anyaman Besar', S.tasMaks >= 12],
          ['Jimat Kerang', S.jimat],
          ['Terompah Gunung', S.terompah],
          ['Rompi Wulung', S.rompi],
        ];
        isi = `
          <div class="jCard">
            <div class="jBarHead"><strong>Kemajuan Petualangan</strong><span>${p.persen}%</span></div>
            <div class="jBar"><div style="width:${p.persen}%"></div></div>
            <p class="jStat">Peta: ${p.peta}/24 · Peti: ${p.peti}/${p.petiMaks} · Misi Sampingan: ${p.side}/9 · Pusaka Toko: ${p.istimewa}/4</p>
          </div>
          <div class="jCard">
            <h3>Misi Utama (${Simpanan.bab(S.quest)})</h3>
            <p class="jMain">${api.tujuan()}</p>
          </div>
          <div class="jCard">
            <h3>Misi Sampingan</h3>
            <div class="jList">${sampingan.map(q => `<div class="jItem ${q.selesai ? 'ok' : ''}"><span><b>${q.selesai ? '✓ ' : '◦ '}${q.nama}</b><small>${q.lokasi}</small></span><em>${q.status}</em></div>`).join('')}</div>
          </div>
          <div class="jCard">
            <h3>Perlengkapan Istimewa</h3>
            <div class="jTags">${barang.map(([n, ok]) => `<span class="jTag ${ok ? 'ok' : ''}">${ok ? '✓ ' : ''}${n}</span>`).join('')}</div>
          </div>`;
      } else if (tab === 'peta') {
        const wHtml = WILAYAH.map(w => `
          <div class="jWil" style="border-color:${w.warna}">
            <strong style="color:${w.warna}">Bab ${w.bab} · ${w.nama}</strong>
            <div class="jNodes">${w.peta.map(([id, nm]) => {
              const kini = map.id === id, ada = S.kunjung && S.kunjung[id];
              return `<span class="jNode${kini ? ' kini' : ada ? ' ada' : ''}">${kini ? '★ ' : ''}${nm}</span>`;
            }).join('')}</div>
          </div>`).join('');
        isi = `
          <div class="jPetaWrap">
            <div class="jCard jAreaBox">
              <h3>${map.nama}</h3>
              <canvas id="jAreaCanvas"></canvas>
              <p class="jLegend"><i style="background:#f2c55c"></i> ${S.nama} · <i style="background:#7fe0ff"></i> Warga · <i style="background:#ffd766"></i> Peti/Harta · <i style="background:#e25a4a"></i> Musuh</p>
            </div>
            <div class="jWilGrid">${wHtml}</div>
          </div>`;
      } else if (tab === 'pustaka') {
        sinkronPustaka(S);
        isi = `<div class="jBestGrid">${PUSTAKA.map(e => {
          const st = S.pustaka && S.pustaka[e.id];
          if (!st || !st.temu) return `<div class="jBest lock"><div class="jBestImg">?</div><div><strong>???</strong><small>Belum ditemui</small><p>Jelajahi negeri untuk membuka catatan ini.</p></div></div>`;
          return `<div class="jBest"><img src="${getIkon(e)}" alt=""><div><strong>${e.nama}</strong><small>${e.jenis} · ${e.asal}${st.kalah ? ` · Dikalahkan ${st.kalah}×` : ''}</small><p>${e.ket}</p><p class="jTip">Taktik: ${e.taktik}</p></div></div>`;
        }).join('')}</div>`;
      } else if (tab === 'dongeng') {
        const kisah = typeof Dongeng !== 'undefined' ? Dongeng.KISAH : [];
        isi = `
          <div class="jCard">
            <h3>Dongeng Hidup Nusantara (Narasi Ki Dalang)</h3>
            <p class="jStat">Putar ulang kisah legenda rakyat dari setiap bab yang sudah kamu buka, lengkap dengan animasi dan suara narasi Bahasa Indonesia.</p>
            <div class="jList">${kisah.map(k => {
              const buka = k.buka(S);
              return `<div class="jItem ${buka ? 'ok' : ''}"><span><b>${k.judul}</b><small>${k.asal}</small></span><button data-dongeng="${k.bab}"${buka ? '' : ' disabled'}>${buka ? '▶ Tonton' : 'Terkunci'}</button></div>`;
            }).join('')}</div>
          </div>`;
      } else {
        const rushBuka = S.quest >= 27, rush8Buka = S.quest >= 51;
        const rekorBos = S.rekorBos || {}, rekorRush = S.rekorRush || null, rekorRush8 = S.rekorRush8 || null;
        isi = `
          <div class="jCard">
            <h3>Tantangan Ulang Para Penjaga</h3>
            <p class="jStat">Lawan kembali bos yang sudah pernah kamu kalahkan tanpa mengubah alur cerita utama. Nyawamu akan dipulihkan penuh sebelum duel!</p>
            <div class="jList">${BOS_ARENA.map(b => {
              const buka = b.buka(S), r = rekorBos[b.id];
              return `<div class="jItem"><span><b>${b.nama}</b><small>${b.ket}${r ? ` · Rekor: ${fmtWaktu(r.waktu)}${r.tanpaLuka ? ' ★ Tanpa Luka' : ''}` : ''}</small></span><button data-bos="${b.id}"${buka ? '' : ' disabled'}>${buka ? 'Lawan!' : 'Terkunci'}</button></div>`;
            }).join('')}</div>
          </div>
          <div class="jCard">
            <h3>Ujian Empat Penjaga (Bagian Satu)</h3>
            <p class="jStat">${rushBuka ? 'Hadapi empat bos Bagian Satu secara beruntun untuk mencatat rekor waktu terbaik!' : 'Selesaikan Bab 1–4 untuk membuka Ujian Empat Penjaga.'}</p>
            ${rekorRush ? `<p class="jMain">Rekor Terbaik: ${fmtWaktu(rekorRush.waktu)}${rekorRush.tanpaLuka ? ' · ★ Tanpa Terluka!' : ''}</p>` : ''}
            <div style="margin-top:8px"><button data-rush="4"${rushBuka ? '' : ' disabled'}>${rushBuka ? 'Mulai Ujian Empat Penjaga' : 'Belum Terbuka'}</button></div>
          </div>
          <div class="jCard">
            <h3>Ujian Delapan Penjaga (Seluruh Nusantara)</h3>
            <p class="jStat">${rush8Buka ? 'Hadapi kedelapan bos dari Bab 1 hingga Bab 8 secara beruntun untuk gelar pendekar sejati!' : 'Tamatkan seluruh 8 bab cerita utama untuk membuka Ujian Delapan Penjaga.'}</p>
            ${rekorRush8 ? `<p class="jMain">Rekor Terbaik: ${fmtWaktu(rekorRush8.waktu)}${rekorRush8.tanpaLuka ? ' · ★ Tanpa Terluka!' : ''}</p>` : ''}
            <div style="margin-top:8px"><button data-rush="8"${rush8Buka ? '' : ' disabled'}>${rush8Buka ? 'Mulai Ujian Delapan Penjaga' : 'Belum Terbuka'}</button></div>
          </div>`;
      }

      el.innerHTML = api.teks(`
        <header><h2>Peta & Pustaka Nusantara</h2><button data-jtutup="1">Tutup (P / Esc)</button></header>
        <nav>${nav}</nav>
        <div class="jBody">${isi}</div>
      `);

      if (tab === 'peta') {
        const c = el.querySelector('#jAreaCanvas');
        if (c) gambarMiniCanvas(c, map, api.player, S, api.bos(), api.enemies(), 3);
      }
    }

    function buka(awal) {
      if (awal) tab = awal;
      aktif = true;
      api.aturMode('jurnal');
      el.hidden = false;
      gambar();
    }
    function tutup() {
      aktif = false;
      el.hidden = true;
      api.aturMode('main');
    }
    function tombol(code) {
      if (code === 'Escape' || code === 'KeyP' || code === 'Tab') return tutup();
      const tabs = ['misi', 'peta', 'pustaka', 'dongeng', 'tantangan'];
      if (code === 'ArrowRight' || code === 'KeyD') { tab = tabs[(tabs.indexOf(tab) + 1) % tabs.length]; gambar(); }
      if (code === 'ArrowLeft' || code === 'KeyA') { tab = tabs[(tabs.indexOf(tab) + tabs.length - 1) % tabs.length]; gambar(); }
    }

    el.addEventListener('pointerdown', e => e.stopPropagation());
    el.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.jtutup) return tutup();
      if (b.dataset.jtab) { tab = b.dataset.jtab; gambar(); return; }
      if (b.dataset.dongeng) { tutup(); api.putarDongeng(Number(b.dataset.dongeng)); return; }
      if (b.dataset.bos) { tutup(); api.mulaiArena(b.dataset.bos, false); return; }
      if (b.dataset.rush) { tutup(); api.mulaiArena('buto', Number(b.dataset.rush) || 4); return; }
    });

    return { buka, tutup, tombol, aktif: () => aktif, gambarMini: gambarMiniCanvas, sinkronPustaka, BOS_ARENA, fmtWaktu };
  }

  return { buatJurnal, PUSTAKA, BOS_ARENA, sinkronPustaka, fmtWaktu };
})();
