// Motor AI – Landingpage. Alles hängt an der Scrollposition: vorwärts wie rückwärts dieselbe Bewegung.
{
  // Adresse der App, wird erst gebraucht, wenn APP_OFFEN auf true steht.
  const APP = '/motor-ai-app';
  // false: Knöpfe zeigen „Demnächst verfügbar“ und tun nichts. Auf true stellen, sobald die Motor AI fertig ist.
  const APP_OFFEN = false;
  const $ = id => document.getElementById(id), alle = s => [...document.querySelectorAll(s)];
  const ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const klemme = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), teil = (x, a, b) => klemme((x - a) / (b - a)), sanft = x => x * x * (3 - 2 * x), misch = (a, b, t) => a + (b - a) * t;
  const css = (e, o) => Object.assign(e.style, o);

  let drei = null; const GRAU = { ventildeckel: 0x8d9196 };
  try { drei = Motor3D($('motor')); drei.pause(true); drei.baue('R6'); drei.lackiere(GRAU); } catch (e) { console.warn(e); }

  /* ---------- Sprache ---------- */
  // Gleicher Speicher wie auf den übrigen Seiten: Wer dort Türkisch wählt, bekommt auch hier Türkisch.
  const TEXTE = MOTOR_AI_TEXTE; let lang = 'de'; try { lang = (localStorage.getItem('1amotor_lang') || 'de').slice(0, 2).toLowerCase(); } catch {} if (!TEXTE[lang]) lang = 'de';
  const T = k => TEXTE[lang][k] ?? TEXTE.de[k];
  function knoepfe() {
    alle('.app').forEach(a => {
      const oben = !!a.closest('#kopf'); a.classList.toggle('zu', !APP_OFFEN);
      if (APP_OFFEN) { a.href = APP; a.removeAttribute('aria-disabled'); a.removeAttribute('role'); a.textContent = T(oben ? 'testKurz' : 'test'); }
      else { a.removeAttribute('href'); a.setAttribute('role', 'link'); a.setAttribute('aria-disabled', 'true'); a.textContent = T(oben ? 'kurz' : 'bald'); }
    });
  }
  function setze(s, merken) {
    lang = TEXTE[s] ? s : 'de'; document.documentElement.lang = lang; document.title = T('titel'); $('sprache').value = lang; if (merken) try { localStorage.setItem('1amotor_lang', lang); } catch {}
    alle('[data-t]').forEach(e => { e.textContent = T(e.dataset.t); }); knoepfe(); gasText(); $('titel').lang = lang; $('titel').setAttribute('aria-label', T('t1').replaceAll('|', ' ')); messe();
  }

  /* ---------- Ton: Reihensechszylinder ---------- */
  const v = { an: false, gas: 0, upm: 0, seit: 0 };
  function gasText() { $('gas').textContent = T(v.an ? 'gas' : 'start'); $('aus').hidden = !v.an; }
  function an() { if (v.an) return; try { Klang.start({ zuend: [0, 120, 240, 360, 480, 600], diesel: false, aufladung: '' }); } catch (e) { console.warn(e); } Object.assign(v, { an: true, upm: 0, seit: 0, gas: 0 }); gasText(); }
  function aus() { if (!v.an) return; v.an = false; v.gas = 0; Klang.stopp(); gasText(); }
  [$('gas')].forEach(g => { const hoch = () => { v.gas = 0; g.classList.remove('tritt'); };
    g.onclick = an; g.onpointerdown = e => { if (!v.an) return; g.setPointerCapture(e.pointerId); v.gas = 1; g.classList.add('tritt'); }; g.onpointerup = g.onpointercancel = g.onlostpointercapture = g.onblur = g.onkeyup = hoch;
    g.onkeydown = e => { if ((e.key === ' ' || e.key === 'Enter') && v.an) { e.preventDefault(); v.gas = 1; g.classList.add('tritt'); } }; g.oncontextmenu = e => e.preventDefault(); });
  $('aus').onclick = aus; document.addEventListener('visibilitychange', () => { if (document.hidden) aus(); });
  function drehe(dt, tempo) {
    if (v.an) {
      v.seit += dt; const gas = Math.max(v.gas, klemme((tempo - 250) / 1400));
      if (v.seit < .75) v.upm = 210 + Math.sin(v.seit * 30) * 40; else if (v.seit < 1.2) v.upm += (1150 - v.upm) * Math.min(1, dt * 9);
      else if (gas > .05) v.upm = Math.min(6200 + Math.sin(performance.now() * .05) * 80, v.upm + dt * (2100 + v.upm * .65) * gas); else v.upm += (720 + Math.sin(performance.now() * .006) * 14 - v.upm) * Math.min(1, dt * 1.9);
      Klang.setze(v.upm, v.seit > 1.2 ? gas : 0, dt);
    } else v.upm += (0 - v.upm) * Math.min(1, dt * 4);
    const t = String(Math.round(v.upm / 10) * 10); if ($('upm').firstChild.nodeValue !== t + ' ') $('upm').firstChild.nodeValue = t + ' ';
  }

  /* ---------- Fotos: Ausschnitt = Bildpunkt (fx, fy als Anteil) an Stelle (x, y), Breite w in Pixeln ---------- */
  const zeige = (img, a) => { img.style.transform = `translate(${(a.x - a.fx * a.w).toFixed(2)}px,${(a.y - a.fy * a.w * a.r).toFixed(2)}px) scale(${(a.w / 1000).toFixed(5)})`; };
  // Bild so legen, dass es die Fläche b x h füllt und (fx, fy) möglichst in der Mitte liegt
  const fuelle = (b, h, fx, fy, mal = 1, r = 4 / 3) => { const w = Math.max(b, h / r) * mal, W = w, Hh = w * r; return { w, r, x: b / 2, y: h / 2, fx: klemme(fx, b / 2 / W, 1 - b / 2 / W), fy: klemme(fy, h / 2 / Hh, 1 - h / 2 / Hh) }; };
  const ort = (a, fx, fy) => [a.x + (fx - a.fx) * a.w, a.y + (fy - a.fy) * a.w * a.r];
  const HOCH = 1.1224, AUTO = [.268, .572, .76, .8], HAUBE = [.602, .66], NASE = [.772, .40];

  /* ---------- Maße ---------- */
  const TEILE_S = ['flug', 'geschichte', 'klang', 'flieger', 'fragen', 'schluss'], lage = {}; let B = 1, H = 1, breit = true, ph = {}, motorMass = 1, held = null;
  function messe() {
    B = document.documentElement.clientWidth; H = document.querySelector('.fest').clientHeight || innerHeight; breit = B > 820;
    TEILE_S.forEach(i => { const e = $(i); lage[i] = [e.offsetTop, e.offsetHeight - H]; });
    const oben = breit ? 84 : 150, hoehe = Math.min(H - oben - (breit ? 34 : 22), 700, (breit ? 340 : Math.min(B * .78, 340)) * 2.07), pw = hoehe / 2.07, r = pw * .028;
    ph = { w: pw, h: hoehe, x: breit ? B * .68 - pw / 2 : (B - pw) / 2, y: breit ? oben + (H - oben - 34 - hoehe) / 2 : oben, r };
    $('handy1').style.setProperty('--pw', pw + 'px'); $('handy1').classList.toggle('schmal', pw < 275); css($('handy1'), { width: pw + 'px', height: hoehe + 'px' }); css($('schirm'), { inset: r + 'px' });
    alle('.schritt').forEach(e => css(e, breit ? { left: Math.max(22, B / 2 - 620) + 'px', top: '50%', translate: '0 -50%', width: B * .36 + 'px', textAlign: 'left' } : { left: '22px', right: '22px', top: '74px', translate: 'none', width: 'auto', textAlign: 'center' }));
    // Auto unten, das Oval mittig im Himmel darüber
    held = fuelle(B, H, .514, 0, breit ? 1.08 : 1, HOCH); { const h = held.w * HOCH, unten = breit ? .945 : .84; held.fy = klemme(AUTO[3] - (unten - .5) * H / h, H / 2 / h, 1 - H / 2 / h); }
    // Titelblock wie auf einem Filmplakat: jede Zeile füllt dieselbe Breite, zusammen passen sie in den Himmel über dem Auto
    const dach = ort(held, 0, AUTO[1])[1], frei = dach - (breit ? 128 : 160), titel = $('titel'), zeilen = T(breit ? 't1' : 't1m').split('|').map(w => { const s = document.createElement('span'); s.setAttribute('aria-hidden', 'true'); s.textContent = w; return s; });
    titel.replaceChildren(...zeilen); zeilen.forEach(z => { z.style.fontSize = '100px'; }); const w = zeilen.map(z => z.offsetWidth / 100), summe = w.reduce((a, x) => a + 1.13 / x, 0), block = Math.min(B - 44, breit ? B * .62 : 560, frei / summe);
    zeilen.forEach((z, n) => { z.style.fontSize = block / w[n] + 'px'; }); css($('anfang'), { top: (breit ? 74 : 78) + Math.max(0, (frei - block * summe) * .45) + 'px' });
    motorMass = Math.min(B * 1.12, H) * .8; // ungefähre Breite des Motors bei Maßstab 1
    alle('.schritt h2').forEach(e => { e.style.fontSize = breit ? '' : '31px'; });
  }
  const mit = i => Math.max(0, y - lage[i][0] - lage[i][1]); // am Ende eines Abschnitts wandert der Motor mit nach oben
  const p = i => (y - lage[i][0]) / Math.max(1, lage[i][1]);

  /* ---------- Szenen ---------- */
  let y = scrollY, letzte = 0, altesY = y, tempo = 0, form = 'R6', offen = false, laeuft = false, gewaehlt = null;
  const lesen = e => [e, +e.dataset.von, +e.dataset.bis], kaps = alle('#geschichte .kap').map(lesen), schritte = alle('.schritt').map(lesen), chatE = [...$('chat').children];
  function motorAls(f) { if (form === f || !drei) return; form = f; drei.baue(f); offen = laeuft = false; gewaehlt = null; drei.gehaeuse(false); drei.laufen(false); drei.lackiere(GRAU); }
  function zustand(o, l, g) { if (!drei) return; if (o !== offen) { offen = o; drei.gehaeuse(o); } if (l !== laeuft) { laeuft = l; drei.laufen(l); } if (g !== gewaehlt) { gewaehlt = g; drei.waehle(g); } }
  const stelleMotor = (x, yy, s, o) => css($('motor'), { opacity: o, transform: `translate(${(x - B / 2).toFixed(1)}px,${(yy - H / 2).toFixed(1)}px) scale(${s.toFixed(4)})` });
  const platz = () => breit ? [B * .67, H * .5] : [B * .5, H * .36], START = Math.PI + .62;
  const blende = (l, q, weg = 70) => l.forEach(([e, a, b]) => { const rein = a === 0 ? teil(q, -.02, .03) : teil(q, a, a + .03), raus = teil(q, b - .03, b), o = rein * (1 - raus); e.style.setProperty('--gross', ruhig ? 1 : (1 + (1 - rein) ** 2 * .45).toFixed(4)); css(e, { opacity: o, visibility: o > .01 ? 'visible' : 'hidden', transform: ruhig ? 'none' : `translateY(${((1 - rein) * weg - raus * weg).toFixed(1)}px)` }); });

  // Auftritt wie im Trailer: Zeile für Zeile schlägt ein, beim letzten Schlag wackelt kurz das Bild
  const beginn = performance.now();
  function buehne(q) {
    const t = ruhig ? 9 : (performance.now() - beginn) / 1000, zeilen = [...$('titel').children], letzter = .25 + zeilen.length * .3, nach = t - letzter, beben = nach > 0 && nach < .5 ? Math.exp(-nach * 9) * 7 : 0, weg = teil(q, .02, .1);
    zeige($('szene'), { ...held, x: held.x + Math.sin(nach * 74) * beben, y: held.y + Math.cos(nach * 91) * beben, w: held.w * (1 + q * .5 + (ruhig ? 0 : .035 * (1 - sanft(teil(t, 0, letzter))))) });
    zeilen.forEach((z, n) => { const e = teil(t, .05 + n * .3, .25 + (n + 1) * .3 - .02), a = e * e * e; css(z, { opacity: teil(e, .1, .7), transform: `scale(${(1 + (1 - a) * .9).toFixed(4)})` }); });
    $('anfang').lastElementChild.style.opacity = teil(t, letzter + .25, letzter + .8); $('szene').style.filter = beben > .4 ? `brightness(${(1 + beben * .045).toFixed(3)})` : '';
    css($('anfang'), { opacity: 1 - weg, transform: `translateY(${(-weg * 60).toFixed(1)}px) scale(${(1 + weg * .12).toFixed(4)})`, visibility: weg >= 1 ? 'hidden' : 'visible' });
  }
  function flug(q) {
    // 1. Foto mit Überschrift
    const weg = teil(q, .02, .1), rein = sanft(teil(q, .07, .22)), t = sanft(teil(q, .7, .99));
    const heldDa = q < .25; $('held').style.visibility = heldDa ? 'visible' : 'hidden';
    if (heldDa) buehne(q);
    $('weich').style.opacity = rein; $('fuss').style.opacity = 1 - rein; blende(schritte, q, 30);
    // 2. Handy kommt ins Bild und löst aus
    const S = ph.w - 2 * ph.r, Sh = ph.h - 2 * ph.r, druck = Math.sin(teil(q, .285, .325) * Math.PI), blitz = q < .3 ? 0 : 1 - teil(q, .3, .335), foto = q >= .305;
    const auf = 1 + teil(t, 0, .25) * .12;
    css($('handy1'), { visibility: q > .07 && t < .28 ? 'visible' : 'hidden', opacity: ruhig ? rein * (1 - teil(t, 0, .2)) : 1 - teil(t, .02, .22), transform: `translate(${ph.x.toFixed(1)}px,${(ph.y + (ruhig ? 0 : (1 - rein) * H)).toFixed(1)}px) rotate(${ruhig ? 0 : ((1 - rein) * 9).toFixed(2)}deg) scale(${auf.toFixed(3)})` });
    css($('kamera'), { opacity: 1 - teil(q, .305, .33) }); $('ausloeser').firstElementChild.style.transform = `scale(${1 - druck * .22})`; $('blitz').style.opacity = ruhig ? 0 : blitz * .95;
    // Ausschnitt im Sucher: ruckt beim Zielen leicht nach, nach dem Auslösen steht das Bild
    const hoch = sanft(teil(q, .49, .56)) * (1 - sanft(teil(q, .655, .7))), blatt = $('blatt').offsetHeight, ziel = fuelle(S, Sh, .514, .66, misch(1.14, 1, sanft(teil(q, .16, .28))), HOCH);
    ziel.y -= hoch * klemme(ort(ziel, .5, .686)[1] - (Sh - blatt) * .52, 0, blatt - 24); zeige($('sucher'), ziel);
    // 3. Erkennen
    const [ax, ay] = ort(ziel, AUTO[0] - .012, AUTO[1] - .012), [bx, by] = ort(ziel, AUTO[2] + .012, AUTO[3] + .006), e = teil(q, .335, .36) * (1 - teil(q, .47, .5)), z = misch(1.12, 1, sanft(teil(q, .335, .38))), L = Math.max(8, ax), R = Math.min(S - 8, bx);
    css($('ecken'), { left: L + 'px', top: ay + 'px', width: R - L + 'px', height: by - ay + 'px', opacity: e, transform: `scale(${z})` });
    const lauf = teil(q, .355, .47); css($('linie'), { top: misch(ay, by, .5 - .5 * Math.cos(lauf * Math.PI * 3)) + 'px', opacity: lauf > 0 && lauf < 1 ? 1 : 0 });
    // 4. Motor auswählen
    $('blatt').style.transform = `translateY(${((1 - hoch) * 105).toFixed(2)}%)`; const li = $('gewaehlt'); li.classList.toggle('an', q > .615);
    css($('tipp'), { left: li.offsetLeft + li.offsetWidth * .62 + 'px', top: li.offsetTop + li.offsetHeight / 2 + 'px', opacity: teil(q, .575, .595) * (1 - teil(q, .63, .65)), transform: `scale(${1.25 - .35 * Math.sin(teil(q, .595, .635) * Math.PI)})` });
    // 5. Durch das Foto in den Motorraum
    const an5 = t > 0 && t < .97; $('zoomfoto').style.visibility = an5 ? 'visible' : 'hidden'; const mz = platz(), sx = ph.x + ph.r, sy = ph.y + ph.r;
    if (an5) {
      const k = sanft(teil(t, 0, .45)), start = { ...ziel, x: ziel.x + sx, y: ziel.y + sy }, [hx, hy] = ort(start, ...HAUBE), wEnde = Math.max(B, H) * (breit ? 2.3 : 3), o = ruhig ? 0 : k, X = misch(hx, mz[0], o), Y = misch(hy, mz[1], o);
      const w = ruhig ? start.w : Math.max(start.w * (wEnde / start.w) ** t, (X - sx * (1 - o)) / HAUBE[0], (B - (B - sx - S) * (1 - o) - X) / (1 - HAUBE[0]), (Y - sy * (1 - o)) / HAUBE[1] / HOCH, (H - (H - sy - Sh) * (1 - o) - Y) / (1 - HAUBE[1]) / HOCH);
      zeige($('haube'), { r: HOCH, fx: HAUBE[0], fy: HAUBE[1], x: X, y: Y, w }); $('zoomfoto').style.clipPath = `inset(${(sy * (1 - o)).toFixed(1)}px ${((B - sx - S) * (1 - o)).toFixed(1)}px ${((H - sy - Sh) * (1 - o)).toFixed(1)}px ${(sx * (1 - o)).toFixed(1)}px round ${(ph.w * .125 * (1 - o)).toFixed(1)}px)`;
      $('zoomfoto').style.setProperty('--dunkel', teil(t, .3, .85) * .8); $('zoomfoto').style.opacity = 1 - teil(t, .72, .97);
      if (drei) { const o3 = teil(t, .34, .62), br = Math.min(motorMass, w * .3) / motorMass; stelleMotor(misch(hx, mz[0], k), misch(hy, mz[1], k), ruhig ? 1 : misch(br, 1, teil(t, .6, 1)), o3); }
    } else $('motor').style.opacity = t >= .97 ? 1 : 0;
    // Hintergrund verschwindet erst, wenn das Foto alles bedeckt
    [$('weich'), $('fuss')].forEach(x => { x.style.visibility = t > .5 ? 'hidden' : 'visible'; });
    if (drei) { motorAls('R6'); zustand(false, false, null); drei.fuehre(START + t * .3, .42 - t * .1, 1, 0); }
  }
  // Blickwinkel: erst herumdrehen, bei den Teilen ruhig bleiben, dann zurück
  const WEG = [[0, .3], [.3, 2.3], [.47, 2.1], [.57, 1.95], [.67, 1.55], [.72, 1.45], [.85, .2], [1, 0]];
  const winkel = q => { q = klemme(q); const i = Math.max(1, WEG.findIndex(w => w[0] >= q)), [a, x] = WEG[i - 1], [b, z] = WEG[i]; return misch(x, z, teil(q, a, b)); };
  function geschichte(q) {
    blende(kaps, q);
    if (!drei) return; motorAls('R6');
    const e = sanft(teil(q, .17, .36)) * (1 - sanft(teil(q, .71, .8))), innen = q > .83, g = !innen && kaps.find(([k, a, b]) => k.dataset.teil && q >= a - .005 && q <= b)?.[0].dataset.teil || null;
    zustand(innen, innen, g); if (innen) drei.gang(3.2 + tempo / 160, 0, 0);
    drei.fuehre(START + winkel(q), .32 + Math.sin(q * 9) * .14, breit ? 1.04 + e * .08 : 1.02 - e * .06 + e * klemme((B - 480) / 340) * .3, e);
    const z = platz(); stelleMotor(z[0], z[1] + H * .03 * e - mit('geschichte'), 1, 1);
  }
  function klang(q) {
    if (!drei) return; motorAls('R6'); zustand(v.an, v.upm > 60, null); if (v.upm > 60) drei.gang(1 + v.upm / 260, 0, teil(v.upm, 4400, 6200) * .7);
    drei.fuehre(START - q * .2, .34, 1, 0); stelleMotor(B / 2, H * (breit ? .315 : .3) - mit('klang'), breit ? .66 : .9 - klemme((B - 480) / 340) * .14, 1);
  }
  function flieger(q) {
    const t = sanft(teil(q, .42, .72)), fx = breit ? .6 : .66, a = fuelle(B, H, fx, breit ? .43 : .4, breit ? 1 : 1.02), n = ort(a, ...NASE), z = platz(), weg = teil(q, .38, .46), wEnde = Math.max(B, H) * (breit ? 3 : 4);
    const w = ruhig ? a.w : a.w * (wEnde / a.w) ** t, k = ruhig ? 0 : t; zeige($('flugzeug'), { r: 4 / 3, fx: NASE[0], fy: NASE[1], x: misch(n[0], z[0], k), y: misch(n[1], z[1], k), w });
    css($('cessna'), { opacity: 1 - teil(t, .45, .92), visibility: t >= .93 ? 'hidden' : 'visible' });
    css($('fliegertext'), { opacity: 1 - weg, visibility: weg >= 1 ? 'hidden' : 'visible', transform: `translateY(${-weg * 40}px)` });
    const e = teil(q, .12, .17) * (1 - teil(q, .4, .45)), gr = a.w * .27, g = misch(1.2, 1, sanft(teil(q, .12, .2))), l = klemme(n[0] - gr * .55, 14, B - gr - 14);
    css($('ecken2'), { left: l + 'px', top: n[1] - gr * .5 + 'px', width: gr + 'px', height: gr + 'px', opacity: e, transform: `scale(${g})` });
    const tr = $('treffer'); css(tr, { left: klemme(l + gr - tr.offsetWidth, 14, B - tr.offsetWidth - 14) + 'px', top: n[1] + gr * .5 + 14 + 'px', opacity: teil(q, .21, .25) * (1 - teil(q, .4, .45)) });
    const da = teil(q, .7, .77); css($('boxer'), { opacity: da, visibility: da > .01 ? 'visible' : 'hidden', transform: ruhig ? 'none' : `translateY(${((1 - da) * 60).toFixed(1)}px)` });
    if (!drei) return; const o = teil(t, .3, .6); if (q > .3) { motorAls('B6'); const innen = q > .84; zustand(innen, innen, null); if (innen) drei.gang(3 + tempo / 160, 0, 0); }
    drei.fuehre(START - .1 + teil(q, .5, 1.3) * 1.5, .4 + teil(q, .7, .95) * .2, breit ? 1.1 : 1.2, 0);
    stelleMotor(misch(n[0], z[0], ruhig ? 1 : k), misch(n[1], z[1], ruhig ? 1 : k) - mit('flieger'), ruhig ? 1 : misch(klemme(w * .26 / motorMass, .1, 1), 1, teil(t, .55, 1)), q > .3 ? o : 0);
  }
  function fragen(q) { const s = [.02, .14, .34, .54, .7]; chatE.forEach((e, i) => e.classList.toggle('da', q > s[i])); css($('handy'), { transform: ruhig ? 'none' : `translateY(${((1 - sanft(teil(q, -.35, .04))) * 140).toFixed(1)}px)` }); }
  function schluss(q) {
    const a = ruhig ? 0 : 1 - sanft(teil(q, -.25, .4)), w = sanft(teil(q, .2, .5));
    $('l-quadrat').setAttribute('transform', `translate(${-a * 130} ${-a * 130})`); $('l-platte').setAttribute('transform', `translate(${a * 130} ${a * 130})`); $('logo').style.opacity = 1 - a * .9;
    css($('worte'), { opacity: w, transform: ruhig ? 'none' : `translateY(${((1 - w) * 40).toFixed(1)}px)` });
  }

  /* ---------- Takt ---------- */
  function bildlauf(t) {
    requestAnimationFrame(bildlauf); const dt = Math.max(.001, Math.min(.05, (t - letzte) / 1000 || .016)); letzte = t;
    y = ruhig ? scrollY : y + (scrollY - y) * Math.min(1, dt * 11); if (Math.abs(scrollY - y) < .3) y = scrollY; // weicher Nachlauf
    tempo += (Math.abs(y - altesY) / dt - tempo) * Math.min(1, dt * 8); altesY = y; drehe(dt, tempo);
    const da = i => y + H > lage[i][0] && y < lage[i][0] + lage[i][1] + H, ab = i => y >= lage[i][0] - 1, motorDa = !ab('fragen') && (da('flug') || da('geschichte') || da('klang') || da('flieger'));
    drei?.pause(!motorDa); $('motor').style.visibility = motorDa ? 'visible' : 'hidden';
    if (ab('flieger') && da('flieger')) flieger(p('flieger')); else if (ab('klang') && da('klang')) { klang(p('klang')); if (da('flieger')) fliegerRuhe(); }
    else if (ab('geschichte') && da('geschichte')) { if (da('flug')) flug(1); geschichte(p('geschichte')); if (da('klang') && p('geschichte') >= 1) klangNah(); }
    else if (da('flug')) { flug(klemme(p('flug'))); kaps.forEach(([e]) => { e.style.visibility = 'hidden'; }); }
    if (da('fragen')) fragen(p('fragen')); if (da('schluss')) schluss(p('schluss'));
  }
  // Beim Hereinscrollen: Flugzeugfoto schon richtig legen, ohne den Motor zu verändern
  function fliegerRuhe() { const a = fuelle(B, H, breit ? .6 : .66, breit ? .43 : .4, breit ? 1 : 1.02); zeige($('flugzeug'), a); css($('cessna'), { opacity: 1, visibility: 'visible' }); css($('fliegertext'), { opacity: 1, visibility: 'visible', transform: 'none' }); ['ecken2', 'treffer', 'boxer'].forEach(i => { $(i).style.opacity = 0; }); }
  // Übergang von der Teile-Geschichte zum Klang: Der Motor gleitet an seinen neuen Platz
  function klangNah() { const u = sanft(teil(y, lage.geschichte[0] + lage.geschichte[1], lage.klang[0])), z = platz(); drei?.fuehre(START, .32 + Math.sin(9) * .14 * (1 - u) - .02 * u, misch(breit ? 1.04 : 1.02, 1, u), 0); stelleMotor(misch(z[0], B / 2, u), misch(z[1], H * (breit ? .315 : .3), u), misch(1, breit ? .66 : .9 - klemme((B - 480) / 340) * .14, u), 1); }
  $('sprache').onchange = e => setze(e.target.value, true);
    document.fonts?.load('100px "Motor AI"').then(messe, () => {});
  new ResizeObserver(messe).observe(document.body); addEventListener('resize', messe); setze(lang); requestAnimationFrame(bildlauf);
}
