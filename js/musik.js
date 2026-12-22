// Musik bernuansa gamelan pelog + suling bambu + suasana alam prosedural.
const Musik = (() => {
  // Laras pelog (perkiraan), dalam sen dari nada dasar.
  const PELOG = [0, 0, 120, 270, 540, 670, 785, 950];
  const nada = (n, oktaf = 0) => 294 * Math.pow(2, PELOG[n] / 1200 + oktaf);

  // 0 = diam. Tiap lagu berisi 32 ketukan yang berulang.
  const LAGU = {
    desa: { ketuk: 0.5, bonang: 0.5, suling: 0.55, kendang: 'x...o...x..xo...', balungan: [3, 0, 5, 6, 5, 0, 3, 2, 3, 0, 2, 3, 1, 0, 2, 1, 5, 0, 6, 7, 6, 0, 5, 3, 2, 3, 5, 3, 2, 0, 1, 0] },
    hutan: { ketuk: 0.66, bonang: 0.25, suling: 0.22, kendang: 'x.......x.....o.', balungan: [1, 0, 0, 2, 0, 0, 1, 0, 7, 0, 6, 0, 5, 0, 0, 0, 2, 0, 0, 3, 0, 0, 2, 0, 1, 0, 7, 0, 1, 0, 0, 0] },
    candi: { ketuk: 0.85, bonang: 0.12, suling: 0, kendang: 'x...............', balungan: [1, 0, 0, 0, 2, 0, 0, 0, 1, 0, 0, 0, 5, 0, 4, 0, 1, 0, 0, 0, 7, 0, 0, 0, 5, 0, 4, 0, 2, 0, 0, 0] },
    bos: { ketuk: 0.25, bonang: 0.7, suling: 0, kendang: 'x.xox.oxx.xox.oo', balungan: [1, 1, 2, 1, 4, 2, 1, 0, 1, 1, 2, 1, 5, 4, 2, 0, 5, 5, 6, 5, 7, 6, 5, 0, 4, 5, 4, 2, 1, 2, 1, 0] },
    karang: { ketuk: 0.42, bonang: 0.7, suling: 0.5, kendang: 'x..o..x.x..o.xo.', balungan: [5, 0, 6, 5, 3, 0, 5, 0, 6, 7, 6, 5, 3, 0, 0, 0, 2, 0, 3, 5, 3, 0, 2, 0, 1, 2, 3, 2, 1, 0, 0, 0] },
    bakau: { ketuk: 0.72, bonang: 0.2, suling: 0.15, kendang: 'x.....o.........', balungan: [2, 0, 0, 1, 0, 0, 7, 0, 0, 0, 6, 0, 7, 0, 0, 0, 2, 0, 0, 4, 0, 0, 2, 0, 1, 0, 0, 0, 7, 0, 0, 0] },
    kapal: { ketuk: 0.62, bonang: 0.3, suling: 0, kendang: 'x...x...x..ox...', balungan: [1, 0, 2, 0, 1, 0, 0, 0, 4, 0, 2, 0, 1, 0, 0, 0, 1, 0, 2, 0, 4, 0, 5, 0, 4, 0, 2, 0, 1, 0, 0, 0] },
    argasari: { ketuk: 0.54, bonang: 0.6, suling: 0.65, kendang: 'x...o..xx...o...', balungan: [5, 0, 3, 2, 3, 0, 5, 0, 7, 6, 5, 0, 3, 0, 2, 0, 3, 0, 2, 1, 2, 0, 3, 0, 5, 3, 2, 0, 1, 0, 0, 0] },
    lereng: { ketuk: 0.58, bonang: 0.35, suling: 0.4, kendang: 'x...x.o.x.....o.', balungan: [1, 0, 3, 0, 5, 0, 0, 3, 6, 0, 5, 0, 3, 0, 0, 0, 7, 0, 6, 0, 5, 0, 3, 0, 2, 0, 3, 0, 1, 0, 0, 0] },
    kawah: { ketuk: 0.55, bonang: 0.25, suling: 0, kendang: 'x..x....x..x..o.', balungan: [1, 0, 0, 1, 2, 0, 0, 0, 1, 0, 0, 1, 7, 0, 0, 0, 5, 0, 0, 4, 5, 0, 0, 0, 4, 0, 2, 0, 1, 0, 0, 0] },
    kotaraja: { ketuk: 0.45, bonang: 0.75, suling: 0.45, kendang: 'x..xo..xx.x.o.oo', balungan: [6, 0, 5, 6, 7, 0, 6, 5, 3, 5, 6, 5, 3, 0, 2, 0, 3, 0, 5, 3, 2, 0, 3, 5, 6, 5, 3, 2, 1, 0, 0, 0] },
    pelataran: { ketuk: 0.7, bonang: 0.3, suling: 0.25, kendang: 'x.......o.......', balungan: [3, 0, 0, 4, 0, 0, 3, 0, 1, 0, 0, 0, 7, 0, 1, 0, 3, 0, 0, 5, 0, 0, 4, 0, 3, 0, 1, 0, 7, 0, 0, 0] },
    istana: { ketuk: 0.6, bonang: 0.35, suling: 0, kendang: 'x...o...x.x.....', balungan: [6, 0, 4, 0, 5, 0, 0, 0, 4, 0, 2, 0, 1, 0, 0, 0, 2, 0, 4, 0, 5, 0, 6, 0, 5, 0, 4, 0, 2, 0, 1, 0] },
    durgasana: { ketuk: 0.23, bonang: 0.75, suling: 0, kendang: 'x.xxo.xxx.xoxoxo', balungan: [1, 2, 1, 7, 1, 2, 4, 0, 5, 4, 2, 4, 5, 6, 5, 0, 7, 6, 5, 6, 7, 1, 7, 0, 5, 4, 2, 1, 2, 4, 1, 0] },
    toba: { ketuk: 0.48, bonang: 0.55, suling: 0.72, kendang: 'x..o..x.x...o..o', balungan: [5, 0, 6, 5, 3, 5, 6, 0, 7, 6, 5, 3, 2, 0, 3, 0, 5, 3, 2, 1, 2, 3, 5, 0, 6, 5, 3, 2, 1, 0, 0, 0] },
    hulu: { ketuk: 0.60, bonang: 0.30, suling: 0.45, kendang: 'x.....o.x.....o.', balungan: [2, 0, 3, 0, 5, 0, 3, 0, 6, 0, 5, 0, 3, 0, 2, 0, 1, 0, 2, 0, 3, 0, 5, 0, 3, 0, 2, 0, 1, 0, 0, 0] },
    dasar: { ketuk: 0.74, bonang: 0.22, suling: 0.15, kendang: 'x.......x...o...', balungan: [1, 0, 0, 3, 0, 0, 2, 0, 1, 0, 0, 7, 0, 0, 5, 0, 4, 0, 0, 5, 0, 0, 3, 0, 2, 0, 1, 0, 7, 0, 1, 0] },
    girah: { ketuk: 0.44, bonang: 0.72, suling: 0.45, kendang: 'x.o.x..ox.o.x.oo', balungan: [3, 4, 3, 0, 1, 0, 7, 1, 3, 4, 5, 4, 3, 0, 0, 0, 7, 1, 3, 1, 7, 0, 5, 4, 3, 0, 4, 3, 1, 0, 0, 0] },
    setra: { ketuk: 0.62, bonang: 0.35, suling: 0.20, kendang: 'x.....o.x...o...', balungan: [7, 0, 1, 0, 3, 0, 4, 0, 3, 0, 1, 0, 7, 0, 0, 0, 4, 0, 5, 0, 7, 0, 5, 0, 4, 0, 3, 0, 1, 0, 0, 0] },
    pura:  { ketuk: 0.56, bonang: 0.55, suling: 0.10, kendang: 'x..ox...x..ox.o.', balungan: [1, 0, 4, 3, 1, 0, 7, 0, 4, 0, 5, 4, 3, 0, 1, 0, 7, 0, 4, 5, 7, 0, 1, 0, 5, 4, 3, 1, 7, 0, 1, 0] },
    sade:  { ketuk: 0.46, bonang: 0.65, suling: 0.68, kendang: 'x..o..x.x..o.xo.', balungan: [5, 0, 6, 5, 3, 2, 3, 0, 5, 6, 7, 6, 5, 0, 3, 0, 2, 3, 5, 3, 2, 0, 1, 0, 2, 3, 5, 6, 5, 3, 2, 0] },
    bukit: { ketuk: 0.54, bonang: 0.42, suling: 0.55, kendang: 'x...o..xx...o...', balungan: [3, 0, 5, 0, 6, 0, 5, 3, 2, 0, 3, 0, 5, 0, 0, 0, 6, 0, 7, 0, 6, 0, 5, 3, 2, 0, 1, 0, 2, 0, 3, 0] },
    seger: { ketuk: 0.66, bonang: 0.28, suling: 0.35, kendang: 'x.....o.x.....o.', balungan: [1, 0, 2, 0, 3, 0, 5, 0, 6, 0, 5, 0, 3, 0, 2, 0, 1, 0, 7, 0, 6, 0, 5, 0, 3, 0, 2, 0, 1, 0, 0, 0] },
    gerhana:     { ketuk: 0.68, bonang: 0.30, suling: 0.20, kendang: 'x...x...x...o...', balungan: [1, 0, 0, 7, 0, 0, 5, 0, 4, 0, 0, 2, 0, 0, 1, 0, 7, 0, 0, 5, 0, 0, 4, 0, 2, 0, 1, 0, 7, 0, 1, 0] },
    jalanlangit: { ketuk: 0.52, bonang: 0.50, suling: 0.45, kendang: 'x..o.x..x..o.xo.', balungan: [5, 0, 7, 0, 1, 0, 2, 0, 3, 0, 5, 0, 7, 0, 5, 0, 6, 0, 5, 0, 3, 0, 2, 0, 1, 0, 2, 0, 3, 0, 5, 0] },
    mulutkala:   { ketuk: 0.60, bonang: 0.40, suling: 0,    kendang: 'x..x..o.x..x..oo', balungan: [1, 0, 4, 0, 5, 0, 4, 0, 7, 0, 5, 0, 4, 0, 1, 0, 1, 0, 2, 0, 4, 0, 5, 0, 7, 0, 5, 0, 4, 0, 1, 0] },
    kala:        { ketuk: 0.22, bonang: 0.85, suling: 0,    kendang: 'x.xxo.oxx.xxoxoo', balungan: [1, 1, 4, 5, 7, 5, 4, 1, 1, 2, 4, 5, 7, 1, 7, 5, 4, 5, 7, 5, 4, 2, 1, 7, 1, 4, 5, 7, 5, 4, 2, 1] },
    tamat: { ketuk: 0.46, bonang: 0.8, suling: 0.75, kendang: 'x...o.x.x..xo.oo', balungan: [1, 2, 3, 5, 6, 5, 3, 5, 6, 7, 6, 5, 3, 2, 3, 0, 5, 6, 7, 6, 5, 3, 5, 6, 5, 3, 2, 3, 2, 1, 1, 0] },
  };

  // Bunyi bilah logam: beberapa nada parsial yang tidak bulat, meluruh cepat.
  function bilah(ctx, out, t, f, vol, lama) {
    for (const [r, v, d] of [[1, 1, 1], [2.01, 0.28, 0.6], [2.76, 0.22, 0.4], [5.4, 0.1, 0.18]]) {
      const o = ctx.createOscillator(), a = ctx.createGain();
      o.frequency.value = f * r;
      a.gain.setValueAtTime(0.0001, t); a.gain.exponentialRampToValueAtTime(vol * v, t + 0.006);
      a.gain.exponentialRampToValueAtTime(0.0001, t + lama * d);
      o.connect(a).connect(out); o.start(t); o.stop(t + lama * d + 0.02);
    }
  }
  function gong(ctx, out, t, f, vol, lama) { bilah(ctx, out, t, f, vol, lama); bilah(ctx, out, t, f * 1.012, vol * 0.7, lama); }
  function kenong(ctx, out, t, f, vol) {
    const o = ctx.createOscillator(), a = ctx.createGain();
    o.type = 'triangle'; o.frequency.value = f;
    a.gain.setValueAtTime(0.0001, t); a.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    a.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
    o.connect(a).connect(out); o.start(t); o.stop(t + 1.55);
  }
  function suling(ctx, out, t, f, vol, lama) {
    const o = ctx.createOscillator(), vib = ctx.createOscillator(), vg = ctx.createGain(), a = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(f * 0.985, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.09);
    vib.frequency.value = 5.2; vg.gain.value = f * 0.011;
    vib.connect(vg).connect(o.frequency);
    a.gain.setValueAtTime(0.0001, t);
    a.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.14, lama * 0.3));
    a.gain.exponentialRampToValueAtTime(vol * 0.75, t + lama * 0.75);
    a.gain.exponentialRampToValueAtTime(0.0001, t + lama);
    o.connect(a).connect(out); o.start(t); vib.start(t); o.stop(t + lama + 0.04); vib.stop(t + lama + 0.04);
  }
  function kendang(ctx, out, t, rendah) {
    const o = ctx.createOscillator(), a = ctx.createGain();
    o.frequency.setValueAtTime(rendah ? 150 : 330, t); o.frequency.exponentialRampToValueAtTime(rendah ? 62 : 190, t + 0.12);
    a.gain.setValueAtTime(rendah ? 0.2 : 0.1, t); a.gain.exponentialRampToValueAtTime(0.0001, t + (rendah ? 0.24 : 0.12));
    o.connect(a).connect(out); o.start(t); o.stop(t + 0.26);
  }

  function ketukan(ctx, out, id, i, t) {
    const L = LAGU[id], n = L.balungan[i % 32], k = L.kendang[i % 16];
    if (n) bilah(ctx, out, t, nada(n), 0.1, 1.1);
    // Bonang mendahului nada berikutnya, seperti hiasan imbal.
    const m = L.balungan[(i + 1) % 32] || n;
    if (m && ((i * 7 + 3) % 10) / 10 < L.bonang) { bilah(ctx, out, t, nada(m, 1), 0.03, 0.4); bilah(ctx, out, t + L.ketuk / 2, nada(m, 1), 0.04, 0.4); }
    // Suling bambu lembut di frasa tertentu
    if (L.suling && n && i % 4 === 0 && ((i * 11 + 5) % 10) / 10 < L.suling) {
      suling(ctx, out, t + L.ketuk * 0.15, nada(n, 1), 0.032, L.ketuk * 2.6);
    }
    if (i % 8 === 4) { gong(ctx, out, t, nada(5, -1), 0.06, 1.8); if (n) kenong(ctx, out, t, nada(n, 0), 0.045); }
    if (i % 32 === 0) gong(ctx, out, t, nada(1, -2), 0.2, 4.5);
    else if (i % 16 === 0) gong(ctx, out, t, nada(5, -2), 0.12, 3);
    if (k !== '.') kendang(ctx, out, t, k === 'x');
  }

  // Suara sekitar (ombak, angin, kawah, jangkrik, palu pandai besi)
  let noiseBuf = null, ambT = 1.5;
  function getNoise(ctx) {
    if (noiseBuf && noiseBuf.sampleRate === ctx.sampleRate) return noiseBuf;
    const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), ch = buf.getChannelData(0);
    for (let j = 0; j < len; j++) ch[j] = Math.random() * 2 - 1;
    return noiseBuf = buf;
  }
  function derau(ctx, out, dur, freq, q, vol) {
    const t = ctx.currentTime, src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = getNoise(ctx); f.type = q > 1 ? 'bandpass' : 'lowpass'; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(out); src.start(t); src.stop(t + dur + 0.05);
  }
  function ambience(ctx, out, mapId, player, dt) {
    ambT -= dt;
    if (ambT > 0) return;
    if (mapId === 'karang' || mapId === 'toba' || mapId === 'sade' || mapId === 'seger') {
      derau(ctx, out, 2.8, mapId === 'toba' ? 360 : 420, 0.8, mapId === 'toba' ? 0.032 : 0.04); ambT = 3.2 + Math.random() * 2.2;
    } else if (mapId === 'lereng' || mapId === 'hulu' || mapId === 'bukit' || mapId === 'jalanlangit') {
      derau(ctx, out, 2.2, mapId === 'hulu' ? 620 : 720, 2.2, 0.025); ambT = 2.6 + Math.random() * 2.5;
    } else if (mapId === 'dasar') {
      const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(960 + Math.random() * 280, t); o.frequency.exponentialRampToValueAtTime(520, t + 0.14);
      g.gain.setValueAtTime(0.024, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(g).connect(out); o.start(t); o.stop(t + 0.18);
      ambT = 2.0 + Math.random() * 2.6;
    } else if (mapId === 'gerhana' || mapId === 'mulutkala') {
      derau(ctx, out, 2.8, 150, 0.9, 0.04); ambT = 3.0 + Math.random() * 2.2;
    } else if (mapId === 'kawah') {
      derau(ctx, out, 2.6, 120, 0.8, 0.05); ambT = 2.8 + Math.random() * 2;
    } else if (mapId === 'desa' && player && Math.hypot(player.x - 184, player.y - 250) < 165) {
      // Denting palu pandai besi Empu Wira
      const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(1480 + Math.random() * 120, t); o.frequency.exponentialRampToValueAtTime(1320, t + 0.25);
      g.gain.setValueAtTime(0.032, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      o.connect(g).connect(out); o.start(t); o.stop(t + 0.3);
      ambT = 2.2 + Math.random() * 2.8;
    } else if (['hutan', 'bakau', 'pelataran', 'girah', 'setra', 'pura'].includes(mapId)) {
      // Jangkrik lembut di malam hari
      const t = ctx.currentTime;
      for (let k = 0; k < 3; k++) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = 3600 + (k % 2) * 180;
        g.gain.setValueAtTime(0.0001, t + k * 0.08); g.gain.exponentialRampToValueAtTime(0.008, t + k * 0.08 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + k * 0.08 + 0.06);
        o.connect(g).connect(out); o.start(t + k * 0.08); o.stop(t + k * 0.08 + 0.07);
      }
      ambT = 4 + Math.random() * 4;
    } else {
      ambT = 2.5;
    }
  }

  let id = null, i = 0, next = 0, trackGain = null, lastOut = null;
  return {
    LAGU, ketukan, ambience,
    // Dipanggil terus oleh game; menjadwalkan ketukan sedikit di depan dengan transisi mulus.
    update(ctx, out, lagu) {
      if (!trackGain || lastOut !== out) {
        trackGain = ctx.createGain(); trackGain.gain.value = 1; trackGain.connect(out); lastOut = out;
      }
      if (lagu !== id) {
        const now = ctx.currentTime;
        trackGain.gain.cancelScheduledValues(now);
        trackGain.gain.setValueAtTime(Math.max(0.01, trackGain.gain.value), now);
        trackGain.gain.linearRampToValueAtTime(0.01, now + 0.14);
        trackGain.gain.linearRampToValueAtTime(1, now + 0.48);
        id = lagu; i = 0; next = now + 0.18;
      }
      if (next < ctx.currentTime) next = ctx.currentTime + 0.05;
      while (next < ctx.currentTime + 0.25) { ketukan(ctx, trackGain, id, i++, next); next += LAGU[id].ketuk; }
    },
  };
})();
