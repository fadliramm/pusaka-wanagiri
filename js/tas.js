// Tas Jaka, daftar barang, dan panel toko.
const BARANG = {
  pisang: { nama: 'Pisang', ket: 'Memulihkan 1 melati.', harga: 4, tumpuk: 5, sehat: 1 },
  kelapa: { nama: 'Kelapa muda', ket: 'Memulihkan 1 melati dan membuat Jaka berlari cepat selama 12 detik.', harga: 7, tumpuk: 3, sehat: 1, cepat: 12 },
  nasi: { nama: 'Nasi bungkus', ket: 'Memulihkan 3 melati.', harga: 10, tumpuk: 3, sehat: 3 },
  ikan: { nama: 'Ikan bakar', ket: 'Memulihkan 2 melati.', harga: 7, tumpuk: 4, sehat: 2 },
  ubi: { nama: 'Ubi bakar', ket: 'Memulihkan 2 melati.', harga: 6, tumpuk: 4, sehat: 2 },
  wedang: { nama: 'Wedang jahe', ket: 'Memulihkan 4 melati.', harga: 12, tumpuk: 3, sehat: 4 },
  sate: { nama: 'Sate', ket: 'Memulihkan 5 melati.', harga: 15, tumpuk: 3, sehat: 5 },
  jamu: { nama: 'Jamu', ket: 'Memulihkan semua melati.', harga: 18, tumpuk: 2, sehat: 99 },
};
// Barang istimewa: hanya dijual sekali.
const ISTIMEWA = {
  tas: { nama: 'Tas anyaman besar', ket: 'Isi tas bertambah dari 8 menjadi 12 tempat.', harga: 40, ada: s => s.tasMaks < 12, beli(s) { s.tasMaks = 12; }, pesan: 'Tas Jaka sekarang lebih besar!' },
  rompi: { nama: 'Rompi wulung', ket: 'Sesudah terluka, Jaka kebal sedikit lebih lama.', harga: 80, ada: s => !s.rompi, beli(s) { s.rompi = true; }, pesan: 'Rompi wulung pas sekali di badan Jaka!' },
  terompah: { nama: 'Terompah gunung', ket: 'Jaka berjalan sedikit lebih cepat untuk seterusnya.', harga: 60, ada: s => !s.terompah, beli(s) { s.terompah = true; }, pesan: 'Langkah Jaka sekarang lebih ringan!' },
  jimat: { nama: 'Jimat kerang', ket: 'Nyawa Jaka bertambah satu melati untuk seterusnya.', harga: 45, ada: s => !s.jimat, beli(s) { s.jimat = true; s.maks++; s.nyawa = s.maks; }, pesan: 'Nyawa Jaka bertambah satu melati!' },
};

// Layanan yang sama di tiap desa
const Layanan = {
  penginapan: (s, nama, salam) => ({
    lines: [s.bonus > 0 ? 'Badanmu masih segar, Jaka. Tapi kamarnya selalu siap.' : salam], senyap: true,
    after(api) {
      const gratis = s.koin < 5;
      api.tas.tanya(nama, [
        { nama: gratis ? 'Menginap gratis' : 'Menginap', harga: gratis ? 0 : 5, ket: 'Nyawa pulih, ditambah 2 melati emas. Kalau pingsan, Jaka akan bangun di sini.', lakukan() { if (!gratis) s.koin -= 5; api.tidur(); } },
        { nama: 'Lain kali saja', ket: 'Kembali ke desa.' },
      ]);
    },
  }),
  TUJUAN: [
    { id: 'desa', nama: 'Desa Wanagiri', ket: 'Kampung halaman Jaka, di tepi hutan.', buka: () => true },
    { id: 'karang', nama: 'Karang Segara', ket: 'Desa nelayan di pesisir.', buka: s => s.quest >= 9 },
    { id: 'argasari', nama: 'Argasari', ket: 'Desa penenun di kaki gunung.', buka: s => s.quest >= 14 },
    { id: 'kotaraja', nama: 'Kotaraja', ket: 'Ibu kota kerajaan.', buka: s => s.quest >= 21 },
    { id: 'toba', nama: 'Danau Toba (Perahu)', ket: 'Desa tepi danau di Sumatra Utara — menyeberang dengan perahu.', buka: s => s.bab5 || s.quest >= 28 },
    { id: 'girah', nama: 'Desa Girah (Perahu)', ket: 'Desa sunyi di timur Jawa & Bali — mencari Cahaya Welas.', buka: s => s.quest >= 33 },
    { id: 'sade', nama: 'Desa Sade, Lombok (Perahu)', ket: 'Desa Sasak di cakrawala timur — mencari Cahaya Fajar.', buka: s => s.quest >= 39 },
    { id: 'gerhana', nama: 'Wanagiri dalam Gerhana', ket: 'Matahari ditelan Batara Kala! Semua sahabat berkumpul di Wanagiri.', buka: s => s.quest >= 45 && s.quest < 51 },
  ],
  pedati(s, disini) {
    const ke = Layanan.TUJUAN.filter(t => t.id !== disini && t.buka(s));
    const perahu = ['toba', 'girah', 'sade'].includes(disini);
    if (!ke.length) return { lines: ['Pedatiku siap jalan kapan saja. Sayangnya belum ada tujuan untukmu sekarang.'] };
    const judul = disini === 'toba' ? 'Perahu Solu Pak Sitorus' : disini === 'girah' ? 'Perahu Pak Ketut' : disini === 'sade' ? 'Perahu Cadik Pak Lalu' : 'Pedati & Perahu Pak Kusir';
    return {
      lines: [perahu ? 'Mau menyeberang ke mana, Jaka? Perahuku siap berlayar!' : 'Mau diantar ke mana, Jaka? Untukmu, gratis!'],
      senyap: true,
      after(api) {
        api.tas.tanya(judul, [...ke.map(t => ({ nama: t.nama, ket: t.ket, lakukan() { api.pindah(t.id); } })), { nama: 'Tidak jadi', ket: 'Tetap di sini.' }]);
      },
    };
  },
};

