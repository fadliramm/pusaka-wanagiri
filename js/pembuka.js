// Cerita pembuka: lima adegan yang memakai peta permainan sebagai latar.
// Kata "Jaka" otomatis diganti dengan nama pilihan pemain.
const Pembuka = (() => {
  const ADEGAN = [
    { peta: 'desa', x: 336, y: 270, geser: 26, teks: 'Di tepi hutan yang sangat tua, ada sebuah desa bernama Wanagiri. Sejak dahulu, para empu di desa itu terkenal pandai menempa besi.' },
    { peta: 'istana', x: 352, y: 130, keris: true, teks: 'Karya mereka yang paling agung adalah sebilah keris pusaka. Keris itu disimpan di keraton Kotaraja, dan dipercaya menjaga kedamaian negeri.' },
    { peta: 'istana', x: 352, y: 130, malam: 0.5, pencuri: true, teks: 'Lalu datanglah malam tanpa bulan. Sesosok bayangan besar menyelinap melewati para penjaga. Ketika fajar tiba, keris itu telah lenyap.' },
    { peta: 'hutan', x: 368, y: 560, malam: 0.3, geser: -20, musuh: [['tuyul', -62, 14], ['leak', 0, -14], ['tuyul', 58, 26]], teks: 'Sejak malam itu, hutan mulai terjaga. Tuyul berlarian di antara pepohonan, dan leak melayang mencari mangsa.' },
    { peta: 'desa', x: 136, y: 252, tokoh: true, teks: 'Pagi ini di Wanagiri, seorang anak pandai besi baru saja bangun tidur. Namanya Jaka. Ia belum tahu bahwa hidupnya akan segera berubah.' },
  ];

  function gambar(g, a, umur, time) {
    if (a.malam) { g.fillStyle = `rgba(10,10,38,${a.malam})`; g.fillRect(a.x - 700, a.y - 500, 1400, 1000); }
    if (a.keris) {
      const y = 78 + Math.round(Math.sin(time * 1.6) * 2);
      for (const [r, k] of [[34, 0.1], [24, 0.14], [14, 0.2]]) { g.fillStyle = `rgba(255,224,138,${k})`; g.beginPath(); g.arc(a.x, y, r + Math.sin(time * 3) * 2, 0, 6.3); g.fill(); }
      g.drawImage(Sprites.keris, a.x - 7, y - 24, 14, 48);
    }
    if (a.pencuri) {
      const s = Sprites.warnai(Sprites.buto.jalan[Math.floor(time * 3) % 2], '#0b0812'), x = Math.round(a.x + 10 + Math.min(70, umur * 11));
      g.globalAlpha = 0.85; g.drawImage(s, x - (s.width >> 1), 170 - s.height); g.globalAlpha = 1;
    }
  }
  return { ADEGAN, gambar };
})();
