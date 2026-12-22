// Bos Akhir Bab 8 — Batara Kala: lingkaran cahaya ritmis di lantai menutup mengikuti irama lesung & gong (terbaca secara visual!).
// Tebas tepat saat cincin menutup masuk ke zona emas -> Batara Kala tersedak (lumpuh) dan bisa ditebas!
const Kala = (() => {
  const HP_BABAK = 24, CX = 352, CY = 204, R_TARGET = 34;
  const PETUNJUK = [
    'Tebas TEPAT saat cincin cahaya mengecil sampai lingkaran emas di lantai! Terlalu cepat berarti ketukan itu hangus.',
    'Babak 2! Irama lesung & gong makin cepat, ditambah bola bayangan gerhana — jaga fokus!',
    'Babak terakhir! Dua ketukan beruntun — tebas tepat pada irama untuk memuntahkan matahari!',
  ];

  const baru = () => ({
    x: 352, y: 146, z: 0, hp: HP_BABAK * 3, penuh: HP_BABAK * 3, babak: 0,
    state: 'diam', t: 0, kedip: 0, jalan: 0,
    ritme: 0, durasi: 1.65, sudahBunyi: false, kenaKetuk: false, tebasLama: false, suksesKetuk: 0, serangT: 2.2,
  });
  const aktif = b => !!b && !['diam', 'kalah'].includes(b.state);
  const zonaPas = b => b.ritme >= 0.78 && b.ritme <= 1.08;

  function mulaiIrama(b) {
    b.state = 'irama'; b.ritme = 0; b.suksesKetuk = 0; b.sudahBunyi = false; b.kenaKetuk = false;
    b.durasi = [1.65, 1.42, 1.24][b.babak];
  }

  function mulai(b, api) {
    mulaiIrama(b); b.serangT = 2.0;
    api.pesan(PETUNJUK[0], 6);
  }

  function update(b, dt, api) {
    const p = api.player;
    b.kedip -= dt;
    if (!aktif(b)) return;
    b.jalan += dt;
    const menebas = p.tebas > 0 || p.putar > 0, tebasBaru = menebas && !b.tebasLama;
    b.tebasLama = menebas;

    if (b.state === 'lumpuh') {
      b.t -= dt;
      if (b.t <= 0) {
        mulaiIrama(b);
        api.pesan('Batara Kala pulih! Ikuti lagi irama lesung & gong!', 2.6);
      }
      return;
    }
    if (b.state === 'raung') {
      b.t -= dt;
      if (b.t <= 0) mulaiIrama(b);
      return;
    }

    // Irama cincin cahaya yang menutup (0 -> 1.15)
    b.ritme += dt / b.durasi;
    if (!b.sudahBunyi && b.ritme >= 0.85) {
      b.sudahBunyi = true;
      // Bunyi lesung + gong warga Nusantara
      api.nada(196, 130, 0.45, 'triangle', 0.14);
      api.nada(587, 523, 0.12, 'square', 0.06);
    }

    // Cek apakah Jaka menebas tepat pada irama (berfungsi dari mana saja di arena, termasuk layar sentuh!)
    // Yang dihitung hanya awal tebasan, jadi menebas asal-asalan menghanguskan ketukan.
    if (tebasBaru && !b.kenaKetuk && b.ritme > 0.5 && b.ritme < 0.78) {
      b.kenaKetuk = true; b.suksesKetuk = 0;
      api.bunyi('tang'); api.pop(CX, CY - 24, 'TERLALU CEPAT', '#c9b8e8');
    } else if (tebasBaru && zonaPas(b) && !b.kenaKetuk) {
      b.kenaKetuk = true;
      b.suksesKetuk++;
      const butuh = b.babak === 2 ? 2 : 1;
      api.bunyi('genta'); api.guncang(0.22); api.puff(CX, CY, '#ffd766', 14);
      if (b.suksesKetuk >= butuh) {
        b.state = 'lumpuh'; b.t = 4.5; b.y = 186;
        api.bunyi('hentak'); api.guncang(0.35);
        api.pop(b.x, b.y - 38, 'TERSEDAK!', '#ffd766');
        api.pesan('Batara Kala tersedak oleh gema lesung & gong! Tebas sekarang!', 3.2);
        return;
      } else {
        api.pop(CX, CY - 24, 'PAS! 1 LAGI!', '#ffd766');
        api.pesan('Tepat! Tahan satu ketukan lagi!', 1.6);
      }
    }

    if (b.ritme >= 1.15) {
      b.ritme = 0; b.sudahBunyi = false; b.kenaKetuk = false;
    }

    // Serangan bola gerhana di babak 2 & 3
    if (b.babak >= 1) {
      b.serangT -= dt;
      if (b.serangT <= 0) {
        b.serangT = b.babak === 1 ? 2.4 : 1.9;
        const a = Math.atan2(p.y - 8 - (b.y - 12), p.x - b.x);
        for (const off of b.babak === 1 ? [-0.24, 0.24] : [-0.3, 0, 0.3]) api.tembak(b.x, b.y - 12, a + off, 112);
      }
    }

    b.x = 352 + Math.sin(b.jalan * 1.1) * 44;
    b.y = 146;
    if (Math.abs(p.x - b.x) < 22 && Math.abs(p.y - b.y) < 16) api.lukai(b.x, b.y);
  }

  function tebas(b, kuat, api) {
    if (b.state !== 'lumpuh') {
      api.bunyi('tang');
      if (api.pop) api.pop(b.x, b.y - 40, 'IKUTI IRAMA!', '#ffd766');
      return;
    }
    b.hp -= kuat; b.kedip = 0.14; api.bunyi('kena'); api.puff(b.x, b.y - 24, '#ffd766', 8);
    if (api.pop) api.pop(b.x, b.y - 38, `-${kuat}`, kuat >= 4 ? '#ffd766' : '#fffaf0');
    const batas = HP_BABAK * (2 - b.babak);
    if (b.hp > batas) return;
    b.hp = batas; b.babak++; b.y = 146; api.kosongkan();
    if (b.babak === 3) {
      b.state = 'kalah'; api.guncang(0.55); api.bunyi('mati'); api.menang(); return;
    }
    b.state = 'raung'; b.t = 1.6; api.guncang(0.45); api.bunyi('raung'); api.pesan(PETUNJUK[b.babak], 5);
  }

  function draw(g, b, time, api) {
    const x = Math.round(b.x), y = Math.round(b.y), S = Sprites.kala;
    api.shadow(x, y, 26);
    const lemas = b.state === 'lumpuh' || b.state === 'kalah';
    const img = lemas ? S.lemas : (b.state === 'raung' || zonaPas(b)) ? S.raung : S.jalan[Math.floor(b.jalan * 4) % 2];
    const src = b.kedip > 0 ? Sprites.warnai(img, '#ffffff') : img;
    const getar = b.state === 'raung' ? Math.round(Math.sin(time * 55) * 2) : 0;
    g.drawImage(src, x - (src.width >> 1) + getar, y + 6 - src.height);
    if (b.state === 'lumpuh') {
      for (let i = 0; i < 3; i++) {
        const a = time * 4.5 + i * 2.1;
        g.fillStyle = '#ffe08a'; g.fillRect(Math.round(x + Math.cos(a) * 20) - 1, Math.round(y - 60 + Math.sin(a) * 4) - 1, 3, 3);
      }
    }
  }

  function drawLantai(g, b, time) {
    if (!aktif(b) || b.state !== 'irama') return;
    const pas = zonaPas(b);
    // Cincin target emas tetap di tengah arena (terbaca sangat jelas secara visual!)
    g.fillStyle = pas ? 'rgba(255, 224, 110, 0.34)' : 'rgba(242, 197, 92, 0.12)';
    g.beginPath(); g.arc(CX, CY, R_TARGET, 0, Math.PI * 2); g.fill();
    g.strokeStyle = pas ? '#ffffff' : '#f2c55c'; g.lineWidth = pas ? 4 : 2.5;
    g.beginPath(); g.arc(CX, CY, R_TARGET, 0, Math.PI * 2); g.stroke();

    // Cincin luar yang mengecil menuju cincin target mengikuti ketukan!
    const rLuar = Math.max(12, R_TARGET + (1 - Math.min(1.12, b.ritme)) * 78);
    g.strokeStyle = pas ? '#ffe88a' : 'rgba(255, 210, 110, 0.85)'; g.lineWidth = pas ? 4 : 2.5;
    g.beginPath(); g.arc(CX, CY, rLuar, 0, Math.PI * 2); g.stroke();
  }

  return { baru, mulai, aktif, update, tebas, draw, drawLantai, zonaPas, bar: Bos.bar };
})();
MulutKala.bos.modul = Kala;