// api disediakan oleh game.js
function buatTas(api) {
  const { S, player } = api, panel = document.getElementById('panel');
  let jenis = null, pilih = 0, info = '', opsi = null, tab = 'beli';

  const ikon = {};
  for (const id in Sprites.barang) ikon[id] = Sprites.barang[id].toDataURL();
  const gambar = id => `<img src="${ikon[id]}" alt="">`;

  // ---------- ISI TAS ----------
  const jumlah = id => S.tas.reduce((n, t) => n + (t.id === id ? t.n : 0), 0);

  // Mengembalikan jumlah yang tidak muat.
  function tambah(id, n = 1) {
    while (n > 0) {
      const t = S.tas.find(t => t.id === id && t.n < BARANG[id].tumpuk);
      if (t) t.n++;
      else if (S.tas.length < S.tasMaks) S.tas.push({ id, n: 1 });
      else break;
      n--;
    }
    if (!S.cepat && jumlah(id)) S.cepat = id;
    return n;
  }
  function kurangi(t) {
    if (--t.n <= 0) S.tas.splice(S.tas.indexOf(t), 1);
    if (S.cepat && !jumlah(S.cepat)) S.cepat = S.tas.length ? S.tas[0].id : null;
  }

  // Mengembalikan pesan untuk pemain.
  function pakai(id) {
    const b = BARANG[id], t = [...S.tas].reverse().find(t => t.id === id);
    if (!t) return 'Tas Jaka tidak berisi makanan.';
    if (S.nyawa >= S.maks && !(b.cepat && player.cepat <= 0)) return 'Nyawa Jaka masih penuh. Simpan saja dulu.';
    S.nyawa = Math.min(S.maks, S.nyawa + b.sehat);
    if (b.cepat) player.cepat = b.cepat;
    kurangi(t); api.bunyi('sehat'); api.simpan();
    return `Jaka memakai ${b.nama.toLowerCase()}.`;
  }
  function pakaiCepat() { api.pesan(S.cepat ? pakai(S.cepat) : 'Tas Jaka tidak berisi makanan.', 2); }
  function gantiCepat() {
    const jenis = [...new Set(S.tas.map(t => t.id))];
    if (jenis.length <= 1) { api.pesan(jenis.length ? `Bekal cepat: ${BARANG[jenis[0]].nama}.` : 'Tas Jaka kosong.', 1.6); return; }
    const i = jenis.indexOf(S.cepat);
    S.cepat = jenis[(i + 1) % jenis.length];
    api.bunyi('koin');
    api.pesan(`Makan cepat diganti ke ${BARANG[S.cepat].nama}.`, 1.8);
  }

  // ---------- PANEL ----------
  function baris() {
    if (jenis === 'pilihan') return opsi.isi;
    if (tab === 'jual') return S.tas.map(t => ({ id: t.id, t, nama: BARANG[t.id].nama, ket: `Punya ${t.n}. Dijual satu per satu.`, harga: Math.floor(BARANG[t.id].harga / 2) }));
    const b = opsi.barang.map(id => ({ id, nama: BARANG[id].nama, ket: BARANG[id].ket, harga: BARANG[id].harga, punya: jumlah(id) }));
    for (const id of opsi.istimewa) if (ISTIMEWA[id].ada(S)) b.push({ id, ...ISTIMEWA[id] });
    return b;
  }

  function gambarPanel() {
    const koin = `<span class="koin">${gambar('koin')}${S.koin}</span><button class="silang" data-a="tutup" aria-label="Tutup">✕</button>`;
    let isi, aksi = '';
    if (jenis === 'tas') {
      pilih = Math.min(pilih, S.tasMaks - 1);
      const t = S.tas[pilih], b = t && BARANG[t.id];
      const slot = Array.from({ length: S.tasMaks }, (_, i) => {
        const s = S.tas[i];
        return `<button class="slot${i === pilih ? ' aktif' : ''}" data-i="${i}" aria-label="${s ? BARANG[s.id].nama : 'Kosong'}">${s ? gambar(s.id) + `<b>${s.n}</b>${s.id === S.cepat ? '<i><span class="tuts">Q</span></i>' : ''}` : ''}</button>`;
      }).join('');
      const alat = [S.golok && ((S.golok > 1 ? 'Golok Pamor' : 'Golok Wesi') + (S.asah ? ' bermutiara' : '') + (S.gunungan ? ' berkah gunungan' : '') + (S.songketBerkah ? ' balut songket' : '')), S.bekal && 'Tiga bekal Timun Mas', S.kantong === 1 && 'Kantong uang Pak Tani', S.quest === 7 && 'Keris pusaka', S.lentera && 'Lentera Ibu', S.quest < 26 && S.batu2 && 'Batu Pamor Samudra', S.torak && !S.kain && 'Torak Dayang Sumbi', S.kain && 'Kain Fajar', S.quest < 26 && S.batu3 && 'Batu Pamor Gunung', S.quest === 26 && 'Tiga batu pamor', S.quest === 25 && 'Mantra Jonggrang', S.rompi && 'Rompi wulung', S.wayang > 0 && !S.gunungan && `${S.wayang} wayang kulit`, S.terompah && 'Terompah gunung', S.jimat && 'Jimat kerang', S.edelweis > 0 && !S.jamuAkar && `${S.edelweis} edelweis`, S.mutiara > 0 && !S.asah && `${S.mutiara} mutiara`, S.sisik > 0 && S.quest < 32 && `${S.sisik} sisik emas`, S.benang > 0 && !S.ulosBerkah && `${S.benang} benang ulos`, S.cahayaJanji && 'Cahaya Janji', S.penawar > 0 && S.quest < 38 && `${S.penawar} bahan penawar`, S.kamboja > 0 && !S.kambojaBerkah && `${S.kamboja} kamboja`, S.cahayaWelas && 'Cahaya Welas', S.tandaDamai > 0 && S.quest < 44 && `${S.tandaDamai} tanda damai`, S.songket > 0 && !S.songketBerkah && `${S.songket} songket`, S.cahayaFajar && 'Cahaya Fajar'].filter(Boolean);
      isi = `<header><h2>Tas Jaka</h2>${koin}</header><div class="kisi">${slot}</div>
        <div class="rincian"><strong>${b ? b.nama : 'Tempat kosong'}</strong><p>${b ? b.ket : 'Beli makanan di pedagang, petik pisang, atau buka peti.'}</p></div>
        <div class="tombol"><button data-a="pakai"${b ? '' : ' disabled'}>Pakai<span class="tuts"> (E)</span></button><button data-a="cepat"${b ? '' : ' disabled'}>Jadikan makan cepat<span class="tuts"> (Q)</span></button><button data-a="tutup">Tutup<span class="tuts"> (I)</span></button></div>
        <p class="alat">Perlengkapan: ${alat.join(', ') || 'belum ada'}</p>`;
    } else {
      const b = baris();
      pilih = Math.max(0, Math.min(pilih, b.length - 1));
      const daftar = b.map((r, i) => `<button class="baris${i === pilih ? ' aktif' : ''}" data-i="${i}">${r.id ? gambar(r.id) : ''}<span><strong>${r.nama}</strong>${r.punya ? ` <em>punya ${r.punya}</em>` : ''}<small>${r.ket}</small></span>${r.harga === undefined ? '' : `<span class="koin">${gambar('koin')}${r.harga}</span>`}</button>`).join('');
      const tabs = jenis === 'toko' ? `<nav><button data-tab="beli" class="${tab === 'beli' ? 'aktif' : ''}">Beli</button><button data-tab="jual" class="${tab === 'jual' ? 'aktif' : ''}">Jual</button></nav>` : '';
      isi = `<header><h2>${opsi.judul}</h2>${koin}</header>${tabs}<div class="daftar">${daftar || '<p class="alat">Tas Jaka kosong.</p>'}</div>
        <p class="alat tuts">↑ ↓ pilih · E ${jenis === 'toko' ? tab + ' · ← → ganti Beli/Jual' : 'setuju'} · Esc keluar</p>`;
      if (jenis === 'toko') aksi = `<div class="tombol"><button data-a="setuju"${b.length ? '' : ' disabled'}>${tab === 'jual' ? 'Jual' : 'Beli'}<span class="tuts"> (E)</span></button><button data-a="tutup">Selesai<span class="tuts"> (Esc)</span></button></div>`;
    }
    panel.innerHTML = api.teks(isi + `<footer><p class="info" role="status">${info}</p>${aksi}</footer>`);
    const aktif = panel.querySelector('.baris.aktif');
    if (aktif) aktif.scrollIntoView({ block: 'nearest' });
  }

  function buka(j, o) {
    jenis = j; opsi = o || null; pilih = 0; tab = 'beli'; info = '';
    ditekan = false; dibuka = performance.now();
    api.aturMode('panel'); panel.hidden = false; panel.scrollTop = 0; gambarPanel();
  }
  function tutup() { panel.hidden = true; jenis = null; api.aturMode('main'); api.simpan(); }

  function setuju() {
    info = '';
    if (jenis === 'tas') { const t = S.tas[pilih]; if (t) info = pakai(t.id); return gambarPanel(); }
    const r = baris()[pilih];
    if (!r) return;
    if (jenis === 'pilihan') { tutup(); if (r.lakukan) r.lakukan(); return; }
    if (tab === 'jual') { kurangi(r.t); S.koin += r.harga; api.bunyi('koin'); info = `${r.nama} terjual.`; }
    else if (S.koin < r.harga) info = `Koin belum cukup. Kurang ${r.harga - S.koin} lagi.`;
    else if (ISTIMEWA[r.id]) { S.koin -= r.harga; r.beli(S); api.bunyi('penting'); info = r.pesan; }
    else if (tambah(r.id)) info = 'Tas Jaka sudah penuh.';
    else { S.koin -= r.harga; api.bunyi('koin'); info = `${r.nama} masuk ke tas.`; }
    api.simpan(); gambarPanel();
  }
  function pasangCepat() { const t = S.tas[pilih]; if (t) { S.cepat = t.id; info = `${BARANG[t.id].nama} sekarang jadi makan cepat.`; } gambarPanel(); }
  function gantiTab(t) { tab = t; pilih = 0; info = ''; gambarPanel(); }

  function tombol(kode, arah) {
    if (kode === 'Escape' || (kode === 'KeyI' && jenis === 'tas')) return tutup();
    if (['KeyE', 'Enter', 'Space'].includes(kode)) return setuju();
    if (kode === 'KeyQ' && jenis === 'tas') return pasangCepat();
    if (!arah) return;
    if (jenis === 'tas') {
      const n = pilih + { left: -1, right: 1, up: -4, down: 4 }[arah];
      if (n >= 0 && n < S.tasMaks) pilih = n;
    } else if (arah === 'up' || arah === 'down') { const n = baris().length || 1; pilih = (pilih + (arah === 'up' ? n - 1 : 1)) % n; }
    else if (jenis === 'toko') return gantiTab(tab === 'beli' ? 'jual' : 'beli');
    info = ''; gambarPanel();
  }

  // Ketukan yang menutup dialog tidak boleh ikut memencet panel yang baru terbuka di bawah jari.
  let ditekan = false, dibuka = 0;
  panel.addEventListener('pointerdown', e => { ditekan = performance.now() - dibuka > 350; e.stopPropagation(); });
  panel.addEventListener('click', e => {
    const b = e.target.closest('button'), sah = ditekan || e.detail === 0;
    ditekan = false;
    if (!b || !sah) return;
    if (b.dataset.tab) return gantiTab(b.dataset.tab);
    if (b.dataset.a) return { pakai: setuju, setuju, cepat: pasangCepat, tutup }[b.dataset.a]();
    const i = +b.dataset.i, sama = i === pilih;
    pilih = i; info = '';
    // Di toko, klik pertama memilih dan klik kedua membeli.
    if (jenis === 'pilihan' || (jenis === 'toko' && sama)) setuju(); else gambarPanel();
  });

  return {
    tambah, jumlah, pakaiCepat, gantiCepat, tombol,
    bukaTas: () => buka('tas'),
    bukaToko: (judul, barang, istimewa) => buka('toko', { judul, barang, istimewa }),
    tanya: (judul, isi) => buka('pilihan', { judul, isi }),
  };
}
