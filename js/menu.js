// Menu judul, menu jeda, pengisian nama, pengaturan, ekspor/impor, dan tempat menyimpan permainan.
const Simpanan = (() => {
  const KUNCI = 'pusaka-wanagiri', JUMLAH = 3, KUNCI_SETELAN = 'pusaka-wanagiri-setelan';
  const kunci = n => n ? `${KUNCI}-${n}` : KUNCI;
  const NAMA_AWAL = 'Jaka', PANJANG_NAMA = 12;
  const bersihNama = t => String(t || '').replace(/[^\p{L}\p{M}\p{N} .'-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, PANJANG_NAMA).trim() || NAMA_AWAL;

  const SETELAN_AWAL = { volMusik: 0.55, volSfx: 0.85, volSuara: 0.9, suaraDialog: true, dialogCepat: 'normal', minimap: true, sentuh: 'auto', tampilan: '3d' };
  function setelan() {
    try {
      const s = JSON.parse(localStorage.getItem(KUNCI_SETELAN));
      return { ...SETELAN_AWAL, ...(s && typeof s === 'object' ? s : {}) };
    } catch { return { ...SETELAN_AWAL }; }
  }
  function simpanSetelan(s) { try { localStorage.setItem(KUNCI_SETELAN, JSON.stringify(s)); return true; } catch { return false; } }

  function baca(n) {
    try {
      const d = JSON.parse(localStorage.getItem(kunci(n)));
      if (!d || !d.S || !d.peta) return null;
      d.S.nama = bersihNama(d.S.nama);
      return d;
    } catch { return null; }
  }
  function tulis(n, d) { try { localStorage.setItem(kunci(n), JSON.stringify(d)); return true; } catch { return false; } }

  const nomor = () => Array.from({ length: JUMLAH }, (_, i) => i + 1);
  const bab = q => q >= 51 ? 'Tamat' : q >= 46 ? 'Bab 8' : q >= 40 ? 'Bab 7' : q >= 34 ? 'Bab 6' : q >= 28 ? 'Bab 5' : q >= 27 ? 'Bagian Satu Selesai' : `Bab ${q <= 8 ? 1 : q <= 14 ? 2 : q <= 21 ? 3 : 4}`;
  const lama = w => { const m = Math.floor((w || 0) / 60); return m >= 60 ? `${Math.floor(m / 60)} jam ${m % 60} menit` : `${m} menit`; };
  const kapan = t => t ? new Date(t).toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
  const aman = d => !d || !d.S.quest || nomor().some(n => { const s = baca(n); return s && s.S.nama === d.S.nama && Math.abs((s.S.waktu || 0) - (d.S.waktu || 0)) < 30; });

  function ekspor(d) {
    const blob = new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'), url = URL.createObjectURL(blob);
    a.href = url; a.download = `${namaBerkas(d)}.json`; a.style.display = 'none';
    // Di HP unduhan sering baru dimulai sesudah pemain menjawab pertanyaan browser, jadi alamatnya dibiarkan hidup satu menit.
    document.body.append(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 60000);
  }
  const namaBerkas = d => `pusaka-wanagiri-${(d.S.nama || 'jaka').toLowerCase().replace(/\s+/g, '-')}`;
  // Berkas .txt, karena menu Bagikan di HP menolak .json. Isinya sama dan bisa diimpor.
  function berkasBagi(d) {
    try {
      const f = new File([JSON.stringify(d)], `${namaBerkas(d)}.txt`, { type: 'text/plain' });
      return navigator.canShare && navigator.canShare({ files: [f] }) ? f : null;
    } catch { return null; }
  }
  // Kode simpanan: satu baris teks yang bisa disalin lewat WhatsApp, catatan, atau email.
  const TANDA = 'WANAGIRI1:';
  function kode(d) {
    let s = ''; for (const b of new TextEncoder().encode(JSON.stringify(d))) s += String.fromCharCode(b);
    return TANDA + btoa(s);
  }
  // Menerima isi berkas .json/.txt maupun kode simpanan, termasuk bila ada teks lain di sekitarnya.
  function bacaTeks(teks) {
    try {
      const t = String(teks || ''), i = t.indexOf(TANDA);
      if (i >= 0) {
        const m = /^[A-Za-z0-9+/\s]+={0,2}/.exec(t.slice(i + TANDA.length));
        const s = atob(m[0].replace(/\s+/g, ''));
        return validasi(JSON.parse(new TextDecoder().decode(Uint8Array.from(s, c => c.charCodeAt(0)))));
      }
      return validasi(JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)));
    } catch { return null; }
  }
  function validasi(d) {
    if (!d || typeof d !== 'object' || !d.S || typeof d.S !== 'object' || typeof d.peta !== 'string') return null;
    if (typeof d.S.quest !== 'number' || !Number.isFinite(d.S.quest)) return null;
    d.S.nama = bersihNama(d.S.nama);
    return d;
  }

  return { baca, tulis, nomor, bab, lama, kapan, aman, bersihNama, NAMA_AWAL, PANJANG_NAMA, setelan, simpanSetelan, ekspor, berkasBagi, kode, bacaTeks };
})();

