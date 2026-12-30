// Motorklang, komplett im Browser erzeugt (keine Aufnahme). Grundlage sind die Zündabstände der Bauart.
// zuend: Zündwinkel über zwei Umdrehungen (0 bis 720 Grad)
function klangKette(ctx, ziel, { zuend, diesel, aufladung }) {
  const rate = ctx.sampleRate, BEZUG = 2400, takt = 120 / BEZUG, runden = 16, len = Math.round(rate * takt * runden);
  let saat = 7; const zufall = () => (saat = saat * 16807 % 2147483647) / 2147483647 * 2 - 1;
  const puffer = f => { const b = ctx.createBuffer(1, len, rate); f(b.getChannelData(0)); return b; };
  const jeder = (d, dauer, welle) => { const eigen = zuend.map(() => 1 + zufall() * .13); for (let r = 0; r < runden; r++) zuend.forEach((w, i) => { const s = Math.round((r + w / 720) * takt * rate), a = eigen[i] * (1 + zufall() * .09), n = Math.round(dauer * rate); for (let j = 0; j < n; j++) d[(s + j) % len] += a * welle(j / rate); }); };
  const schlag = puffer(d => { jeder(d, .02, t => Math.sin(Math.PI * 2 * 190 * t) * Math.exp(-t / .0036) + .6 * Math.sin(Math.PI * 2 * 470 * t) * Math.exp(-t / .0024) + .45 * zufall() * Math.exp(-t / .0028)); const m = d.reduce((a, x) => Math.max(a, Math.abs(x)), 0) || 1, mw = d.reduce((a, x) => a + x, 0) / len; for (let i = 0; i < len; i++) d[i] = (d[i] - mw) / m; });
  const rauschen = puffer(d => { for (let i = 0; i < len; i++) d[i] = zufall(); });
  const knoten = (art, werte = {}, typ) => { const n = ctx['create' + art](); if (typ) n.type = typ; Object.entries(werte).forEach(([k, v]) => { n[k].value = v; }); return n; };
  const kette = (...n) => n.reduce((a, b) => (a.connect(b), b)), quellen = [];
  const lauf = b => { const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; quellen.push(s); return s; };
  const ton = typ => { const o = ctx.createOscillator(); o.type = typ; quellen.push(o); return o; };

  const aus = knoten('Gain', { gain: 0 }), presse = knoten('DynamicsCompressor', { threshold: -22, ratio: 7, attack: .003, release: .14 }); kette(aus, knoten('BiquadFilter', { frequency: 48, Q: .7 }, 'highpass'), presse, knoten('Gain', { gain: .62 }), ziel);
  const auspuff = lauf(schlag), zerr = ctx.createWaveShaper(); zerr.curve = Float32Array.from({ length: 513 }, (_, i) => Math.tanh((i / 256 - 1) * 3.2));
  const tief = knoten('BiquadFilter', { frequency: 500, Q: .8 }, 'lowpass'), laut = knoten('Gain', { gain: .5 });
  kette(auspuff, zerr, tief, knoten('BiquadFilter', { frequency: 105, gain: 2, Q: 1 }, 'peaking'), knoten('BiquadFilter', { frequency: 260, gain: 5, Q: 1.2 }, 'peaking'), laut, aus);
  // Heller Anteil, damit der Motor auch aus kleinen Handy-Lautsprechern zu hören ist
  const hell = knoten('BiquadFilter', { frequency: 750, Q: .55 }, 'bandpass'), hellG = knoten('Gain', { gain: 1 }); kette(zerr, hell, hellG, aus);
  const luft = lauf(rauschen), luftF = knoten('BiquadFilter', { frequency: 700, Q: .8 }, 'bandpass'), luftG = knoten('Gain', { gain: .01 }); kette(luft, luftF, luftG, aus);
  let nagel = null, nagelG = null, lader = null, laderG = null;
  if (diesel) { nagel = lauf(puffer(d => jeder(d, .006, t => zufall() * Math.exp(-t / .0011) * .8))); nagelG = knoten('Gain', { gain: 1.6 }); kette(nagel, knoten('BiquadFilter', { frequency: 1900, Q: .9 }, 'bandpass'), nagelG, aus); }
  if (aufladung) { lader = ton(aufladung === 'k' ? 'sawtooth' : 'sine'); laderG = knoten('Gain', { gain: 0 }); kette(lader, knoten('BiquadFilter', { frequency: aufladung === 'k' ? 1500 : 6000 }, 'lowpass'), laderG, aus); }
  quellen.forEach(q => q.start());
  let druck = 0, altesGas = 0;
  const hin = (p, v, z = .03) => p.setTargetAtTime(v, ctx.currentTime, z);
  return {
    setze(upm, gas, dt = .016) {
      const r = Math.max(.08, upm / BEZUG), hoch = Math.min(1, upm / 6500);
      hin(auspuff.playbackRate, r, .015); if (nagel) { hin(nagel.playbackRate, r, .015); hin(nagelG.gain, 1.7 - hoch * .8); }
      hin(tief.frequency, 420 + hoch * 1300 + gas * 1500); hin(laut.gain, .3 + gas * .12); hin(hell.frequency, 620 + hoch * 500 + gas * 350); hin(hellG.gain, .75 + gas * .45); hin(luftF.frequency, 500 + upm * .35); hin(luftG.gain, .03 + gas * .16 + hoch * .05);
      druck += ((gas * Math.max(0, (upm - 1300) / 3000) > .3 ? 1 : 0) - druck) * Math.min(1, dt * 2.6);
      if (lader) { if (aufladung === 'k') { hin(lader.frequency, upm / 60 * 13); hin(laderG.gain, .02 * hoch + .05 * gas * hoch); } else { hin(lader.frequency, 1700 + druck * 1500 + upm * .35); hin(laderG.gain, druck * .02); } }
      if (aufladung === 't' && altesGas && !gas && druck > .45) { // Ablasszischen
        const s = ctx.createBufferSource(), g = knoten('Gain', { gain: 0 }), t = ctx.currentTime; s.buffer = rauschen; kette(s, knoten('BiquadFilter', { frequency: 2600, Q: .7 }, 'bandpass'), g, aus);
        g.gain.setValueAtTime(.32 * druck, t); g.gain.exponentialRampToValueAtTime(.001, t + .38); s.start(t); s.stop(t + .4); druck = 0;
      }
      altesGas = gas;
    },
    an() { hin(aus.gain, 1, .04); }, aus() { hin(aus.gain, 0, .09); setTimeout(() => { quellen.forEach(q => { try { q.stop(); } catch {} }); presse.disconnect(); }, 700); },
  };
}
const Klang = (() => {
  let ctx = null, k = null, haupt = null;
  return {
    start(o) {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return; this.stopp();
      if (!ctx) { ctx = new A(); haupt = ctx.createGain(); haupt.gain.value = .75; haupt.connect(ctx.destination); }
      ctx.resume?.(); k = klangKette(ctx, haupt, o); k.an();
    },
    setze(u, g, dt) { k?.setze(u, g, dt); }, stopp() { k?.aus(); k = null; },
  };
})();
