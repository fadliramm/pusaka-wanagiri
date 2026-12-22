// Mesin "Dongeng Hidup Nusantara" (Animated Storybook Cutscene + Narasi Suara Ki Dalang) untuk Bab 1-8.
// Mendukung animasi kanvas painterly bawaan + otomatis memakai lukisan PNG di GAMBAR_HD jika tersedia nanti.
const Dongeng = (() => {
  const KISAH = [
    {
      bab: 1, peta: 'desa', judul: 'Bab 1 · Pusaka Wanagiri', asal: 'Terinspirasi Kisah Timun Mas · Jawa Tengah',
      warna: ['#2b4c30', '#5f8f42', '#f2c55c'], buka: () => true,
      adegan: [
        { tema: 'hutan_keris', file: 'dongeng_b1_1.mp3', teks: 'Dahulu kala, jauh sebelum desa Wanagiri berdiri, sebuah batu pamor hijau berpendar menjaga ketenangan rimba dan seluruh penghuninya.' },
        { tema: 'timun_mas',   file: 'dongeng_b1_2.mp3', teks: 'Kisah lama berkisah tentang seorang gadis pemberani bernama Timun Mas, yang menghadapi amarah raksasa rimba bukan dengan kebencian, melainkan akal dan tiga bekal sederhana.' },
        { tema: 'buto_bayang', file: 'dongeng_b1_3.mp3', teks: 'Kini keris pusaka berbatu pamor telah lenyap dari keraton. Rimba kembali gelisah, dan langkah pertama petualangan dimulai dari bengkel pandai besi Wanagiri.' },
      ],
    },
    {
      bab: 2, peta: 'karang', judul: 'Bab 2 · Lentera Karang Segara', asal: 'Terinspirasi Legenda Malin Kundang · Sumatra Barat',
      warna: ['#1c495e', '#3a8ea6', '#ffe08a'], buka: s => s.quest >= 9 || (s.kunjung && s.kunjung.karang),
      adegan: [
        { tema: 'kapal_layar', file: 'dongeng_b2_1.mp3', teks: 'Di pesisir Karang Segara, ombak menyimpan kisah seorang perantau muda yang berlayar jauh mengejar kemakmuran, meninggalkan ibunya menanti di tepi pantai.' },
        { tema: 'lentera_ibu', file: 'dongeng_b2_2.mp3', teks: 'Ketika kapal megah itu akhirnya kembali, rasa malu membutakan hati sang nakhoda. Gelombang murka membekukan kapalnya menjadi batu, namun lentera sang ibu tak pernah padam.' },
        { tema: 'kapal_batu',  file: 'dongeng_b2_3.mp3', teks: 'Kini batu pamor samudra membangkitkan luka lama di balik kabut hutan bakau. Hanya kejujuran dan kasih seorang ibu yang mampu menenangkan lautan.' },
      ],
    },
    {
      bab: 3, peta: 'argasari', judul: 'Bab 3 · Kain Fajar di Puncak Gunung', asal: 'Terinspirasi Legenda Tangkuban Perahu · Jawa Barat',
      warna: ['#4a2a38', '#c46a3b', '#ffd766'], buka: s => s.quest >= 14 || (s.kunjung && s.kunjung.argasari),
      adegan: [
        { tema: 'tenun_sumbi', file: 'dongeng_b3_1.mp3', teks: 'Di lereng gunung berkabut, Dayang Sumbi pernah menenun sehelai kain bercahaya fajar demi menghentikan janji yang mustahil — sebuah perahu raksasa dalam semalam.' },
        { tema: 'perahu_balik', file: 'dongeng_b3_2.mp3', teks: 'Ketika fajar palsu menyingsing, amarah Sangkuriang menendang perahu itu hingga terbalik menjadi gunung kawah yang membara sepanjang masa.' },
        { tema: 'kawah_api',   file: 'dongeng_b3_3.mp3', teks: 'Kini puncak Argasari kembali berpijar merah. Bukan api yang mampu menyembuhkan luka gunung, melainkan fajar tulus yang lahir dari kerelaan hati.' },
      ],
    },
    {
      bab: 4, peta: 'kotaraja', judul: 'Bab 4 · Seribu Candi & Bayangan Keraton', asal: 'Terinspirasi Legenda Roro Jonggrang · Yogyakarta',
      warna: ['#2b1a42', '#7a3b8c', '#f2c55c'], buka: s => s.quest >= 21 || (s.kunjung && s.kunjung.kotaraja),
      adegan: [
        { tema: 'seribu_candi', file: 'dongeng_b4_1.mp3', teks: 'Di bawah langit malam Kotaraja, berdiri pelataran sunyi tempat seribu candi pernah dibangun dalam satu malam oleh kesaktian yang dipenuhi keangkuhan.' },
        { tema: 'arca_putri',  file: 'dongeng_b4_2.mp3', teks: 'Seorang putri dikutuk menjadi arca batu keseribu, menanti berabad-abad dalam diam hingga ada jiwa tulus yang datang membebaskan duka di pelataran.' },
        { tema: 'istana_durga', file: 'dongeng_b4_3.mp3', teks: 'Kini Ki Durgasana telah merampas batu pamor pertama dan menunggu di singgasana istana. Tiga pusaka Nusantara akan menentukan nasib seluruh kerajaan.' },
      ],
    },
    {
      bab: 5, peta: 'toba', judul: 'Bab 5 · Danau Janji', asal: 'Terinspirasi Asal-Usul Danau Toba · Sumatra Utara',
      warna: ['#153d4f', '#2e7d8f', '#f2c55c'], buka: s => s.bab5 || s.quest >= 28 || (s.kunjung && s.kunjung.toba),
      adegan: [
        { tema: 'ikan_emas',   file: 'dongeng_b5_1.mp3', teks: 'Di tanah sejuk pegunungan utara, seorang petani bernama Toba pernah mengikat satu janji suci kepada ikan emas yang menjadi istrinya: jangan pernah mengungkit asal-usulnya.' },
        { tema: 'janji_pecah', file: 'dongeng_b5_2.mp3', teks: 'Suatu hari, amarah sesaat mematahkan janji itu di hadapan putra mereka, Samosir. Air mata dan duka sang ibu meluap, melahirkan danau luas yang menenggelamkan lembah.' },
        { tema: 'naga_danau',  file: 'dongeng_b5_3.mp3', teks: 'Kini air Danau Toba kembali naik tanpa henti. Jauh di dasar gua berair, Cahaya Janji menunggu seseorang yang berani menyambung kembali kasih yang terputus.' },
      ],
    },
    {
      bab: 6, peta: 'girah', judul: 'Bab 6 · Malam Leyak di Desa Girah', asal: 'Terinspirasi Kisah Calon Arang · Jawa Timur & Bali',
      warna: ['#2b1438', '#8f3b54', '#ffd766'], buka: s => s.quest >= 33 || (s.kunjung && s.kunjung.girah),
      adegan: [
        { tema: 'girah_sunyi', file: 'dongeng_b6_1.mp3', teks: 'Di Desa Girah, senja berubah menjadi ungu pekat. Warga menutup pintu rapat-rapat, sementara seorang ibu bernama Calon Arang menyimpan luka karena putrinya dijauhi seluruh desa.' },
        { tema: 'barong_api',  file: 'dongeng_b6_2.mp3', teks: 'Amarah dan prasangka tumbuh menjadi kabut wabah yang menyelimuti beringin tua. Namun dalam tradisi lama, selalu ada cahaya pelindung: Barong yang menjaga keseimbangan.' },
        { tema: 'pura_senja',  file: 'dongeng_b6_3.mp3', teks: 'Hanya ketika lentera desa menyala bersama dan hati warga terbuka untuk meminta maaf, Cahaya Welas akan terbit memulihkan Desa Girah.' },
      ],
    },
    {
      bab: 7, peta: 'sade', judul: 'Bab 7 · Putri Fajar & Cahaya Nyale', asal: 'Terinspirasi Legenda Putri Mandalika · Lombok',
      warna: ['#4a283c', '#d97a7a', '#8ff7d4'], buka: s => s.quest >= 39 || (s.kunjung && s.kunjung.sade),
      adegan: [
        { tema: 'tiga_pangeran', file: 'dongeng_b7_1.mp3', teks: 'Di tanah Sasak di cakrawala timur, tiga pangeran besar pernah hampir menyulut perang demi memperebutkan Putri Mandalika yang arif dan dicintai rakyatnya.' },
        { tema: 'nyale_subuh', file: 'dongeng_b7_2.mp3', teks: 'Demi menjaga agar tak satu pun rakyatnya terluka, sang putri memilih menyatu dengan lautan subuh — berubah menjadi ribuan cahaya nyale yang membawa berkah setiap musim.' },
        { tema: 'ombak_seger', file: 'dongeng_b7_3.mp3', teks: 'Namun gema amarah lama masih menggulung di karang Pantai Seger. Ikutilah cahaya nyale di kala air surut untuk menjemput Cahaya Fajar.' },
      ],
    },
    {
      bab: 8, peta: 'gerhana', judul: 'Bab 8 · Matahari Ditelan', asal: 'Terinspirasi Kisah Batara Kala & Gerhana · Nusantara',
      warna: ['#0b0b21', '#2c1e4a', '#ffd766'], buka: s => s.quest >= 45 || (s.kunjung && s.kunjung.gerhana),
      adegan: [
        { tema: 'cincin_kala', file: 'dongeng_b8_1.mp3', teks: 'Langit Nusantara mendadak gelap di tengah hari. Cincin gerhana emas melingkari angkasa — pertanda Batara Kala telah bangkit menelan matahari.' },
        { tema: 'lesung_gong', file: 'dongeng_b8_2.mp3', teks: 'Dari ujung Sumatra hingga Lombok, sahabat-sahabat dari seluruh negeri datang berkumpul di Wanagiri. Mereka membawa lesung dan gong, siap mengguncang langit bersama-sama.' },
        { tema: 'keris_cahaya', file: 'dongeng_b8_3.mp3', teks: 'Tiga cahaya — Janji, Welas, dan Fajar — kini menyatu. Di atas Jalan Langit menuju Mulut Kala, satu pilihan terakhir akan menentukan apakah Nusantara punya pagi lagi.' },
      ],
    },
  ];

  // ---------- PELUKIS ADEGAN BUKU DONGENG HIDUP (640x360 PAINTERLY CANVAS + PARALLAX + PARTIKEL) ----------
  const cachePng = {};
  function cariPng(bab, idx) {
    const k = `assets/hd/dongeng_b${bab}_${idx + 1}.png`;
    if (cachePng[k]) return cachePng[k];
    if (typeof GAMBAR_HD !== 'undefined' && GAMBAR_HD[k]) {
      const im = new Image(); im.src = GAMBAR_HD[k];
      return cachePng[k] = im;
    }
    return null;
  }

  function gambarAdegan(g, W, H, kisah, adeganIdx, t) {
    const a = kisah.adegan[adeganIdx];
    const [cAtas, cTengah, cAksen] = kisah.warna;
    const png = cariPng(kisah.bab, adeganIdx);

    // Gerakan kamera Ken Burns halus (zoom perlahan 1.0 -> 1.09 + geser halus)
    const zoom = 1 + Math.min(0.09, t * 0.0085);
    const panX = Math.sin(t * 0.35 + adeganIdx) * 14;
    const panY = Math.cos(t * 0.28) * 6;

    g.save();
    g.translate(W / 2 + panX, H / 2 + panY);
    g.scale(zoom, zoom);
    g.translate(-W / 2, -H / 2);

    if (png && png.complete && png.naturalWidth) {
      g.drawImage(png, 0, 0, W, H);
    } else {
      // Langit gradasi dongeng
      const sky = g.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, cAtas); sky.addColorStop(0.62, cTengah); sky.addColorStop(1, '#1c1210');
      g.fillStyle = sky; g.fillRect(-40, -40, W + 80, H + 80);

      // Bulan / Matahari / Cincin Gerhana
      const sx = W * 0.52 - t * 2, sy = H * 0.34;
      const halo = g.createRadialGradient(sx, sy, 12, sx, sy, 130);
      halo.addColorStop(0, cAksen); halo.addColorStop(0.45, 'rgba(255,220,130,0.22)'); halo.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = halo; g.beginPath(); g.arc(sx, sy, 130, 0, Math.PI * 2); g.fill();
      if (kisah.bab === 8) {
        g.fillStyle = '#ffd766'; g.beginPath(); g.arc(sx, sy, 48, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#09091c'; g.beginPath(); g.arc(sx, sy, 41, 0, Math.PI * 2); g.fill();
      } else {
        g.fillStyle = cAksen; g.globalAlpha = 0.88; g.beginPath(); g.arc(sx, sy, 36, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
      }

      // Pegunungan / ombak berlapis parallax
      const bukit = (yBase, amp, freq, col, geser) => {
        g.fillStyle = col; g.beginPath(); g.moveTo(-40, H + 40);
        for (let x = -40; x <= W + 40; x += 24) {
          const y = yBase - Math.sin((x + geser) * freq) * amp - Math.cos((x + geser) * freq * 0.55) * amp * 0.5;
          g.lineTo(x, y);
        }
        g.lineTo(W + 40, H + 40); g.closePath(); g.fill();
      };
      bukit(H * 0.68, 36, 0.008, 'rgba(20,14,22,0.42)', t * 3);
      bukit(H * 0.78, 28, 0.012, 'rgba(20,12,18,0.68)', -t * 5);

      // Siluet ikonik tematik per adegan (Wayang / Dongeng Nusantara)
      gambarIkonTema(g, W, H, a.tema, cAksen, t);

      // Permukaan air / kabut bawah
      if ([2, 5, 7].includes(kisah.bab)) {
        const wg = g.createLinearGradient(0, H * 0.72, 0, H);
        wg.addColorStop(0, 'rgba(30,90,115,0.45)'); wg.addColorStop(1, 'rgba(10,28,42,0.88)');
        g.fillStyle = wg; g.fillRect(-40, H * 0.74, W + 80, H * 0.35);
        g.strokeStyle = 'rgba(255,240,190,0.35)'; g.lineWidth = 2;
        for (let i = 0; i < 6; i++) {
          const wy = H * 0.78 + i * 13, ox = Math.sin(t * 2 + i) * 18;
          g.beginPath(); g.moveTo(W * 0.25 + ox, wy); g.lineTo(W * 0.75 + ox, wy); g.stroke();
        }
      }
    }
    g.restore();

    // Partikel hidup (kunang-kunang, percikan emas, nyale, kelopak bunga, bara api)
    for (let i = 0; i < 28; i++) {
      const px = ((i * 73.7 + t * (12 + (i % 4) * 5)) % (W + 40)) - 20;
      const py = ((i * 51.3 + Math.sin(t * 1.4 + i) * 28 - (kisah.bab === 3 || kisah.bab === 8 ? t * 18 : 0)) % H + H) % H;
      const al = 0.25 + 0.55 * Math.abs(Math.sin(t * 2.2 + i));
      g.fillStyle = kisah.bab === 7 ? `rgba(143,247,212,${al})` : kisah.bab === 3 ? `rgba(255,155,60,${al})` : `rgba(255,232,145,${al})`;
      g.beginPath(); g.arc(px, py, 1.5 + (i % 3), 0, Math.PI * 2); g.fill();
    }

    // Vignette lembut & bingkai ukiran emas Wayang di sudut
    const vig = g.createRadialGradient(W / 2, H / 2, W * 0.28, W / 2, H / 2, W * 0.62);
    vig.addColorStop(0, 'rgba(0,0,0,0)'); vig.addColorStop(1, 'rgba(14,8,8,0.68)');
    g.fillStyle = vig; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(217,166,87,0.55)'; g.lineWidth = 2;
    g.strokeRect(10, 10, W - 20, H - 20);
  }

  function gambarIkonTema(g, W, H, tema, aksen, t) {
    const cx = W * 0.5, cy = H * 0.66, goy = Math.sin(t * 2) * 5;
    g.save();
    g.fillStyle = '#1b1112'; g.strokeStyle = aksen; g.lineWidth = 2.5;

    if (tema === 'hutan_keris' || tema === 'keris_cahaya') {
      // Siluet keris pusaka melayang bercahaya di tengah
      g.save(); g.translate(cx, cy - 42 + goy);
      g.fillStyle = '#ffe88a';
      g.beginPath(); g.moveTo(0, -56); g.quadraticCurveTo(10, -34, -4, -14); g.quadraticCurveTo(10, 4, -5, 24); g.lineTo(0, 46); g.lineTo(7, 24); g.quadraticCurveTo(-5, 4, 8, -14); g.quadraticCurveTo(-4, -34, 0, -56); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#7a3f22'; g.fillRect(-16, 42, 32, 8); g.fillRect(-5, 50, 10, 18);
      g.restore();
    } else if (tema === 'timun_mas' || tema === 'buto_bayang') {
      // Siluet raksasa Buto Ijo & beringin
      g.fillStyle = 'rgba(22,14,18,0.85)';
      g.beginPath(); g.arc(cx, cy - 28 + goy * 0.4, 46, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(cx, cy + 28, 68, Math.PI, Math.PI * 2); g.fill();
      g.fillStyle = '#ffd766'; g.beginPath(); g.arc(cx - 16, cy - 32 + goy * 0.4, 5, 0, Math.PI * 2); g.arc(cx + 16, cy - 32 + goy * 0.4, 5, 0, Math.PI * 2); g.fill();
    } else if (tema === 'kapal_layar' || tema === 'kapal_batu') {
      // Siluet kapal layar agung di ombak
      g.fillStyle = tema === 'kapal_batu' ? '#47525c' : '#2a1a18';
      g.beginPath(); g.moveTo(cx - 95, cy + 12); g.lineTo(cx + 95, cy + 8); g.lineTo(cx + 68, cy + 44); g.lineTo(cx - 70, cy + 44); g.closePath(); g.fill(); g.stroke();
      g.fillRect(cx - 4, cy - 92, 8, 102);
      g.fillStyle = tema === 'kapal_batu' ? '#7a8691' : '#e8d8bc';
      g.beginPath(); g.moveTo(cx + 4, cy - 86); g.quadraticCurveTo(cx + 76 + goy, cy - 42, cx + 62, cy + 2); g.lineTo(cx + 4, cy - 6); g.closePath(); g.fill(); g.stroke();
    } else if (tema === 'lentera_ibu' || tema === 'girah_sunyi' || tema === 'nyale_subuh') {
      // Lentera / cahaya suci bersinar hangat
      const r = 46 + Math.sin(t * 3) * 6;
      const lg = g.createRadialGradient(cx, cy - 26, 6, cx, cy - 26, r);
      lg.addColorStop(0, '#fffaf0'); lg.addColorStop(0.5, aksen); lg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = lg; g.beginPath(); g.arc(cx, cy - 26, r, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#3a2117'; g.fillRect(cx - 16, cy - 46, 32, 42); g.strokeRect(cx - 16, cy - 46, 32, 42);
      g.fillStyle = '#ffe98a'; g.fillRect(cx - 10, cy - 40, 20, 30);
    } else if (tema === 'perahu_balik' || tema === 'kawah_api') {
      // Gunung Tangkuban Perahu (perahu terbalik) & pijar kawah
      g.fillStyle = '#2d1c22';
      g.beginPath(); g.moveTo(cx - 160, cy + 56); g.lineTo(cx - 88, cy - 44); g.lineTo(cx + 88, cy - 44); g.lineTo(cx + 160, cy + 56); g.closePath(); g.fill(); g.stroke();
      const lg = g.createRadialGradient(cx, cy - 46, 4, cx, cy - 46, 56);
      lg.addColorStop(0, '#ffe88a'); lg.addColorStop(0.5, 'rgba(255,110,36,0.7)'); lg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = lg; g.beginPath(); g.arc(cx, cy - 46, 56, 0, Math.PI * 2); g.fill();
    } else if (tema === 'seribu_candi' || tema === 'arca_putri' || tema === 'istana_durga' || tema === 'pura_senja') {
      // Siluet 3 Candi / Meru bertingkat
      for (const [ox, sc] of [[-96, 0.72], [0, 1.05], [96, 0.72]]) {
        g.save(); g.translate(cx + ox, cy + 44); g.scale(sc, sc);
        g.fillStyle = '#241a2b';
        for (let i = 0; i < 5; i++) {
          const w = 96 - i * 18;
          g.fillRect(-w / 2, -22 - i * 20, w, 20); g.strokeRect(-w / 2, -22 - i * 20, w, 20);
        }
        g.restore();
      }
    } else if (tema === 'ikan_emas' || tema === 'janji_pecah' || tema === 'naga_danau') {
      // Siluet Rumah Bolon Batak & kilau Naga/Ikan Emas di danau
      g.fillStyle = '#24181e';
      g.beginPath(); g.moveTo(cx - 86, cy - 58); g.quadraticCurveTo(cx, cy - 22, cx + 86, cy - 58); g.lineTo(cx + 72, cy + 6); g.lineTo(cx - 72, cy + 6); g.closePath(); g.fill(); g.stroke();
      g.fillRect(cx - 56, cy + 6, 112, 34);
      g.fillStyle = '#ffd766';
      g.beginPath(); g.ellipse(cx + goy * 4, cy + 56, 34, 11, 0, 0, Math.PI * 2); g.fill();
    } else if (tema === 'barong_api' || tema === 'cincin_kala') {
      // Siluet Gunungan / Topeng Agung Nusantara bercahaya emas
      g.fillStyle = '#26172e';
      g.beginPath(); g.moveTo(cx, cy - 96); g.quadraticCurveTo(cx + 76, cy - 22, cx + 52, cy + 44); g.lineTo(cx - 52, cy + 44); g.quadraticCurveTo(cx - 76, cy - 22, cx, cy - 96); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#ffd766'; g.beginPath(); g.arc(cx - 18, cy - 16, 7, 0, Math.PI * 2); g.arc(cx + 18, cy - 16, 7, 0, Math.PI * 2); g.fill();
    } else {
      // Gunungan klasik Nusantara + siluet pegunungan/lesung/gong
      g.fillStyle = '#2b1b18';
      g.beginPath(); g.moveTo(cx, cy - 88 + goy * 0.4); g.quadraticCurveTo(cx + 62, cy - 14, cx + 44, cy + 44); g.lineTo(cx - 44, cy + 44); g.quadraticCurveTo(cx - 62, cy - 14, cx, cy - 88 + goy * 0.4); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = aksen; g.beginPath(); g.arc(cx, cy - 12 + goy * 0.4, 16, 0, Math.PI * 2); g.fill();
    }
    g.restore();
  }

  // ---------- PEMUTAR DONGENG HIDUP ----------
  let el = null, canvas = null, ctx = null, judulEl = null, asalEl = null, teksEl = null, progEl = null, langkahEl = null;
  let aktif = null, audioEl = null, onSelesai = null, raf = 0;

  function pastikanDom() {
    if (el) return;
    el = document.getElementById('dongeng');
    if (!el) return;
    canvas = document.getElementById('dongengCanvas');
    ctx = canvas.getContext('2d');
    judulEl = document.getElementById('dongengJudul');
    asalEl = document.getElementById('dongengAsal');
    teksEl = document.getElementById('dongengTeks');
    progEl = document.getElementById('dongengProg');
    langkahEl = document.getElementById('dongengLangkah');
    document.getElementById('dongengLanjut').addEventListener('click', e => { e.stopPropagation(); lanjut(); });
    document.getElementById('dongengLewati').addEventListener('click', e => { e.stopPropagation(); tutup(); });
    el.addEventListener('pointerdown', e => { e.stopPropagation(); });
    el.addEventListener('click', e => { if (!e.target.closest('button')) lanjut(); });
  }

  function hentiAudio() {
    if (!audioEl) return;
    try { audioEl.pause(); audioEl.currentTime = 0; } catch { /* abaikan */ }
    audioEl = null;
  }

  function putarAdegan(idx, api) {
    hentiAudio();
    aktif.idx = idx;
    aktif.t = 0;
    aktif.autoT = 0;
    const a = aktif.kisah.adegan[idx];
    langkahEl.textContent = `Adegan ${idx + 1} / ${aktif.kisah.adegan.length}`;
    teksEl.textContent = api.teks(a.teks);
    teksEl.classList.remove('muncul'); void teksEl.offsetWidth; teksEl.classList.add('muncul');
    progEl.style.width = `${Math.round(((idx + 1) / aktif.kisah.adegan.length) * 100)}%`;

    const st = api.setelan ? api.setelan() : { suaraDialog: true, volSuara: 0.9 };
    if (!api.bisu() && st.suaraDialog !== false && (st.volSuara ?? 0.9) > 0.001) {
      const au = new Audio(`assets/suara/${a.file}`);
      au.volume = Math.max(0, Math.min(1, st.volSuara ?? 0.9));
      au.onended = () => { if (aktif && aktif.idx === idx) aktif.autoT = 1.25; };
      au.onerror = () => { if (aktif && aktif.idx === idx) aktif.autoT = 6.5; };
      audioEl = au;
      const p = au.play();
      if (p && p.catch) p.catch(() => { if (aktif && aktif.idx === idx) aktif.autoT = 6.5; });
    } else {
      aktif.autoT = 7.0;
    }
  }

  function loopAnim(now) {
    if (!aktif) return;
    const ini = aktif;
    const dt = Math.max(0, Math.min(0.05, (now - aktif.prev) / 1000));
    aktif.prev = now;
    aktif.t += dt;
    gambarAdegan(ctx, canvas.width, canvas.height, aktif.kisah, aktif.idx, aktif.t);
    if (aktif.autoT > 0) {
      aktif.autoT -= dt;
      if (aktif.autoT <= 0) lanjut();
    }
    // Tetap berputar sesudah adegan berganti sendiri; berhenti hanya kalau dongeng ini sudah ditutup.
    if (aktif === ini) raf = requestAnimationFrame(loopAnim);
  }

  function putar(bab, api, selesai) {
    pastikanDom();
    const k = KISAH.find(x => x.bab === bab);
    if (!k || !el) { if (selesai) selesai(); return false; }
    if (typeof SuaraNPC !== 'undefined') SuaraNPC.henti();
    onSelesai = selesai || null;
    aktif = { kisah: k, idx: 0, t: 0, autoT: 0, prev: performance.now(), api };
    api.aturMode('dongeng');
    judulEl.textContent = k.judul;
    asalEl.textContent = k.asal;
    el.hidden = false;
    putarAdegan(0, api);
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loopAnim);
    return true;
  }

  function lanjut() {
    if (!aktif || aktif.t < 0.35) return;
    if (aktif.idx + 1 < aktif.kisah.adegan.length) {
      putarAdegan(aktif.idx + 1, aktif.api);
    } else {
      tutup();
    }
  }

  function tutup() {
    if (!aktif) return;
    const cb = onSelesai, api = aktif.api;
    hentiAudio();
    cancelAnimationFrame(raf);
    aktif = null; onSelesai = null;
    if (el) el.hidden = true;
    if (api) api.aturMode('main');
    if (cb) cb();
  }

  function tombol(code) {
    if (!aktif) return;
    if (code === 'Escape') return tutup();
    if (['Space', 'Enter', 'KeyE', 'ArrowRight'].includes(code)) return lanjut();
  }

  return { KISAH, putar, lanjut, tutup, tombol, aktif: () => !!aktif };
})();