// api: { S, namaPeta(id), data(), mulai(d), baru(nama), muatUlang(d), keJudul(), lanjut(), suara(), bisu(), setelan(), ubahSetelan(k, v), bukaJurnal() }
function buatMenu(api) {
  const el = document.getElementById('menu'), judulEl = document.getElementById('judul');
  let layar = null, pilih = 0;
  const buat = (tag, kelas, teks) => { const e = document.createElement(tag); if (kelas) e.className = kelas; if (teks !== undefined) e.textContent = teks; return e; };

  function tampil(o, awal = 0) {
    if (previewTimer) { clearInterval(previewTimer); previewTimer = null; }
    layar = o; pilih = awal;
    while (o.isi[pilih] && o.isi[pilih].mati) pilih++;
    el.classList.toggle('lebar', !!o.lebar);
    el.replaceChildren();
    if (o.judul) {
      const kepala = buat('header'); kepala.append(buat('h2', '', o.judul));
      // Selalu terlihat walau isinya panjang, supaya pemain HP tidak perlu mencari tombol keluar di paling bawah.
      if (o.kembali) { const x = buat('button', 'silang', '✕'); x.type = 'button'; x.tabIndex = -1; x.setAttribute('aria-label', 'Tutup'); x.addEventListener('click', () => o.kembali()); kepala.append(x); }
      el.append(kepala);
    }
    if (o.info) el.append(buat('p', 'keterangan', o.info));
    if (o.nama) el.append(o.nama);
    if (o.ekstra) el.append(o.ekstra);
    o.isi.forEach((r, i) => {
      const b = buat('button'); b.type = 'button'; b.disabled = !!r.mati;
      b.append(buat('strong', '', r.nama)); if (r.ket) b.append(buat('small', '', r.ket));
      b.addEventListener('click', () => { pilih = i; r.lakukan(); });
      b.addEventListener('mouseenter', () => sorot(i)); b.addEventListener('focus', () => sorot(i));
      el.append(b);
    });
    if (o.kaki) el.append(buat('p', 'kaki', o.kaki));
    el.hidden = false; el.scrollTop = 0; sorot(pilih);
    if (o.nama) { o.nama.focus(); o.nama.select(); }
  }
  function sorot(i) { if (!layar || (layar.isi[i] && layar.isi[i].mati)) return; pilih = i; el.querySelectorAll(':scope > button').forEach((b, k) => { b.classList.toggle('aktif', k === i); if (k === i) b.scrollIntoView({ block: 'nearest' }); }); }
  let previewTimer = null;
  function tutup() { if (previewTimer) { clearInterval(previewTimer); previewTimer = null; } layar = null; el.classList.remove('lebar'); el.hidden = true; el.replaceChildren(); }

  function tombol(e) {
    if (!layar) return;
    const mengetik = e.target === layar.nama || ['INPUT', 'TEXTAREA'].includes(e.target.tagName);
    if (e.isComposing) return;
    if (e.code === 'Escape') { e.preventDefault(); if (layar.kembali && !e.repeat) layar.kembali(); return; }
    if (e.target.type === 'range') return;
    if (e.code === 'Enter' || e.code === 'NumpadEnter' || (!mengetik && ['Space', 'KeyE'].includes(e.code))) {
      e.preventDefault(); if (e.repeat) return;
      const r = mengetik ? layar.isi[0] : layar.isi[pilih];
      if (r && !r.mati) r.lakukan();
      return;
    }
    const arah = { ArrowUp: -1, ArrowDown: 1, ...(mengetik ? {} : { KeyW: -1, KeyS: 1 }) }[e.code];
    if (!arah) return;
    e.preventDefault();
    const n = layar.isi.length; if (!n) return;
    let i = pilih;
    do i = (i + arah + n) % n; while (layar.isi[i].mati && i !== pilih);
    sorot(i);
  }

  const baris = (d, nama) => d
    ? { nama: `${nama}: ${d.S.nama}`, ket: `${Simpanan.bab(d.S.quest)} · ${api.namaPeta(d.peta)} · bermain ${Simpanan.lama(d.S.waktu)}${d.kapan ? ` · ${Simpanan.kapan(d.kapan)}` : ''}` }
    : { nama: `${nama}: kosong`, ket: 'Belum ada permainan di sini.' };
  const tanya = (judul, info, ya, lakukan, kembali) => tampil({ judul, info, kembali, isi: [{ nama: 'Batal', lakukan: kembali }, { nama: ya, lakukan }] });

  // ---------- PENGATURAN ----------
  function pengaturan(kembali) {
    const st = api.setelan();
    const wrap = buat('div', 'setelanBox');
    const tambahSlider = (label, kunci, val) => {
      const row = buat('label', 'sliderRow');
      const sp = buat('span', '', `${label}: ${Math.round(val * 100)}%`);
      const inp = buat('input'); inp.type = 'range'; inp.min = 0; inp.max = 100; inp.value = Math.round(val * 100);
      inp.addEventListener('input', () => {
        const v = Number(inp.value) / 100;
        sp.textContent = `${label}: ${inp.value}%`;
        api.ubahSetelan(kunci, v);
      });
      row.append(sp, inp); wrap.append(row);
    };
    tambahSlider('Volume Musik Gamelan', 'volMusik', st.volMusik);
    tambahSlider('Volume Efek Suara', 'volSfx', st.volSfx);
    tambahSlider('Volume Suara Dialog NPC', 'volSuara', st.volSuara ?? 0.9);

    const dialogLabel = { normal: 'Normal', cepat: 'Cepat', instan: 'Instan' };
    const sentuhLabel = { auto: 'Otomatis (HP/Tablet)', nyala: 'Tampil', mati: 'Sembunyi' };
    const urutDialog = ['normal', 'cepat', 'instan'];
    const urutSentuh = ['auto', 'nyala', 'mati'];

    tampil({
      judul: 'Pengaturan', kembali, ekstra: wrap,
      isi: [
        { nama: `Tampilan: ${st.tampilan === '2d' ? '2D Pixel Klasik' : '2.5D Diorama (Semi-3D)'}`, ket: 'Beralih antara dunia 2.5D Tilt-Shift 3D dan 2D pixel klasik.', lakukan() { api.ubahSetelan('tampilan', st.tampilan === '2d' ? '3d' : '2d'); pengaturan(kembali); } },
        { nama: `Suara Dialog NPC: ${st.suaraDialog !== false ? 'Aktif (Bahasa Indonesia)' : 'Efek Ketik Klasik'}`, ket: 'Suara karakter Bahasa Indonesia sesuai persona tiap NPC & bos.', lakukan() { api.ubahSetelan('suaraDialog', st.suaraDialog === false); pengaturan(kembali); } },
        { nama: `Suara Keseluruhan: ${api.bisu() ? 'Mati' : 'Nyala'}`, lakukan() { api.suara(); pengaturan(kembali); } },
        { nama: `Kecepatan Teks Dialog: ${dialogLabel[st.dialogCepat] || 'Normal'}`, lakukan() { const n = urutDialog[(urutDialog.indexOf(st.dialogCepat) + 1) % urutDialog.length]; api.ubahSetelan('dialogCepat', n); pengaturan(kembali); } },
        { nama: `Peta Mini di Layar: ${st.minimap ? 'Tampil' : 'Sembunyi'}`, lakukan() { api.ubahSetelan('minimap', !st.minimap); pengaturan(kembali); } },
        { nama: `Gamepad Layar: ${sentuhLabel[st.sentuh] || 'Otomatis (HP/Tablet)'}`, ket: 'Default tersembunyi di PC/laptop, muncul otomatis di HP/tablet tanpa keyboard.', lakukan() { const n = urutSentuh[(urutSentuh.indexOf(st.sentuh) + 1) % urutSentuh.length]; api.ubahSetelan('sentuh', n); pengaturan(kembali); } },
        { nama: 'Kembali', lakukan: kembali },
      ],
      kaki: 'Pengaturan langsung tersimpan di browser.',
    });
  }

  // ---------- EKSPOR & IMPOR ----------
  const kotakKode = (isi, baca) => {
    const t = buat('textarea', 'kode'); t.value = isi; t.rows = 5; t.readOnly = baca; t.spellcheck = false;
    t.autocapitalize = 'off'; t.setAttribute('autocomplete', 'off'); t.setAttribute('aria-label', 'Kode simpanan');
    return t;
  };
  function cadangkan(d, kembali) {
    const ulang = () => cadangkan(d, kembali), bagi = Simpanan.berkasBagi(d);
    tampil({
      judul: 'Ekspor permainan', kembali,
      info: `${d.S.nama} · ${Simpanan.bab(d.S.quest)} · bermain ${Simpanan.lama(d.S.waktu)}`,
      isi: [
        { nama: 'Salin kode simpanan', ket: 'Paling mudah di HP: tempel ke WhatsApp atau catatan.', lakukan: () => salinKode(d, ulang) },
        ...(bagi ? [{ nama: 'Bagikan sebagai berkas', ket: 'Kirim lewat WhatsApp, email, atau Drive.', lakukan() {
          navigator.share({ files: [bagi], title: 'Simpanan Pusaka Wanagiri' }).catch(e => {
            if (e && e.name !== 'AbortError') tampil({ judul: 'Tidak bisa dibagikan', info: 'Browser ini menolak membagikan berkas. Pakai "Salin kode simpanan" saja.', kembali: ulang, isi: [{ nama: 'Kembali', lakukan: ulang }] });
          });
        } }] : []),
        { nama: 'Unduh berkas (.json)', ket: 'Masuk ke folder Unduhan / Download.', lakukan() {
          Simpanan.ekspor(d);
          tampil({ judul: 'Berkas sedang diunduh', info: 'Cek folder Unduhan / Download di perangkatmu. Kalau berkasnya tidak ada, pakai "Salin kode simpanan".', kembali: ulang, isi: [{ nama: 'Kembali', lakukan: ulang }] });
        } },
        { nama: 'Kembali', lakukan: kembali },
      ],
    });
  }
  function salinKode(d, kembali) {
    const kotak = kotakKode(Simpanan.kode(d), true);
    const layarKode = info => tampil({
      judul: 'Kode simpanan', info, nama: kotak, kembali,
      isi: [{ nama: 'Salin', lakukan: salin }, { nama: 'Kembali', lakukan: kembali }],
    });
    const hasil = ok => layarKode(ok ? 'Kode sudah tersalin! Tempel ke WhatsApp atau catatan, lalu di perangkat lain pilih "Impor simpanan".' : 'Browser tidak mengizinkan salin otomatis. Tekan lama kode di bawah, pilih semua, lalu salin.');
    function salin() {
      const cadangan = () => { kotak.focus(); kotak.select(); kotak.setSelectionRange(0, kotak.value.length); try { return document.execCommand('copy'); } catch { return false; } };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(kotak.value).then(() => hasil(true), () => hasil(cadangan()));
      else hasil(cadangan());
    }
    layarKode('Menyalin kode...'); salin();
  }

  // Input berkas harus terpasang di halaman; tanpa itu sebagian browser HP membuangnya sebelum berkas dipilih.
  let inputBerkas = null;
  function pilihBerkas(terima) {
    if (inputBerkas) inputBerkas.remove();
    // Tanpa penyaring jenis berkas: di banyak HP, .json tampak abu-abu dan tidak bisa dipilih kalau disaring.
    const inp = inputBerkas = document.createElement('input'); inp.type = 'file'; inp.hidden = true;
    inp.addEventListener('change', () => {
      const f = inp.files && inp.files[0]; if (!f) return;
      const pembaca = new FileReader();
      pembaca.onload = () => terima(pembaca.result);
      pembaca.onerror = () => terima('');
      pembaca.readAsText(f);
    });
    document.body.append(inp); inp.click();
  }
  function impor(kembali, sedangMain) {
    const ulang = () => impor(kembali, sedangMain);
    const terima = teks => {
      const d = Simpanan.bacaTeks(teks);
      if (!d) return tampil({ judul: 'Simpanan tidak terbaca', info: 'Pastikan berkas atau kodenya hasil ekspor Pusaka Wanagiri, dan kodenya tersalin utuh sampai akhir.', kembali: ulang, isi: [{ nama: 'Coba lagi', lakukan: ulang }] });
      const kini = sedangMain ? api.data() : Simpanan.baca(0);
      const hilang = Simpanan.aman(kini) ? '' : ` Permainan ${kini.S.nama} yang sekarang belum ada di tempat simpan, dan akan tergantikan.`;
      tampil({
        judul: 'Simpanan ditemukan!', kembali: ulang,
        info: `${d.S.nama} · ${Simpanan.bab(d.S.quest)} · ${api.namaPeta(d.peta)} · bermain ${Simpanan.lama(d.S.waktu)}.${hilang}`,
        isi: [
          { nama: 'Mainkan simpanan ini', lakukan() {
            if (!sedangMain) return api.mulai(d);
            if (!api.muatUlang(d)) tampil({ judul: 'Gagal memuat', info: 'Browser menolak menyimpan data.', kembali, isi: [{ nama: 'Kembali', lakukan: kembali }] });
          } },
          { nama: 'Batal', lakukan: ulang },
        ],
      });
    };
    tampil({
      judul: 'Impor simpanan', kembali,
      isi: [
        { nama: 'Tempel kode simpanan', ket: 'Kode dari menu Ekspor di perangkat lain.', lakukan() {
          const kotak = kotakKode('', false); kotak.placeholder = 'Tempel kode di sini (WANAGIRI1:...)';
          tampil({ judul: 'Tempel kode', nama: kotak, kembali: ulang, isi: [{ nama: 'Buka simpanan', lakukan: () => terima(kotak.value) }, { nama: 'Kembali', lakukan: ulang }] });
        } },
        { nama: 'Pilih berkas', ket: 'Berkas .json atau .txt hasil ekspor.', lakukan: () => pilihBerkas(terima) },
        { nama: 'Kembali', lakukan: kembali },
      ],
    });
  }

  // ---------- LAYAR JUDUL ----------
  function judul() {
    judulEl.append(el);
    const auto = Simpanan.baca(0), ada = auto || Simpanan.nomor().some(n => Simpanan.baca(n));
    tampil({
      isi: [
        ...(auto ? [{ ...baris(auto, 'Lanjutkan'), lakukan: () => api.mulai(auto) }] : []),
        { nama: 'Permainan baru', lakukan: () => baru(auto) },
        ...(ada ? [{ nama: 'Muat permainan', lakukan: () => muat(judul, false) }] : []),
        { nama: 'Impor simpanan', ket: 'Dari berkas atau kode simpanan perangkat lain.', lakukan: () => impor(judul, false) },
        { nama: 'Pengaturan', lakukan: () => pengaturan(judul) },
      ],
      kaki: '↑ ↓ pilih · Enter setuju · Gamepad & layar sentuh didukung',
    });
  }

  function baru(auto) {
    if (Simpanan.aman(auto)) return isiNama();
    tampil({
      judul: 'Permainan baru', kembali: judul,
      info: `Permainan terakhir ${auto.S.nama} belum ada di tempat simpan, dan akan tergantikan. Mau disimpan dulu?`,
      isi: [
        { nama: 'Simpan dulu', ket: 'Pilih salah satu tempat simpan.', lakukan: () => simpan(auto, () => baru(auto), isiNama) },
        { nama: 'Tidak perlu, mulai baru', lakukan: isiNama },
        { nama: 'Batal', lakukan: judul },
      ],
    });
  }

  function isiNama(modeUbah, kembaliKe) {
    const O = SpritesHD.KUSTOM_OPSI;
    const k = { ...SpritesHD.KUSTOM_AWAL, ...(modeUbah && api.S.kustom ? api.S.kustom : {}) };
    const arahUrut = ['down', 'right', 'up', 'left'];
    let arahIdx = 0, animFrame = 0, jalan = true;

    const inp = buat('input'); inp.type = 'text'; inp.maxLength = Simpanan.PANJANG_NAMA;
    inp.value = modeUbah ? api.S.nama : Simpanan.NAMA_AWAL;
    inp.autocomplete = 'off'; inp.spellcheck = false; inp.setAttribute('aria-label', 'Nama tokoh');

    const grid = buat('div', 'kustomGrid');
    const kiri = buat('div', 'kustomKiri');
    const kanan = buat('div', 'kustomKanan');

    const prevC = buat('canvas', 'kustomPrev'); prevC.width = 128; prevC.height = 160;
    const prevG = prevC.getContext('2d');
    const gambarPreview = () => {
      prevG.clearRect(0, 0, 128, 160);
      const img = SpritesHD.gambarKustom(k, arahUrut[arahIdx], jalan ? animFrame % 4 : 0);
      if (img) prevG.drawImage(img, 0, 0);
    };

    const ctrl = buat('div', 'kustomKontrol');
    const mkBtn = (txt, fn) => { const b = buat('button', '', txt); b.type = 'button'; b.addEventListener('click', fn); return b; };
    const btnJalan = mkBtn('Diam', () => { jalan = !jalan; btnJalan.textContent = jalan ? 'Diam' : 'Jalan'; gambarPreview(); });
    ctrl.append(
      mkBtn('◀ Putar', () => { arahIdx = (arahIdx + 3) % 4; gambarPreview(); }),
      btnJalan,
      mkBtn('Putar ▶', () => { arahIdx = (arahIdx + 1) % 4; gambarPreview(); }),
    );

    const genderBox = buat('div', 'kustomGender');
    const btnGender = [];
    const segarkanTombol = [];
    for (const g of O.gender) {
      const b = buat('button', '', `${g.id === 'laki' ? '♂ ' : '♀ '}${g.nama}`); b.type = 'button';
      b.addEventListener('click', () => {
        const lama = k.gender;
        k.gender = g.id;
        // Saran default ramah saat baru memilih gender (tetap menghargai nama kustom)
        if (!modeUbah && lama !== g.id) {
          if (g.id === 'perempuan' && inp.value === 'Jaka') inp.value = 'Sari';
          if (g.id === 'laki' && inp.value === 'Sari') inp.value = 'Jaka';
          if (g.id === 'perempuan' && k.rambut === 'pendek' && k.aksesoris === 'iket') { k.rambut = 'gondrong'; k.aksesoris = 'pita'; k.baju = 'merahMuda'; }
          if (g.id === 'laki' && k.rambut === 'gondrong' && k.aksesoris === 'pita') { k.rambut = 'pendek'; k.aksesoris = 'iket'; k.baju = 'biru'; }
        }
        segarkanSemua();
      });
      btnGender.push([g.id, b]); genderBox.append(b);
    }

    const btnAcak = mkBtn('✦ Acak Penampilan', () => {
      const acak = a => a[Math.random() * a.length | 0].id;
      k.rambut = acak(O.rambut); k.aksesoris = acak(O.aksesoris); k.baju = acak(O.baju);
      k.celanaModel = acak(O.celanaModel); k.celanaWarna = acak(O.celanaWarna); k.sepatu = acak(O.sepatu);
      segarkanSemua();
    });
    btnAcak.style.width = '100%'; btnAcak.style.fontSize = '14px'; btnAcak.style.padding = '5px 8px';

    kiri.append(prevC, ctrl, inp, genderBox, btnAcak);

    const buatKelompok = (judul, subList) => {
      const box = buat('div', 'kustomKel');
      box.append(buat('h3', '', judul));
      for (const [subLabel, kunci, daftar] of subList) {
        if (subLabel) box.append(buat('div', 'kustomSub', subLabel));
        const pil = buat('div', 'kustomPil');
        for (const o of daftar) {
          const b = buat('button'); b.type = 'button';
          const warna = o.c || o.warna;
          if (warna) { const sw = buat('span', 'swatch'); sw.style.background = warna; b.append(sw); }
          b.append(document.createTextNode(o.nama));
          b.addEventListener('click', () => { k[kunci] = o.id; segarkanSemua(); });
          segarkanTombol.push(() => b.classList.toggle('terpilih', k[kunci] === o.id));
          pil.append(b);
        }
        box.append(pil);
      }
      kanan.append(box);
    };

    buatKelompok('1. Rambut & Aksesoris', [
      ['Gaya Rambut (6 opsi)', 'rambut', O.rambut],
      ['Aksesoris Kepala (7 opsi)', 'aksesoris', O.aksesoris],
    ]);
    buatKelompok('2. Baju (7 warna · potongan menyesuaikan gender)', [
      ['', 'baju', O.baju],
    ]);
    buatKelompok('3. Celana (Panjang / Pendek & 6 warna)', [
      ['Model Bawahan', 'celanaModel', O.celanaModel],
      ['Warna Celana (6 opsi)', 'celanaWarna', O.celanaWarna],
    ]);
    buatKelompok('4. Sepatu / Sandal (6 opsi)', [
      ['', 'sepatu', O.sepatu],
    ]);

    function segarkanSemua() {
      for (const [gid, b] of btnGender) b.classList.toggle('terpilih', k.gender === gid);
      for (const fn of segarkanTombol) fn();
      gambarPreview();
    }

    grid.append(kiri, kanan);
    const balik = kembaliKe || judul;
    tampil({
      judul: modeUbah ? 'Ubah Penampilan Tokoh' : 'Buat Tokoh Petualangmu',
      lebar: true, ekstra: grid, kembali: balik,
      isi: [
        { nama: modeUbah ? 'Simpan Penampilan' : 'Mulai Petualangan', lakukan: () => {
          const namaBersih = Simpanan.bersihNama(inp.value);
          if (modeUbah) { api.ubahKustom(namaBersih, k); balik(); }
          else api.baru(namaBersih, k);
        } },
        { nama: 'Kembali', lakukan: balik },
      ],
    });
    segarkanSemua();
    previewTimer = setInterval(() => { if (jalan) { animFrame++; gambarPreview(); } }, 240);
  }

  // ---------- MENYIMPAN DAN MEMUAT ----------
  function simpan(d, kembali, selesai) {
    const ke = n => {
      const ok = Simpanan.tulis(n, { ...d, kapan: Date.now() });
      if (ok && selesai) return selesai();
      tampil({
        judul: ok ? 'Tersimpan!' : 'Gagal menyimpan', kembali,
        info: ok ? `Permainan ${d.S.nama} ada di Tempat ${n}. Kamu bisa melanjutkannya kapan saja lewat "Muat permainan".` : 'Browser ini menolak menyimpan data. Coba matikan mode penyamaran, atau pakai browser lain.',
        isi: [{ nama: 'Kembali', lakukan: kembali }],
      });
    };
    tampil({
      judul: 'Simpan permainan', kembali,
      isi: [
        ...Simpanan.nomor().map(n => {
          const s = Simpanan.baca(n), lain = s && (s.S.nama !== d.S.nama || (s.S.waktu || 0) > (d.S.waktu || 0));
          return { ...baris(s, `Tempat ${n}`), lakukan: () => lain ? tanya(`Ganti isi Tempat ${n}?`, `Permainan ${s.S.nama} (${Simpanan.bab(s.S.quest)}, ${Simpanan.lama(s.S.waktu)}) di tempat ini akan hilang.`, 'Ya, ganti', () => ke(n), () => simpan(d, kembali, selesai)) : ke(n) };
        }),
        { nama: 'Ekspor / cadangkan', ket: 'Pindahkan permainan ke HP atau laptop lain.', lakukan: () => cadangkan({ ...d, kapan: Date.now() }, () => simpan(d, kembali, selesai)) },
        { nama: 'Kembali', lakukan: kembali },
      ],
    });
  }

  function muat(kembali, sedangMain) {
    const kini = sedangMain ? api.data() : Simpanan.baca(0);
    const buka = d => {
      const jalan = () => {
        if (!sedangMain) return api.mulai(d);
        if (!api.muatUlang(d)) tampil({ judul: 'Gagal memuat', info: 'Browser ini menolak menyimpan data, jadi permainan lain tidak bisa dibuka.', kembali, isi: [{ nama: 'Kembali', lakukan: kembali }] });
      };
      if (d.otomatis || Simpanan.aman(kini)) return jalan();
      tanya('Muat permainan ini?', `Permainan ${kini.S.nama} yang terakhir belum ada di tempat simpan, dan akan hilang.`, 'Ya, muat', jalan, () => muat(kembali, sedangMain));
    };
    const auto = !sedangMain && Simpanan.baca(0);
    tampil({
      judul: 'Muat permainan', kembali,
      isi: [
        ...(auto ? [{ ...baris(auto, 'Otomatis'), lakukan: () => buka({ ...auto, otomatis: true }) }] : []),
        ...Simpanan.nomor().map(n => { const s = Simpanan.baca(n); return { ...baris(s, `Tempat ${n}`), mati: !s, lakukan: () => buka(s) }; }),
        { nama: 'Impor simpanan', ket: 'Dari berkas atau kode simpanan perangkat lain.', lakukan: () => impor(() => muat(kembali, sedangMain), sedangMain) },
        { nama: 'Kembali', lakukan: kembali },
      ],
    });
  }

  // ---------- MENU JEDA ----------
  function jeda(awal = 0) {
    document.body.append(el);
    const balik = i => () => jeda(i);
    const st = api.setelan();
    const gpAktif = st.sentuh === 'nyala';
    tampil({
      judul: 'Istirahat sejenak', kembali: api.lanjut,
      isi: [
        { nama: 'Lanjut bermain', lakukan: api.lanjut },
        { nama: 'Peta, Jurnal & Pustaka (P / Tab)', ket: 'Lihat peta, misi sampingan, ensiklopedia, & tantangan bos.', lakukan() { api.lanjut(); api.bukaJurnal(); } },
        { nama: 'Ubah Penampilan Tokoh', ket: 'Ganti nama, gender, rambut, aksesoris, baju, celana, atau sepatu.', lakukan: () => isiNama(true, balik(2)) },
        { nama: gpAktif ? 'Sembunyikan Gamepad Layar' : 'Tampilkan Gamepad Layar', ket: gpAktif ? 'Sedang tampil manual. Klik untuk kembali ke mode otomatis.' : 'Default tersembunyi di PC/laptop (muncul otomatis di HP/tablet).', lakukan() { api.ubahSetelan('sentuh', gpAktif ? 'auto' : 'nyala'); jeda(3); } },
        ...(api.bisaPenuh && api.bisaPenuh() ? [{ nama: api.sedangPenuh() ? 'Keluar Layar Penuh' : 'Layar Penuh (Fullscreen)', ket: 'Menyembunyikan bar browser Chrome di HP/tablet.', lakukan() { api.gantiLayarPenuh(); api.lanjut(); } }] : []),
        { nama: 'Simpan permainan', lakukan: () => simpan(api.data(), balik(4)) },
        { nama: 'Muat permainan', lakukan: () => muat(balik(5), true) },
        { nama: 'Pengaturan', ket: 'Volume musik & suara, kecepatan dialog, peta mini, gamepad layar.', lakukan: () => pengaturan(balik(6)) },
        { nama: 'Kembali ke layar judul', ket: 'Kemajuanmu disimpan otomatis dulu.', lakukan: api.keJudul },
      ],
      kaki: 'Permainan juga tersimpan otomatis. Simpanan ada di browser ini.',
    }, awal);
  }

  return { judul, jeda, tutup, tombol, el };
}
