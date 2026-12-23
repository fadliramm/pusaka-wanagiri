// Kontrol layar sentuh (HP/tablet) dan dukungan Gamepad / Controller.
const Kontrol = (() => {
  function buat(api) {
    const el = document.getElementById('sentuh');
    const pad = document.getElementById('padSentuh');
    const tombolBekal = document.getElementById('sentuhBekal');
    const arahAktif = new Set();
    let padId = null, padPusat = null;
    let gpPrev = {};

    // Deteksi HP/tablet atau perangkat tanpa keyboard fisik.
    // Laptop/PC (termasuk layar sentuh) punya pointer:fine / hover:hover sehingga gamepad layar tidak muncul otomatis.
    let pakaiKeyboard = false;
    addEventListener('keydown', e => {
      if (!pakaiKeyboard && e.isTrusted && e.code) {
        pakaiKeyboard = true;
        segarkanTampil();
      }
    }, { passive: true });

    function perangkatTanpaKeyboard() {
      if (pakaiKeyboard) return false;
      const ua = navigator.userAgent || '';
      const mobileUA = /Android|iPhone|iPad|iPod|IEMobile|Opera Mini|Mobile|Tablet/i.test(ua);
      const ipadOS = /Macintosh/i.test(ua) && (navigator.maxTouchPoints || 0) > 1;
      const coarseOnly = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches && window.matchMedia('(hover: none)').matches);
      const punyaMouse = !!(window.matchMedia && window.matchMedia('(any-pointer: fine)').matches);
      if (mobileUA || ipadOS) return true;
      return coarseOnly && !punyaMouse;
    }

    function segarkanTampil() {
      const st = api.setelan().sentuh || 'auto';
      const pakaiSentuh = st === 'nyala' || (st === 'auto' && perangkatTanpaKeyboard());
      const tampil = api.mode() === 'main' && pakaiSentuh;
      document.body.classList.toggle('pakaiSentuh', pakaiSentuh);
      el.hidden = !tampil;
      document.body.classList.toggle('sentuhAktif', tampil);
      if (tampil) {
        const bTebas = document.getElementById('btnTebas');
        if (bTebas) bTebas.hidden = !api.S.golok;
        if (tombolBekal) tombolBekal.hidden = !api.S.bekal;
        segarkanAksi();
      }
    }

    // Tombol interaksi hanya tampil di dekat orang atau benda, dengan kata kerja yang sesuai.
    const KATA = [
      [/^Peti/, 'Buka'], [/^(Pohon Pisang|Bunga)/, 'Petik'], [/^(Sumur|Gentong|Pancuran)/, 'Minum'],
      [/^(Wayang Kulit|Benang|Sisik|Bahan|Tanda Damai|Kain Songket|Kerang|Lentera Induk)/, 'Ambil'],
      [/^(Pintu Candi|Gerbang|Gua|Mulut Kawah|Jalan Turun|Kapal Batu)/, 'Masuk'],
      [/^(Lentera|Obor|Tungku Tua)/, 'Nyalakan'], [/^(Genta|Lonceng|Bale Kulkul Pura)/, 'Bunyikan'],
      [/^Cermin Perunggu/, 'Putar'], [/^Tuas/, 'Tarik'], [/^Pintu Air/, 'Buka'], [/^Meriam/, 'Tembak'], [/^Lesung/, 'Pukul'],
      [/^(Prasasti|Papan)/, 'Baca'], [/^(Nelayan|Buto Ijo)/, 'Bicara'], [/^Batu Nyale/, 'Sentuh'],
    ];
    const kata = t => t.id ? 'Bicara' : (KATA.find(k => k[0].test(t.name || '')) || [0, 'Periksa'])[1];
    const bAksi = document.getElementById('btnInteraksi'), bMakan = document.getElementById('btnMakan');
    let makanLama = '', terakhirDekat = 0;
    function segarkanAksi() {
      if (el.hidden) return;
      const t = api.nearest(), kini = performance.now();
      if (t) {
        terakhirDekat = kini;
        const k = kata(t);
        if (bAksi.textContent !== k) bAksi.textContent = k;
        bAksi.hidden = false;
      } else if (kini - terakhirDekat > 250) bAksi.hidden = true; // jeda singkat supaya tidak berkedip atau meleset disentuh
      const m = api.makanan(), kunci = m ? `${m.id}/${m.n}` : '';
      if (kunci !== makanLama) {
        makanLama = kunci;
        bMakan.innerHTML = m ? `<img src="${m.ikon}" alt="">${m.n}` : '';
      }
      bMakan.hidden = !m;
      const jeda = api.jedaBekal() > 0 ? '.45' : '';
      if (tombolBekal && tombolBekal.style.opacity !== (jeda && '0.45')) tombolBekal.style.opacity = jeda;
    }

    function aturArah(dx, dy) {
      arahAktif.clear();
      if (dx < -0.3) arahAktif.add('left');
      if (dx > 0.3) arahAktif.add('right');
      if (dy < -0.3) arahAktif.add('up');
      if (dy > 0.3) arahAktif.add('down');
      const knob = pad.querySelector('.knob');
      if (knob) knob.style.transform = `translate(${Math.max(-28, Math.min(28, dx * 28))}px, ${Math.max(-28, Math.min(28, dy * 28))}px)`;
    }

    if (pad) {
      pad.addEventListener('pointerdown', e => {
        e.stopPropagation(); e.preventDefault();
        api.siapkanSuara();
        padId = e.pointerId;
        pad.setPointerCapture(padId);
        const r = pad.getBoundingClientRect();
        padPusat = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        aturArah((e.clientX - padPusat.x) / 36, (e.clientY - padPusat.y) / 36);
      });
      pad.addEventListener('pointermove', e => {
        if (e.pointerId !== padId || !padPusat) return;
        e.stopPropagation();
        aturArah((e.clientX - padPusat.x) / 36, (e.clientY - padPusat.y) / 36);
      });
      const lepas = e => {
        if (e.pointerId !== padId) return;
        padId = null; padPusat = null; aturArah(0, 0);
      };
      pad.addEventListener('pointerup', lepas);
      pad.addEventListener('pointercancel', lepas);
    }

    document.getElementById('tombolTas').addEventListener('pointerdown', e => {
      e.stopPropagation(); e.preventDefault(); api.siapkanSuara();
      if (api.mode() === 'main') api.bukaTas();
    });

    // Tombol aksi layar sentuh
    el.addEventListener('pointerdown', e => {
      const b = e.target.closest('button'); if (!b) return;
      e.stopPropagation(); e.preventDefault();
      api.siapkanSuara();
      const a = b.dataset.aksi;
      if (a === 'tebas') api.mulaiTahanSerang();
      else if (a === 'bicara') api.action();
      else if (a === 'guling') api.guling();
      else if (a === 'makan') api.pakaiCepat();
      else if (a === 'b1' || a === 'b2' || a === 'b3') api.lempar(Number(a[1]) - 1);
    });
    el.addEventListener('pointerup', e => {
      const b = e.target.closest('button');
      if (b && b.dataset.aksi === 'tebas') { e.stopPropagation(); api.lepasTahanSerang(); }
    });
    el.addEventListener('pointercancel', e => {
      const b = e.target.closest('button');
      if (b && b.dataset.aksi === 'tebas') api.lepasTahanSerang();
    });

    // Polling Gamepad API tiap frame
    let gpArah = new Set();
    function updateGamepad() {
      gpArah.clear();
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const g = pads && Array.from(pads).find(Boolean);
      if (!g) return;
      const ax = g.axes[0] || 0, ay = g.axes[1] || 0;
      const btn = i => !!(g.buttons[i] && g.buttons[i].pressed);
      const baru = i => btn(i) && !gpPrev[i];
      const lepas = i => !btn(i) && gpPrev[i];

      if (ax < -0.35 || btn(14)) gpArah.add('left');
      if (ax > 0.35 || btn(15)) gpArah.add('right');
      if (ay < -0.35 || btn(12)) gpArah.add('up');
      if (ay > 0.35 || btn(13)) gpArah.add('down');

      const m = api.mode();
      if (m === 'main') {
        if (baru(0)) api.action();                     // A: bicara / interaksi
        if (baru(2)) api.mulaiTahanSerang();           // X: tebas / tahan tebasan pamor
        if (lepas(2)) api.lepasTahanSerang();
        if (baru(1)) api.guling();                     // B: guling / menghindar
        if (baru(3)) api.pakaiCepat();                 // Y: makan cepat
        if (baru(4)) api.gantiCepat();                 // LB: ganti item cepat Q
        if (baru(5)) api.bukaTas();                    // RB: tas
        if (baru(8)) api.bukaJurnal();                 // Select: peta & jurnal
        if (baru(9)) api.bukaJeda();                   // Start: jeda
      } else if (m === 'dialog' || m === 'cerita' || m === 'tamat' || m === 'kalah') {
        if (baru(0) || baru(2)) api.action();
      } else if (m === 'jurnal') {
        if (baru(1) || baru(8) || baru(9)) api.tutupJurnal();
        if (baru(4) || baru(14)) api.tombolJurnal('ArrowLeft');
        if (baru(5) || baru(15)) api.tombolJurnal('ArrowRight');
      }

      for (let i = 0; i < g.buttons.length; i++) gpPrev[i] = btn(i);
    }

    function arah() {
      const out = new Set(arahAktif);
      for (const a of gpArah) out.add(a);
      return out;
    }

    return { arah, updateGamepad, segarkanTampil, segarkanAksi };
  }

  return { buat };
})();
