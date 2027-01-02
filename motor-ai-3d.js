/* Motor AI – eigene 3D-Darstellung (Teil 1) und Motorbaukasten (Teil 2), ohne fremde Bibliothek */
// Kleine eigene 3D-Darstellung mit WebGL, ohne fremde Bibliothek.
// Kann genau das, was motor3d.js braucht: Grundformen, Gruppen, Metall mit Studiolicht, Antippen.
const Mini3D = (() => {
  const PI = Math.PI;
  /* ---------- Matrizen (spaltenweise, wie WebGL) ---------- */
  const mal = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
  const lage = (p, r) => { // Drehung X, dann Y, dann Z, danach Verschiebung
    const [a, b] = [Math.cos(r.x), Math.sin(r.x)], [c, d] = [Math.cos(r.y), Math.sin(r.y)], [e, f] = [Math.cos(r.z), Math.sin(r.z)];
    return new Float32Array([c * e, c * f, -d, 0, b * d * e - a * f, b * d * f + a * e, b * c, 0, a * d * e + b * f, a * d * f - b * e, a * c, 0, p.x, p.y, p.z, 1]);
  };
  const norm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
  const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], punkt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

  class V3 {
    constructor(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z; }
    set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; }
    mal(v, k) { return this.set(v.x * k, v.y * k, v.z * k); }
  }
  class Gruppe {
    constructor() { this.position = new V3(); this.rotation = new V3(); this.kinder = []; this.userData = {}; this.sichtbar = true; }
    add(...o) { this.kinder.push(...o); return this; }
    geheDurch(f) { f(this); this.kinder.forEach(k => k.geheDurch(f)); }
  }
  class Netz extends Gruppe { constructor(form, mat) { super(); this.form = form; this.mat = mat; } }

  /* ---------- Formen: Dreiecke mit Normalen ---------- */
  class Form {
    constructor() { this.p = []; this.n = []; }
    drei(a, b, c, na, nb, nc) { if (!na) na = nb = nc = norm(kreuz(minus(b, a), minus(c, a))); this.p.push(...a, ...b, ...c); this.n.push(...na, ...nb, ...nc); }
    vier(a, b, c, d, na, nb, nc, nd) { this.drei(a, b, c, na, nb, nc); this.drei(a, c, d, na, nc, nd); }
    wandle(m) {
      for (let i = 0; i < this.p.length; i += 3) {
        const [x, y, z] = [this.p[i], this.p[i + 1], this.p[i + 2]], [u, v, w] = [this.n[i], this.n[i + 1], this.n[i + 2]];
        for (let r = 0; r < 3; r++) { this.p[i + r] = m[r] * x + m[4 + r] * y + m[8 + r] * z + m[12 + r]; this.n[i + r] = m[r] * u + m[4 + r] * v + m[8 + r] * w; }
      }
      return this;
    }
    rotateX(a) { return this.wandle(lage(new V3(), new V3(a))); } rotateY(a) { return this.wandle(lage(new V3(), new V3(0, a))); } rotateZ(a) { return this.wandle(lage(new V3(), new V3(0, 0, a))); }
    translate(x, y, z) { return this.wandle(lage(new V3(x, y, z), new V3())); }
  }
  // Drehkörper um die Y-Achse aus Punkten [Radius, Höhe]
  function drehform(pkte, seg = 32) {
    const f = new Form(), ring = i => { const a = i / seg * PI * 2; return [Math.cos(a), Math.sin(a)]; };
    for (let j = 0; j < pkte.length - 1; j++) {
      const [r0, y0] = pkte[j], [r1, y1] = pkte[j + 1], [nr, ny] = norm([y1 - y0, r0 - r1]);
      if (r0 === r1 && y0 === y1) continue;
      for (let i = 0; i < seg; i++) {
        const [c, s] = ring(i), [d, t] = ring(i + 1), n0 = [c * nr, ny, s * nr], n1 = [d * nr, ny, t * nr];
        const a = [c * r0, y0, s * r0], b = [d * r0, y0, t * r0], e = [d * r1, y1, t * r1], g = [c * r1, y1, s * r1];
        if (r0 < 1e-6) f.drei(a, e, g, n0, n1, n0); else if (r1 < 1e-6) f.drei(a, b, g, n0, n1, n0); else f.vier(a, b, e, g, n0, n1, n1, n0);
      }
    }
    return f;
  }
  const zylinder = (oben, unten, h, seg = 32) => drehform([[0, -h / 2], [unten, -h / 2], [oben, h / 2], [0, h / 2]], seg);
  const ring = (R, r, seg = 40) => drehform([...Array(11)].map((_, i) => [R + Math.cos(i / 10 * PI * 2) * r, Math.sin(i / 10 * PI * 2) * r]), seg);
  function quader(x, y, z) {
    const f = new Form(), [a, b, c] = [x / 2, y / 2, z / 2];
    [[0, 1, 2], [1, 2, 0], [2, 0, 1]].forEach(([i, j, k]) => [-1, 1].forEach(s => {
      const e = (u, v) => { const p = [0, 0, 0], m = [a, b, c]; p[i] = s * m[i]; p[j] = u * m[j]; p[k] = v * m[k]; return p; }, n = [0, 0, 0]; n[i] = s;
      f.vier(e(-1, -1), e(1, -1), e(1, 1), e(-1, 1), n, n, n, n);
    }));
    return f;
  }
  // Rohr entlang einer weichen Kurve durch die Punkte, Enden geschlossen
  function rohr(pkte, r, laengs = 24, rund = 12) {
    const n = pkte.length, P = i => pkte[Math.max(0, Math.min(n - 1, i))], f = new Form();
    const ort = t => { const s = Math.min(n - 1.000001, t * (n - 1)), i = Math.floor(s), u = s - i, [a, b, c, d] = [P(i - 1), P(i), P(i + 1), P(i + 2)]; return [0, 1, 2].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3)); };
    let vor = null, quer = null, erste;
    for (let i = 0; i <= laengs; i++) {
      const c = ort(i / laengs), t = norm(minus(ort(Math.min(1, i / laengs + .004)), ort(Math.max(0, i / laengs - .004))));
      if (!quer) quer = Math.abs(t[1]) < .9 ? [0, 1, 0] : [1, 0, 0];
      const k = punkt(quer, t); quer = norm(quer.map((q, j) => q - k * t[j])); const b = kreuz(t, quer);
      const jetzt = [...Array(rund + 1)].map((_, j) => { const a = j / rund * PI * 2, m = quer.map((q, l) => q * Math.cos(a) + b[l] * Math.sin(a)); return [c.map((x, l) => x + m[l] * r), m]; });
      if (vor) for (let j = 0; j < rund; j++) f.vier(vor[j][0], vor[j + 1][0], jetzt[j + 1][0], jetzt[j][0], vor[j][1], vor[j + 1][1], jetzt[j + 1][1], jetzt[j][1]);
      if (i === 0 || i === laengs) for (let j = 0; j < rund; j++) f.drei(c, jetzt[j][0], jetzt[j + 1][0], t, t, t);
      vor = jetzt;
    }
    return f;
  }
  const flaeche2 = l => l.reduce((s, p, i) => { const q = l[(i + 1) % l.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
  const seite = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const schneidet = (a, b, c, d) => seite(a, b, c) * seite(a, b, d) < -1e-12 && seite(c, d, a) * seite(c, d, b) < -1e-12;
  // Fläche mit Löchern in Dreiecke zerlegen (Löcher mit Brücken verbinden, dann Ohren abschneiden)
  function dreiecke(rand, loecher) {
    let l = rand.slice(); const alle = [rand, ...loecher];
    const kanten = alle.flatMap(k => k.map((p, i) => [p, k[(i + 1) % k.length]]));
    loecher.slice().sort((a, b) => Math.max(...b.map(p => p[0])) - Math.max(...a.map(p => p[0]))).forEach(h => {
      let best = null;
      h.forEach((p, i) => l.forEach((q, j) => { const d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2; if ((!best || d < best[0]) && !kanten.some(([a, b]) => schneidet(p, q, a, b))) best = [d, i, j]; }));
      if (!best) return; const [, i, j] = best;
      l = [...l.slice(0, j + 1), ...h.slice(i), ...h.slice(0, i + 1), ...l.slice(j)];
    });
    const aus = [];
    for (let wache = 0; l.length > 3 && wache < 5000; wache++) {
      let ok = false;
      for (let i = 0; i < l.length; i++) {
        const a = l[(i + l.length - 1) % l.length], b = l[i], c = l[(i + 1) % l.length], s = seite(a, b, c);
        if (s < -1e-10) continue;
        if (s > 1e-10 && l.some(p => { const gl = q => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) < 1e-9; return !gl(a) && !gl(b) && !gl(c) && seite(a, b, p) > -1e-10 && seite(b, c, p) > -1e-10 && seite(c, a, p) > -1e-10; })) continue;
        if (s > 1e-10) aus.push([a, b, c]); l.splice(i, 1); ok = true; break;
      }
      if (!ok) break;
    }
    if (l.length === 3) aus.push(l); return aus;
  }
  // Umriss [x,y] entlang Z gezogen, mit gebrochenen Kanten
  function ziehform(rand, loecher, tiefe, fase = .03) {
    const f = new Form(), dreh = (l, plus) => flaeche2(l) > 0 === plus ? l : l.slice().reverse();
    rand = dreh(rand, true); loecher = loecher.map(l => dreh(l, false));
    dreiecke(rand, loecher).forEach(([a, b, c]) => [[-fase, -1], [tiefe + fase, 1]].forEach(([z, s]) => f.drei([...a, z], [...b, z], [...c, z], [0, 0, s], [0, 0, s], [0, 0, s])));
    [rand, ...loecher].forEach(l => {
      const n = l.length, kn = l.map((p, i) => { const q = l[(i + 1) % n]; return norm([q[1] - p[1], p[0] - q[0]]); });
      const an = (i, j) => { const a = kn[(i + n) % n], b = kn[(j + n) % n]; return a[0] * b[0] + a[1] * b[1] > .8 ? norm([a[0] + b[0], a[1] + b[1]]) : b; };
      const ecke = l.map((p, i) => { const a = kn[(i + n - 1) % n], b = kn[i], m = norm([a[0] + b[0], a[1] + b[1]]), k = Math.min(2, 1 / Math.max(.3, m[0] * b[0] + m[1] * b[1])); return [p[0] + m[0] * fase * k, p[1] + m[1] * fase * k]; });
      l.forEach((p, i) => {
        const j = (i + 1) % n, q = l[j], e = ecke[i], g = ecke[j], a = an(i - 1, i), b = an(j, i), w = 1 / Math.SQRT2, s = (v, z) => [v[0] * w, v[1] * w, z * w];
        f.vier([...e, 0], [...g, 0], [...g, tiefe], [...e, tiefe], [...a, 0], [...b, 0], [...b, 0], [...a, 0]);
        f.vier([...p, -fase], [...q, -fase], [...g, 0], [...e, 0], s(a, -1), s(b, -1), s(b, -1), s(a, -1));
        f.vier([...e, tiefe], [...g, tiefe], [...q, tiefe + fase], [...p, tiefe + fase], s(a, 1), s(b, 1), s(b, 1), s(a, 1));
      });
    });
    return f;
  }
  const kreis = (x, y, r, seg = 36) => [...Array(seg)].map((_, i) => [x + Math.cos(i / seg * PI * 2) * r, y + Math.sin(i / seg * PI * 2) * r]);
  const rechteck = (l, b, r, seg = 6) => [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].flatMap(([sx, sy, q]) => [...Array(seg + 1)].map((_, i) => { const a = (q + i / seg) * PI / 2; return [sx * (l / 2 - r) + Math.cos(a) * r, sy * (b / 2 - r) + Math.sin(a) * r]; }));

  // Unbewegte Netze einer Gruppe mit gleichem Material zusammenfassen (weniger Arbeit fürs Handy)
  function backe(g) {
    const topf = new Map(), rest = [];
    g.kinder.forEach(k => { if (!(k instanceof Netz) || k.kinder.length) { backe(k); rest.push(k); } else { const s = k.mat.farbe + '|' + k.mat.metall + '|' + k.mat.rau; (topf.get(s) || topf.set(s, []).get(s)).push(k); } });
    topf.forEach(l => {
      const f = new Form(), P = [], N = [];
      l.forEach(k => { k.form.wandle(lage(k.position, k.rotation)); for (const v of k.form.p) P.push(v); for (const v of k.form.n) N.push(v); });
      f.p = new Float32Array(P); f.n = new Float32Array(N); rest.push(new Netz(f, l[0].mat));
    });
    g.kinder = rest;
  }

  /* ---------- Zeichnen ---------- */
  const VS = `attribute vec3 p,n;uniform mat4 M,VP;varying vec3 P,N;void main(){vec4 w=M*vec4(p,1.);P=w.xyz;N=mat3(M)*n;gl_Position=VP*w;}`;
  const FS = `precision highp float;varying vec3 P,N;uniform vec3 C,K,G;uniform float me,ro,al;
  float kasten(vec3 d,vec3 c,float w,float r){return smoothstep(cos(min(w+r,3.1)),cos(max(w-r,0.)),dot(d,normalize(c)));}
  vec3 studio(vec3 d,float r){float s=.06+r*.75;vec3 c=mix(vec3(.10,.075,.08),vec3(.42,.40,.41),smoothstep(-.7,.9,d.y));
    c+=vec3(2.3,2.25,2.2)*kasten(d,vec3(-.15,1.,.25),.62,s)*(1.-.45*r);c+=vec3(1.7,1.6,1.55)*kasten(d,vec3(-1.,.25,.35),.34,s)*(1.-.4*r);
    c+=vec3(1.1,1.1,1.2)*kasten(d,vec3(1.,.35,-.2),.3,s)*(1.-.4*r);c+=vec3(.75,.72,.7)*kasten(d,vec3(.35,.05,1.),.28,s);return c;}
  void main(){vec3 V=normalize(K-P),n=normalize(N);if(dot(n,V)<0.)n=-n;vec3 L=normalize(vec3(-.5,.85,.6)),H=normalize(L+V),R=reflect(-V,n);
    vec3 F0=mix(vec3(.04),C,me);float nv=max(dot(n,V),0.),nl=max(dot(n,L),0.),nh=max(dot(n,H),0.),a=ro*ro,q=nh*nh*(a*a-1.)+1.;
    vec3 F=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);
    vec3 licht=mix(vec3(.16,.12,.13),vec3(.62,.6,.6),n.y*.5+.5)+vec3(.95,.9,.86)*nl;
    vec3 c=C*(1.-me)*licht+studio(R,ro)*F+F0*nl*min(a*a/(3.14*q*q),6.)*.35+G;
    c*=.92;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))*al,al);}`;

  function Maler(canvas) {
    const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true }); if (!gl) throw new Error('WebGL fehlt');
    let prog, U, ort, stand = 0;
    const richte = () => {
      stand++; prog = gl.createProgram();
      [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(([t, s]) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(prog, h); });
      gl.bindAttribLocation(prog, 0, 'p'); gl.bindAttribLocation(prog, 1, 'n'); gl.linkProgram(prog); gl.useProgram(prog);
      U = Object.fromEntries(['M', 'VP', 'C', 'K', 'G', 'me', 'ro', 'al'].map(k => [k, gl.getUniformLocation(prog, k)]));
      gl.enable(gl.DEPTH_TEST); gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);
    };
    richte(); canvas.addEventListener('webglcontextlost', e => e.preventDefault()); canvas.addEventListener('webglcontextrestored', richte);
    const farbe = hex => [16, 8, 0].map(s => ((hex >> s & 255) / 255) ** 2.2);
    const sammle = (g, m, aus) => { if (!g.sichtbar) return aus; const w = mal(m, lage(g.position, g.rotation)); g.welt = w; if (g.form) aus.push(g); g.kinder.forEach(k => sammle(k, w, aus)); return aus; };
    const EINS = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
    let blick = null;
    return {
      groesse(w, h) { const d = Math.min(devicePixelRatio || 1, 2); canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); gl.viewport(0, 0, canvas.width, canvas.height); },
      weg(g) { g.geheDurch(o => { if (o.form?.vbo) { gl.deleteBuffer(o.form.vbo); gl.deleteBuffer(o.form.nbo); } }); },
      male(szene, auge, zielpkt, winkel, seitenv) {
        if (gl.isContextLost()) return;
        const z = norm(minus(auge, zielpkt)), x = norm(kreuz([0, 1, 0], z)), y = kreuz(z, x), t = 1 / Math.tan(winkel / 2), n = .1, f = 200;
        const V = new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -punkt(x, auge), -punkt(y, auge), -punkt(z, auge), 1]);
        const VP = mal(new Float32Array([t / seitenv, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]), V);
        blick = { auge, x, y, z, t, seitenv };
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniformMatrix4fv(U.VP, false, VP); gl.uniform3fv(U.K, auge);
        const l = sammle(szene, EINS, []);
        [l.filter(o => o.mat.deckkraft === 1), l.filter(o => o.mat.deckkraft < 1)].forEach((teil, i) => {
          if (i) { gl.enable(gl.BLEND); gl.depthMask(false); }
          teil.forEach(o => {
            const g = o.form, m = o.mat;
            if (g.stand !== stand) { g.stand = stand; g.vbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, g.vbo); gl.bufferData(gl.ARRAY_BUFFER, g.p, gl.STATIC_DRAW); g.nbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, g.nbo); gl.bufferData(gl.ARRAY_BUFFER, g.n, gl.STATIC_DRAW); }
            gl.bindBuffer(gl.ARRAY_BUFFER, g.vbo); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, g.nbo); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
            gl.uniformMatrix4fv(U.M, false, o.welt); gl.uniform3fv(U.C, farbe(m.farbe)); gl.uniform3fv(U.G, m.glut || [0, 0, 0]); gl.uniform1f(U.me, m.metall); gl.uniform1f(U.ro, m.rau); gl.uniform1f(U.al, m.deckkraft);
            gl.drawArrays(gl.TRIANGLES, 0, g.p.length / 3);
          });
          if (i) { gl.disable(gl.BLEND); gl.depthMask(true); }
        });
      },
      // Welches Netz liegt unter dem Punkt (nx, ny von -1 bis 1)?
      treffe(szene, nx, ny, darf) {
        if (!blick) return null; const { auge, x, y, z, t, seitenv } = blick, d = norm([0, 1, 2].map(i => x[i] * nx * seitenv / t + y[i] * ny / t - z[i])); let best = Infinity, treffer = null;
        sammle(szene, EINS, []).filter(darf).forEach(o => {
          const m = o.welt, p = o.form.p, r = minus(auge, [m[12], m[13], m[14]]), O = [0, 4, 8].map(k => m[k] * r[0] + m[k + 1] * r[1] + m[k + 2] * r[2]), D = [0, 4, 8].map(k => m[k] * d[0] + m[k + 1] * d[1] + m[k + 2] * d[2]);
          for (let i = 0; i < p.length; i += 9) {
            const ax = p[i], ay = p[i + 1], az = p[i + 2], e1 = p[i + 3] - ax, e2 = p[i + 4] - ay, e3 = p[i + 5] - az, f1 = p[i + 6] - ax, f2 = p[i + 7] - ay, f3 = p[i + 8] - az;
            const h1 = D[1] * f3 - D[2] * f2, h2 = D[2] * f1 - D[0] * f3, h3 = D[0] * f2 - D[1] * f1, a = e1 * h1 + e2 * h2 + e3 * h3; if (Math.abs(a) < 1e-12) continue;
            const s1 = O[0] - ax, s2 = O[1] - ay, s3 = O[2] - az, u = (s1 * h1 + s2 * h2 + s3 * h3) / a; if (u < 0 || u > 1) continue;
            const q1 = s2 * e3 - s3 * e2, q2 = s3 * e1 - s1 * e3, q3 = s1 * e2 - s2 * e1, v = (D[0] * q1 + D[1] * q2 + D[2] * q3) / a; if (v < 0 || u + v > 1) continue;
            const w = (f1 * q1 + f2 * q2 + f3 * q3) / a; if (w > .01 && w < best) { best = w; treffer = o; }
          }
        });
        return treffer;
      },
    };
  }
  return { V3, Gruppe, Netz, Form, zylinder, drehform, ring, quader, rohr, ziehform, kreis, rechteck, backe, Maler };
})();

// Baut einen Motor aus einfachen Formen: Reihe (R2 bis R6) oder V (V6, V8).
// Eigenes Schema der Bauart, keine Herstellerzeichnung. Kurbelwelle liegt auf der X-Achse.
const BAUFORMEN = {
  AB: { n: 4, phase: [0, 180, 180, 0], ab: 1 }, // Außenborder: Reihenvierzylinder hochkant, mit Haube, Schaft und Propeller
  R1: { n: 1, phase: [0] }, V2: { n: 1, v: 1, phase: [0] }, V10: { n: 5, v: 1, phase: [0, 144, 216, 288, 72] }, V12: { n: 6, v: 1, phase: [0, 120, 240, 240, 120, 0] }, E: { elektro: 1 }, B4: { n: 2, v: 1, box: 1, phase: [0, 180] }, B6: { n: 3, v: 1, box: 1, phase: [0, 120, 240] },
  R2: { n: 2, phase: [0, 180] }, R3: { n: 3, phase: [0, 120, 240] }, R4: { n: 4, phase: [0, 180, 180, 0] },
  R5: { n: 5, phase: [0, 144, 216, 288, 72] }, R6: { n: 6, phase: [0, 120, 240, 240, 120, 0] },
  V6: { n: 3, v: 1, phase: [0, 120, 240] }, V8: { n: 4, v: 1, phase: [0, 90, 270, 180] },
};

// still = true: nur für Vorschaubilder, ohne laufende Animation
function Motor3D(canvas, { beiAuswahl = () => {}, still = false, merke = false, erster = '' } = {}) {
  const M = Mini3D, PI = Math.PI, maler = M.Maler(canvas);
  let seitenverhaeltnis = 1;
  const FARBE = {
    guss: [0x85898d, .75, .5], alu: [0xc9cccf, .85, .34], stahl: [0xd9dcdf, 1, .2], dunkel: [0x26282b, .35, .5],
    deckel: [0x8e1f32, .45, .32], plastik: [0x1b1c1e, .1, .55], abgas: [0x9a6f55, .85, .42], messing: [0xd2a03c, .9, .3], kolben: [0xe6e7e8, .8, .28],
  };
  const S = 1.06, BOHR = .42, HUB = .42, PLEUEL = 1.35;
  let wurzel, teile, bewegt, bauart, lauf = false, winkel = .5, zerlegt = 0, ziel = 0, offen = false, gewaehlt = null, tempo = 5, hitze = 0, feuer = [], ruck = 0;

  const vorrat = {};
  function baue(form, wahl = {}) {
    if (!merke) return neu(form, wahl);
    const k = form + JSON.stringify(wahl); if (!vorrat[k]) { if (!neu(form, wahl)) return false; vorrat[k] = [wurzel, teile, bewegt, feuer, bauart, masse]; return true; }
    [wurzel, teile, bewegt, feuer, bauart, masse] = vorrat[k]; hitze = ruck = 0; gewaehlt = null; stand = ''; gehaeuse(offen); stelle(); return true;
  }
  // Baut einen Motor auf Vorrat, ohne den sichtbaren zu verändern
  function vorbauen(form) { if (!merke || vorrat[form + '{}']) return; const jetzt = [wurzel, teile, bewegt, feuer, bauart, masse], h = [hitze, ruck, gewaehlt, offen]; offen = false; baue(form); [wurzel, teile, bewegt, feuer, bauart, masse] = jetzt; [hitze, ruck, gewaehlt, offen] = h; stand = ''; }
  function neu(form, { aufladung = '', diesel = false, zweitakt = false } = {}) {
    const B = BAUFORMEN[form]; if (!B) return false;
    if (wurzel && !merke) maler.weg(wurzel);
    wurzel = new M.Gruppe(); teile = {}; bewegt = []; feuer = []; hitze = ruck = 0; gewaehlt = null; bauart = B;
    if (B.elektro) return elektro();
    const luft = n1 => n1 === 1 && !B.v || zweitakt;
    const X = !!B.box, vb = X ? .27 : .11, { n, phase } = B, len = n * S + .16, x0 = -(n - 1) * S / 2, seiten = B.v ? [-1, 1] : [1], schraeg = X ? PI / 2 : B.v ? PI / 4 : 0;

    const stoff = f => ({ farbe: FARBE[f][0], metall: FARBE[f][1], rau: FARBE[f][2], deckkraft: 1, glut: null });
    // Teil anlegen: Gruppe mit Richtung, in die sie beim Zerlegen wandert
    const teil = (id, farbe, dx, dy, dz, eltern = wurzel) => {
      const g = new M.Gruppe();
      g.userData = { id, weg: new M.V3(dx, dy, dz) }; eltern.add(g); g.mat = stoff(farbe); g.mat.farbeWerk = FARBE[farbe][0];
      (teile[id] ||= []).push(g); return g;
    };
    const setz = (g, geo, x = 0, y = 0, z = 0, mat) => { const m = new M.Netz(geo, mat || g.mat); m.position.set(x, y, z); g.add(m); return m; };
    const zyl = M.zylinder;
    const xzyl = (r, h, s = 36) => zyl(r, r, h, s).rotateZ(PI / 2);
    // Platte mit runden Ecken (Grundriss x/z), nach oben gezogen, wahlweise mit Bohrungen
    const platte = (l, b, h, r = .1, loecher = [], fase = .03) =>
      M.ziehform(M.rechteck(l - 2 * fase, b - 2 * fase, r), loecher.map(([x, rad]) => M.kreis(x, 0, rad + fase)), h - 2 * fase, fase).rotateX(-PI / 2).translate(0, fase, 0);
    // Profil (z/y) entlang der Kurbelwelle gezogen
    const profil = (pkte, l, loecher = []) => M.ziehform(pkte.map(([z, y]) => [-z, y]), loecher, l - .06, .03).rotateY(PI / 2).translate(-l / 2 + .03, 0, 0);
    const rohr = M.rohr;
    const xs = [...Array(n)].map((_, i) => x0 + i * S);

    // Kurbelwelle
    const kw = teil('kurbelwelle', 'stahl', 0, -1.35, 0), kd = new M.Gruppe(); kw.add(kd);
    kd.add(new M.Netz(xzyl(.15, len + .5), kw.mat));
    // Boxer: jeder Zylinder hat seinen eigenen Zapfen
    (X ? xs.flatMap((x, i) => [[x - vb, phase[i] + 180], [x + vb, phase[i]]]) : xs.map((x, i) => [x, phase[i]])).forEach(([x, w0]) => {
      const a = w0 * PI / 180, g = new M.Gruppe(); g.rotation.x = a; g.position.x = x; kd.add(g);
      const zapfen = new M.Netz(xzyl(.14, X ? .26 : B.v ? .46 : .3), kw.mat); zapfen.position.y = HUB; g.add(zapfen);
      [-1, 1].forEach(s => {
        const w = new M.Netz(profil([[-.17, HUB + .16], [.17, HUB + .16], [.24, 0], [.42, -.2], [.3, -.48], [-.3, -.48], [-.42, -.2], [-.24, 0]], .13), kw.mat);
        w.position.x = s * (X ? .19 : B.v ? .3 : .22); g.add(w);
      });
    });

    // Kurbelgehäuse
    const block = teil('motorblock', 'guss', 0, 0, 0);
    const kg = X ? [[-.45, -.72], [.45, -.72], [.78, -.5], [.78, .5], [.4, .78], [-.4, .78], [-.78, .5], [-.78, -.5]] : B.v ? [[-.8, -.5], [.8, -.5], [.86, .1], [1.05, .32], [.32, 1.06], [-.32, 1.06], [-1.05, .32], [-.86, .1]]
      : [[-.74, -.5], [.74, -.5], [.74, .2], [.6, .78], [-.6, .78], [-.74, .2]];
    setz(block, profil(kg, len, [M.kreis(0, 0, .5)]));
    if (!X) xs.forEach(x => [-1, 1].forEach(s => setz(block, M.quader(.07, .62, .1), x + S / 2 * (x < 0 ? 1 : -1), -.12, s * (B.v ? .86 : .76))));

    // Ölwanne
    const wanne = teil('oelwanne', 'dunkel', 0, -2.15, 0), wb = X ? .42 : B.v ? .8 : .72, wy = X ? -.16 : 0;
    setz(wanne, platte(len + .04, wb * 2 + .12, .1, .08), 0, -.62 + wy);
    setz(wanne, profil([[-wb, -.6], [wb, -.6], [wb * .72, -1.18], [-wb * .72, -1.18]], len * .94), 0, wy);
    setz(wanne, xzyl(.07, .1, 6), len * .47 + .02, -1.02, 0, stoff('messing'));

    seiten.forEach((s, bi) => {
      const bank = new M.Gruppe(); bank.rotation.x = s * schraeg; bank.position.x = B.v ? s * vb : 0; wurzel.add(bank);
      const f = B.v ? .8 : 1, teilB = (id, farbe, dx, dy, dz) => teil(id, farbe, dx, dy * f, dz, bank);

      const zb = teilB('motorblock', 'guss', 0, 0, 0);
      if (X) xs.forEach(x => { setz(zb, M.drehform([[BOHR, 0], [BOHR + .05, 0], [BOHR + .05, 1.36], [BOHR, 1.36], [BOHR, 0]], 40), x, .74); for (let i = 0; i < 8; i++) setz(zb, M.drehform([[BOHR + .03, 0], [BOHR + .1, 0], [BOHR + .1, .045], [BOHR + .03, .045], [BOHR + .03, 0]], 36), x, .9 + i * .14); });
      else setz(zb, platte(len, 1.24, 1.38, .16, xs.map(x => [x, BOHR])), 0, .72);
      if (X); else if (luft(n)) for (let i = 0; i < 7; i++) setz(zb, platte(len + .34, 1.58, .07, .2, xs.map(x => [x, BOHR]), .015), 0, .92 + i * .165); // Kühlrippen
      else xs.forEach(x => [-1, 1].forEach(q => setz(zb, zyl(.3, .3, 1.0, 24), x, 1.38, q * .37)));

      const kolben = teilB('kolben', 'kolben', 0, 2.45, 0), pleuel = teilB('pleuel', 'stahl', 0, 2.45, 0);
      const ringe = stoff('dunkel'), bolzen = stoff('stahl');
      xs.forEach((x, i) => {
        const k = new M.Gruppe(); kolben.add(k); k.position.x = x;
        const p = [[0, .27], [BOHR - .04, .27], [BOHR - .015, .25], [BOHR - .015, .2], [BOHR - .04, .2], [BOHR - .04, .165], [BOHR - .015, .165], [BOHR - .015, .12], [BOHR - .04, .12], [BOHR - .04, .085], [BOHR - .015, .085], [BOHR - .015, -.23], [BOHR - .07, -.23], [BOHR - .07, .02], [0, .02]];
        k.add(new M.Netz(M.drehform(p, 40), kolben.mat));
        [.182, .102].forEach(y => { const r = new M.Netz(M.ring(BOHR - .024, .014), ringe); r.position.y = y; k.add(r); });
        k.add(new M.Netz(xzyl(.09, .62), bolzen));
        const l = new M.Gruppe(); pleuel.add(l); l.position.x = x;
        l.add(new M.Netz(xzyl(.215, .17), pleuel.mat));
        const st = new M.Netz(M.quader(.09, PLEUEL - .3, .2), pleuel.mat); st.position.y = PLEUEL / 2; l.add(st);
        const ob = new M.Netz(xzyl(.145, .17), pleuel.mat); ob.position.y = PLEUEL; l.add(ob);
        bewegt.push({ k, l, phase: (phase[i] + (X && s < 0 ? 180 : 0)) * PI / 180 - s * schraeg });
        // Flamme im Zylinder: sitzt über dem Kolben und wird sichtbar, wenn er nach unten läuft
        const fl = new M.Gruppe(), fm = { farbe: 0xff9a20, metall: 0, rau: 1, deckkraft: .85, glut: [1, .5, .1] }; fl.sichtbar = false; bank.add(fl);
        fl.add(new M.Netz(M.zylinder(BOHR - .02, BOHR - .02, .72, 28).translate(x, 1.74, 0), fm));
        feuer.push({ fl, fm, oben: (((s * schraeg - (phase[i] + (X && s < 0 ? 180 : 0)) * PI / 180) % (2 * PI)) + 2 * PI) % (2 * PI) });
      });

      const ventile = teilB('ventile', 'stahl', 0, 2.7, 0), feder = stoff('messing');
      xs.forEach(x => [-1, 1].forEach(q => [-1, 1].forEach(w => {
        const v = new M.Gruppe(); v.position.set(x + w * .17, 2.12, q * .16); v.rotation.x = q * .2; ventile.add(v);
        v.add(new M.Netz(zyl(.03, .135, .07, 20), ventile.mat));
        const st = new M.Netz(zyl(.026, .026, .6, 10), ventile.mat); st.position.y = .32; v.add(st);
        const spirale = [...Array(40)].map((_, i) => [Math.cos(i * .95) * .075, .34 + i * .0058, Math.sin(i * .95) * .075]);
        v.add(new M.Netz(M.rohr(spirale, .013, 80, 5), feder));
      })));

      const kopf = teilB('zylinderkopf', 'alu', 0, 3.4, 0);
      if (X) xs.forEach(x => { for (let i = 0; i < 4; i++) setz(kopf, platte(1.0, 1.16, .06, .2, [], .012), x, 2.14 + i * .13); setz(kopf, platte(.86, 1.0, .56, .18), x, 2.12); });
      else setz(kopf, platte(len, 1.28, .56, .1, xs.map(x => [x, .1])), 0, 2.12);
      xs.forEach(x => [-1, 1].forEach(q => {
        setz(kopf, xzyl(.17, .1, 24).rotateY(PI / 2), x, 2.4, q * .64);
        [-1, 1].forEach(w => setz(kopf, zyl(.05, .05, .08, 6), x + w * .4, 2.7, q * .52));
      }));

      const nw = teilB('nockenwellen', 'stahl', 0, 3.75, 0);
      [-1, 1].forEach(q => {
        const w = new M.Gruppe(); w.position.set(0, 2.84, q * .28); nw.add(w); bewegt.push({ nocke: w });
        w.add(new M.Netz(xzyl(.07, len + .3), nw.mat));
        xs.forEach((x, i) => [-1, 1].forEach(e => {
          const no = new M.Netz(profil([...Array(20)].map((_, j) => { const a = j / 20 * PI * 2, r = .105 + .075 * Math.max(0, Math.cos(a)) ** 3; return [Math.sin(a) * r, Math.cos(a) * r]; }), .13), nw.mat);
          no.position.x = x + e * .17; no.rotation.x = phase[i] * PI / 360 + (q > 0 ? 1.9 : 0); w.add(no);
        }));
      });

      const deckel = teilB('ventildeckel', 'deckel', 0, 4.2, 0);
      if (X) xs.forEach(x => { setz(deckel, platte(.86, .94, .06, .14, [], .015), x, 2.7); setz(deckel, platte(.76, .84, .26, .2, [], .06), x, 2.75); });
      else {
        setz(deckel, platte(len + .02, 1.26, .1, .1), 0, 2.7);
        setz(deckel, platte(len * .97, 1.08, .42, .2, [], .07), 0, 2.76);
        setz(deckel, platte(len * .9, .3, .06, .1), 0, 3.16, 0, stoff('alu'));
      }
      if (bi === 0 && !X) { setz(deckel, zyl(.15, .15, .14, 24), -len * .36, 3.24, .36); }

      const zuend = teilB(diesel ? 'injektoren' : 'zuendkerzen', diesel ? 'stahl' : 'plastik', 0, 4.85, 0), hell = stoff(diesel ? 'messing' : 'stahl');
      if (zweitakt) { for (let i = 0; i < 3; i++) setz(kopf, platte(len + .34, 1.58, .07, .2, [], .015), 0, 2.2 + i * .165); xs.forEach(x => { setz(zuend, zyl(.07, .1, .34, 16), x, 2.94); setz(zuend, zyl(.05, .04, .5, 14), x, 2.6, 0, hell); }); }
      else if (X) xs.forEach(x => { setz(zuend, zyl(.05, .05, .34, 14).rotateX(PI / 2), x + .2, 2.3, -s * .72, hell); setz(zuend, zyl(.075, .075, .2, 14).rotateX(PI / 2), x + .2, 2.3, -s * .92); setz(zuend, rohr([[x + .2, 2.3, -s * .98], [x + .2, 2.0, -s * 1.1], [x + .15, 1.2, -s * 1.0], [x * .5 - len * .2, .5, -s * .95]], .028)); });
      else xs.forEach(x => {
        setz(zuend, M.quader(.26, .13, .3), x, 3.3);
        setz(zuend, zyl(.08, .08, .34, 16), x, 3.1);
        setz(zuend, zyl(.05, .04, .62, 14), x, 2.65, 0, hell);
      });

      // Abgasseite
      const ab = teilB('abgaskruemmer', 'abgas', 0, .7, s * 1.9), rx = len * .5 - .5;
      xs.forEach(x => {
        setz(ab, M.quader(.42, .36, .06), x, 2.4, s * .72);
        setz(ab, rohr([[x, 2.4, s * .74], [x, 2.36, s * 1.0], [x + (rx - x) * .25, 2.16, s * 1.2], [x + (rx - x) * .6, 2.0, s * 1.24]], .11));
      });
      setz(ab, xzyl(.17, len * .72), rx * .3, 1.98, s * 1.24);
      if (aufladung === 't') {
        const tb = teilB('turbolader', 'alu', 0, .2, s * 3.1), tx = rx * .3;
        const schnecke = (x, m) => { const sp = [...Array(30)].map((_, i) => { const a = i / 29 * PI * 1.9, r = .3 + .03 * i / 29; return [x, 1.42 + Math.cos(a) * r, s * 1.42 + Math.sin(a) * r]; }); setz(tb, M.rohr(sp, .14, 50, 14), 0, 0, 0, m); setz(tb, xzyl(.3, .2), x, 1.42, s * 1.42, m); };
        const heiss = stoff('abgas'); schnecke(tx + .34, heiss); schnecke(tx - .34, tb.mat);
        setz(tb, xzyl(.15, .7), tx, 1.42, s * 1.42, stoff('guss'));
        setz(tb, xzyl(.2, .3), tx - .6, 1.42, s * 1.42); setz(tb, xzyl(.13, .04), tx - .76, 1.42, s * 1.42, stoff('dunkel'));
        setz(tb, xzyl(.18, .3), tx + .6, 1.42, s * 1.42, heiss);
      }

      // Steuertrieb: Räder plus Kette/Riemen als Hülle um die Räder
      const kette = teilB('steuertrieb', 'dunkel', -1.5, 0, 0), kx = -len / 2 - .14 - bi * .1, raeder = [[0, 0, .2], [2.84, .28, .27], [2.84, -.28, .27]], rad = stoff('stahl');
      raeder.forEach(([y, z, r]) => { setz(kette, xzyl(r, .09), kx, y, z, rad); setz(kette, xzyl(.09, .13), kx, y, z); });
      const pk = raeder.flatMap(([y, z, r]) => [...Array(28)].map((_, i) => [z + Math.cos(i / 28 * PI * 2) * (r + .03), y + Math.sin(i / 28 * PI * 2) * (r + .03)])).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const kreuz = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
      const halb = l => { const h = []; l.forEach(p => { while (h.length > 1 && kreuz(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop(); h.push(p); }); h.pop(); return h; };
      const huelle = [...halb(pk), ...halb([...pk].reverse())];
      huelle.forEach((p, i) => {
        const q = huelle[(i + 1) % huelle.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]), st = Math.max(1, Math.round(l / .085));
        for (let j = 0; j < st; j++) {
          const u = (j + .5) / st, m = setz(kette, M.quader(.11, .05, l / st * .82), kx, p[1] + (q[1] - p[1]) * u, p[0] + (q[0] - p[0]) * u);
          m.rotation.x = -Math.atan2(q[1] - p[1], q[0] - p[0]);
        }
      });

      if (!B.v) {
        const an = teilB('ansaugkruemmer', 'plastik', 0, .9, -2.1);
        xs.forEach(x => setz(an, rohr([[x, 2.4, -.68], [x, 2.44, -1.0], [x, 2.2, -1.36], [x, 1.7, -1.4]], .15)));
        setz(an, xzyl(.27, len * .95), 0, 1.6, -1.38); setz(an, xzyl(.19, .3), -len * .55, 1.6, -1.38, stoff('alu'));
      }
    });

    if (B.v) {
      const an = teil('ansaugkruemmer', 'plastik', 0, 3.1, 0);
      if (X) { setz(an, platte(len * .8, .5, .3, .14, [], .06), 0, 1.02); seiten.forEach(s => xs.forEach(x => setz(an, rohr([[x + s * vb - .15, .6, s * 2.36], [x + s * vb - .15, .95, s * 2.3], [x + s * vb - .15, 1.2, s * 1.7], [x + s * vb * .5, 1.2, s * .8], [x, 1.18, s * .2]], .1)))); }
      else {
      setz(an, platte(len * .94, .92, .42, .2, [], .08), 0, 2.84);
      seiten.forEach(s => xs.forEach(x => setz(an, rohr([[x + s * .11, 2.16, s * 1.3], [x + s * .11, 2.5, s * 1.02], [x + s * .06, 2.84, s * .72], [x, 3.02, s * .4]], .14))));
      setz(an, xzyl(.2, .3), -len * .54, 3.05, 0, stoff('alu')); }
    }
    if (aufladung === 'k') {
      const ko = B.v ? teil('kompressor', 'alu', 0, 3.75, 0) : teil('kompressor', 'alu', 0, -.4, -3.1), y = B.v ? 3.5 : .85, z = B.v ? 0 : -1.25;
      [-1, 1].forEach(q => setz(ko, xzyl(.25, len * .55), 0, y, z + q * .2));
      for (let i = 0; i < 6; i++) setz(ko, M.quader(.04, .56, .92), -len * .22 + i * len * .088, y, z);
      setz(ko, xzyl(.09, .4), -len * .36, y, z - .2, stoff('stahl')); setz(ko, xzyl(.23, .16), -len * .36 - .22, y, z - .2, stoff('dunkel'));
    }

    // Vorne und hinten
    const rs = teil('riemenscheibe', 'dunkel', -2.0, -.7, 0), rx = -len / 2 - .4;
    [.38, .33, .38, .33, .38].forEach((r, i) => setz(rs, xzyl(r, .045), rx + i * .045, 0, 0)); setz(rs, xzyl(.13, .28, 6), rx, 0, 0, stoff('stahl'));
    const sr = teil('schwungrad', 'stahl', 1.7, -.7, 0), sx = len / 2 + .3;
    setz(sr, xzyl(.78, .14, 60), sx, 0, 0); setz(sr, xzyl(.52, .1, 48), sx + .1, 0, 0, stoff('guss'));
    for (let i = 0; i < 60; i++) { const a = i / 60 * PI * 2, m = setz(sr, M.quader(.11, .06, .045), sx, Math.cos(a) * .8, Math.sin(a) * .8); m.rotation.x = a; }
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; setz(sr, xzyl(.035, .06, 6), sx + .17, Math.cos(a) * .26, Math.sin(a) * .26, stoff('dunkel')); }
    bewegt.push({ dreh: [kd] });
    const of = teil('oelfilter', 'messing', 0, -.9, -2.2);
    { const g = new M.Gruppe(); g.position.set(-len * .3, -.05, B.v ? -.95 : -.85); g.rotation.x = -PI / 2; of.add(g);
      g.add(new M.Netz(zyl(.21, .21, .5, 28), of.mat)); const d = new M.Netz(zyl(.17, .21, .06, 28), of.mat); d.position.y = .28; g.add(d); }

    if (B.ab) aussenborder(teil, setz, stoff);
    M.backe(wurzel);
    Object.values(teile).flat().forEach(g => g.geheDurch(o => { o.userData.teil = g.userData.id; }));
    // Zweitakter: kein Ventiltrieb, kein Ölkreislauf
    // Flugmotor: Stoßstangen statt Nockenwellen im Kopf, kein Riemen
    if (X) { ['nockenwellen', 'steuertrieb', 'riemenscheibe'].forEach(id => teile[id].forEach(g => { g.sichtbar = false; })); delete teile.nockenwellen; delete teile.steuertrieb; }
    if (zweitakt) ['ventile', 'nockenwellen', 'ventildeckel', 'steuertrieb', 'oelwanne', 'oelfilter'].forEach(id => { teile[id]?.forEach(g => { g.sichtbar = false; }); delete teile[id]; });
    // Zündfolge: jeder Zylinder zündet alle zwei Umdrehungen, möglichst gleichmäßig verteilt
    { const V = 4 * PI, N = feuer.length, ab = (a, b) => { const d = Math.abs(a - b) % V; return Math.min(d, V - d); }, null0 = feuer[0].oben, belegt = [];
      feuer.forEach(f => {
        const wahl = [f.oben, f.oben + 2 * PI], takt = w => { const q = ((w - null0 + V) % V) / (V / N); return Math.abs(q - Math.round(q)) < .02; }, frei = w => Math.min(V, ...belegt.map(b => ab(b, w)));
        const gut = wahl.filter(w => takt(w) && frei(w) > .1); f.zuend = gut.length ? gut[0] : wahl.sort((a, b) => frei(b) - frei(a))[0]; belegt.push(f.zuend);
      }); }
    masse = X ? { zu: [.1, 3.5], auf: [.3, 6.8] } : { zu: [B.v ? 1.0 : .95, Math.max(len * .62 + 1, B.v ? len * .4 + 2.8 : 3.1)], auf: [B.v ? 2.3 : 2.6, (B.v ? 6.8 : 6.7) + (n > 4 ? .5 : 0)] };
    if (B.ab) masse = { zu: [-1.6, 7.0], auf: [0, 9.9] };
    gehaeuse(offen); stelle(); return true;
  }

  // Außenborder: Der stehende Motor kippt auf die Seite (Kurbelwelle senkrecht, Schwungrad oben), darunter Schaft, Getriebe und Propeller
  function aussenborder(teil, setz, stoff) {
    const innen = new M.Gruppe(); innen.kinder = wurzel.kinder; wurzel.kinder = [innen]; innen.rotation.z = PI / 2; innen.position.set(.02, 1.05, 0);
    Object.values(teile).flat().forEach(g => { const w = g.userData.weg; w.set(w.x * .55, w.y * .95, w.z * .8); });
    ['oelwanne', 'oelfilter', 'riemenscheibe'].forEach(id => { teile[id]?.forEach(g => { g.sichtbar = false; }); }); ['oelwanne', 'oelfilter'].forEach(id => { delete teile[id]; });
    const lack = { ...stoff('dunkel'), farbe: 0x2c3a4c, metall: .55, rau: .26 }, tief = { ...stoff('dunkel'), farbe: 0x1b2430, metall: .4, rau: .42 }, pink = { ...stoff('dunkel'), farbe: 0xff4fa3, metall: .1, rau: .4 }, tuerkis = { ...stoff('dunkel'), farbe: 0x2fd6d0, metall: .1, rau: .4 };
    // Grundriss x/z: vorne (zum Boot) schmal, hinten rund; nach oben gezogen
    const form = (l, b, h, fase, spitz = .62) => M.ziehform([...Array(48)].map((_, i) => { const a = i / 48 * PI * 2, c = Math.cos(a), t = Math.sin(a), e = v => Math.sign(v) * Math.abs(v) ** .62; return [e(c) * (l / 2 - fase), e(t) * (b / 2 - fase) * (c > 0 ? 1 - (1 - spitz) * c : 1)]; }), [], h - 2 * fase, fase).rotateX(-PI / 2).translate(0, fase, 0);
    // Glatte Hülle durch Querschnitte [Höhe, Länge, Breite, Mitte x]: wie bei einer Bootshaube weich verzogen
    const huelle = (q, spitz = .7, n = 44, m = 30) => {
      const f = new M.Form(), N = q.length, P = i => q[Math.max(0, Math.min(N - 1, i))];
      const schnitt = v => { const t = Math.min(N - 1.00001, v * (N - 1)), i = Math.floor(t), u = t - i, [a, b, c, d] = [P(i - 1), P(i), P(i + 1), P(i + 2)]; return [0, 1, 2, 3].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3)); };
      const ort = (i, v) => { const [y, l, b, x] = schnitt(v), a = i / n * PI * 2, c = Math.cos(a), t = Math.sin(a), e = w => Math.sign(w) * Math.abs(w) ** .68; return [x + e(c) * l / 2, y, e(t) * b / 2 * (c > 0 ? 1 - (1 - spitz) * c : 1)]; };
      const nor = (i, v) => { const a = ort(i - .3, v), b = ort(i + .3, v), c = ort(i, Math.max(0, v - .01)), d = ort(i, Math.min(1, v + .01)), p = b.map((w, k) => w - a[k]), r = d.map((w, k) => w - c[k]), o = [r[1] * p[2] - r[2] * p[1], r[2] * p[0] - r[0] * p[2], r[0] * p[1] - r[1] * p[0]], g = Math.hypot(...o) || 1; return o.map(w => w / g); };
      for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) f.vier(ort(i, j / m), ort(i, (j + 1) / m), ort(i + 1, (j + 1) / m), ort(i + 1, j / m), nor(i, j / m), nor(i, (j + 1) / m), nor(i + 1, (j + 1) / m), nor(i + 1, j / m));
      [[0, -1], [1, 1]].forEach(([v, s]) => { const [y, , , x] = schnitt(v); for (let i = 0; i < n; i++) f.drei([x, y, 0], ort(i, v), ort(i + 1, v), [0, s, 0], [0, s, 0], [0, s, 0]); });
      return f;
    };
    const haube = teil('haube', 'dunkel', -.2, 4.3, 0);
    setz(haube, huelle([[-.95, 5.1, 3.5, -.8], [-.6, 5.35, 3.75, -.82], [.6, 5.5, 3.95, -.85], [1.9, 5.3, 3.85, -.95], [2.9, 4.9, 3.5, -1.08], [3.7, 4.1, 2.85, -1.2], [4.2, 2.9, 1.9, -1.28], [4.42, 1.3, .8, -1.3], [4.45, .05, .05, -1.3]]), 0, 0, 0, lack);
    setz(haube, form(5.57, 4.02, .15, .04, .7), -.84, .36, 0, pink); setz(haube, form(5.53, 3.98, .08, .02, .7), -.84, .12, 0, tuerkis);
    const wanne = teil('schaft', 'dunkel', 0, -.5, 0);
    setz(wanne, huelle([[-4.5, 2.5, 1.0, -.45], [-3.6, 2.7, 1.25, -.5], [-2.7, 3.4, 1.9, -.6], [-1.9, 4.5, 2.9, -.75], [-1.4, 5.0, 3.35, -.8], [-1.0, 5.15, 3.5, -.8]], .6), 0, 0, 0, tief);
    const unten = teil('getriebe', 'dunkel', 0, -1.3, 0);
    setz(unten, form(3.3, 1.5, .12, .04, .4), -.75, -4.75, 0, tief); setz(unten, form(1.9, .62, 1.3, .1, .3), -.3, -6.0, 0, lack);
    setz(unten, M.drehform([[0, -1.55], [.2, -1.5], [.36, -1.25], [.44, -.8], [.44, .5], [.4, .75], [0, .75]], 40).rotateZ(-PI / 2).rotateY(0), .1, -6.15, 0, lack);
    setz(unten, M.ziehform([[-.75, 0], [.6, 0], [.1, -1.05], [-.55, -1.05]], [], .1, .02).translate(0, 0, -.05), 0, -6.5, 0, tief);
    const prop = teil('propeller', 'stahl', -2.2, -1.3, 0), dreher = new M.Gruppe(); prop.add(dreher); dreher.position.set(-1.05, -6.15, 0);
    dreher.add(new M.Netz(M.drehform([[0, -.5], [.2, -.46], [.3, -.1], [.36, .42], [0, .42]], 32).rotateZ(-PI / 2), prop.mat));
    for (let i = 0; i < 3; i++) { const fl = new M.Gruppe(); fl.rotation.x = i * PI * 2 / 3; dreher.add(fl);
      fl.add(new M.Netz(M.ziehform([...Array(26)].map((_, k) => { const a = k / 26 * PI * 2; return [Math.cos(a) * .46 + Math.sin(a) * .1, .84 + Math.sin(a) * .62]; }), [], .05, .02).translate(0, 0, -.025).rotateY(PI / 2 - .55), prop.mat)); }
    bewegt.push({ dreh: [dreher] });
    const halt = teil('halterung', 'guss', 2.0, -.4, 0);
    [-.62, .62].forEach(z => { setz(halt, M.quader(.5, 2.7, .16), 1.75, -2.5, z); setz(halt, M.quader(1.0, .3, .16), 1.5, -1.25, z); });
    setz(halt, M.quader(.2, .5, 1.3), 1.9, -3.3, 0); setz(halt, M.quader(.16, .4, 1.3), 1.95, -1.9, 0); setz(halt, M.zylinder(.16, .16, 1.7, 24).rotateX(PI / 2), 1.25, -1.25, 0, stoff('stahl'));
  }

  // Elektromotor: Welle liegt ebenfalls auf der X-Achse
  function elektro() {
    const stoff = f => ({ farbe: FARBE[f][0], metall: FARBE[f][1], rau: FARBE[f][2], deckkraft: 1, glut: null }), kupfer = { ...stoff('abgas'), farbe: 0xc8743a, rau: .3 };
    const teil = (id, farbe, dx, dy, dz) => { const g = new M.Gruppe(); g.userData = { id, weg: new M.V3(dx, dy, dz) }; wurzel.add(g); g.mat = stoff(farbe); g.mat.farbeWerk = FARBE[farbe][0]; (teile[id] ||= []).push(g); return g; };
    const setz = (g, geo, x = 0, y = 0, z = 0, mat, rx = 0) => { const m = new M.Netz(geo, mat || g.mat); m.position.set(x, y, z); m.rotation.x = rx; g.add(m); };
    const xzyl = (r, h, s = 48) => M.zylinder(r, r, h, s).rotateZ(PI / 2), huelse = (a, i, h) => M.drehform([[i, -h / 2], [a, -h / 2], [a, h / 2], [i, h / 2], [i, -h / 2]], 64).rotateZ(PI / 2), rund = (n, f) => [...Array(n)].forEach((_, i) => f(i / n * PI * 2));
    const ge = teil('gehaeuse', 'guss', 0, 0, 0); setz(ge, huelse(1.2, 1.06, 2.5)); rund(30, a => { if (Math.cos(a) > -.72) setz(ge, M.quader(2.3, .16, .05), 0, Math.cos(a) * 1.26, Math.sin(a) * 1.26, null, a); });
    [-.8, .8].forEach(x => { setz(ge, M.quader(.42, .2, 2.3), x, -1.38, 0); setz(ge, M.quader(.36, .4, 1.3), x, -1.18, 0); });
    const kk = teil('klemmkasten', 'dunkel', 0, 2.1, 0); setz(kk, M.quader(.95, .42, .8), .2, 1.46, 0); setz(kk, M.quader(1.02, .06, .87), .2, 1.69, 0, stoff('alu')); setz(kk, xzyl(.1, .3, 20), .8, 1.44, 0, stoff('messing'));
    const st = teil('stator', 'stahl', -3.0, 0, 0); setz(st, huelse(1.05, .72, 1.7), 0, 0, 0, stoff('guss')); rund(18, a => { setz(st, M.quader(1.9, .2, .15), 0, Math.cos(a) * .76, Math.sin(a) * .76, kupfer, a); });
    [-1, 1].forEach(s => setz(st, M.ring(.85, .13, 48).rotateZ(PI / 2), s * .96, 0, 0, kupfer));
    const ro = teil('rotor', 'stahl', 3.1, 0, 0), rd = new M.Gruppe(); ro.add(rd); rd.add(new M.Netz(xzyl(.6, 1.6), stoff('guss')), new M.Netz(xzyl(.13, 4), ro.mat)); rund(16, a => { const m = new M.Netz(M.quader(1.68, .05, .09), stoff('alu')); m.position.set(0, Math.cos(a) * .6, Math.sin(a) * .6); m.rotation.x = a; rd.add(m); });
    [-1, 1].forEach(s => { const la = teil('lager', 'stahl', s * (s < 0 ? 4.35 : 5.0), 0, 0); setz(la, huelse(.34, .26, .2), s * 1.18); setz(la, huelse(.2, .14, .2), s * 1.18); rund(9, a => setz(la, M.drehform([...Array(9)].map((_, i) => { const w = -PI / 2 + i / 8 * PI; return [Math.max(0, Math.cos(w) * .06), Math.sin(w) * .06]; }), 12), s * 1.18, Math.cos(a) * .23, Math.sin(a) * .23, stoff('messing')));
      const d = teil('lagerschild', 'alu', s * (s < 0 ? 5.0 : 5.7), 0, 0); setz(d, huelse(1.2, .36, .13), s * 1.32); setz(d, huelse(.46, .17, .26), s * 1.4); rund(6, a => setz(d, xzyl(.06, .1, 6), s * 1.42, Math.cos(a) * 1.02, Math.sin(a) * 1.02, stoff('dunkel'))); });
    bewegt.push({ dreh: [rd] }); M.backe(wurzel); Object.values(teile).flat().forEach(g => g.geheDurch(o => { o.userData.teil = g.userData.id; }));
    masse = { zu: [.05, 2.75], auf: [.2, 7.6] }; gehaeuse(offen); stelle(); return true;
  }

  let masse;
  const kreis = () => {
    bewegt.forEach(b => {
      if (b.k) {
        const a = winkel + b.phase, y = Math.cos(a) * HUB, z = Math.sin(a) * HUB, h = Math.sqrt(PLEUEL ** 2 - z * z);
        b.k.position.y = y + h; b.l.position.y = y; b.l.position.z = z; b.l.rotation.x = Math.atan2(-z, h);
      } else if (b.nocke) b.nocke.rotation.x = winkel / 2; else b.dreh.forEach(o => o.rotation.x = winkel);
    });
    if (teile.schwungrad) { teile.schwungrad[0].rotation.x = winkel; teile.riemenscheibe[0].rotation.x = winkel; }
  };
  function stelle() {
    const e = zerlegt * zerlegt * (3 - 2 * zerlegt);
    Object.values(teile).flat().forEach(g => g.position.mal(g.userData.weg, e));
    kreis();
  }
  const HUELLE = ['haube', 'schaft', 'getriebe', 'gehaeuse', 'lagerschild', 'motorblock', 'zylinderkopf', 'ventildeckel', 'oelwanne'];
  function gehaeuse(an) {
    offen = an;
    faerbe();
  }
  function waehle(id) {
    gewaehlt = teile[id] ? id : null;
    faerbe();
  }
  function faerbe() {
    Object.entries(teile).forEach(([k, l]) => l.forEach(g => g.geheDurch(o => {
      if (!o.mat) return;
      o.mat.glut = k === gewaehlt ? [.55, .27, 0] : null;
      o.mat.deckkraft = offen && HUELLE.includes(k) ? (k === gewaehlt ? .5 : .13) : 1;
    })));
  }

  // Drehen, zoomen, antippen
  let stand = '', pausiert = false, dreh = -.72, kipp = .34, zoom = 1, selbst = true, letzte = 0;
  const finger = new Map(); let start = null, abstand = 0;
  canvas.addEventListener('pointerdown', e => { finger.set(e.pointerId, [e.clientX, e.clientY]); canvas.setPointerCapture?.(e.pointerId); if (finger.size === 1) start = [e.clientX, e.clientY]; else start = null; abstand = 0; selbst = false; });
  canvas.addEventListener('pointermove', e => {
    const v = finger.get(e.pointerId); if (!v) return;
    if (finger.size === 1) { dreh -= (e.clientX - v[0]) * .009; kipp = Math.max(-1.35, Math.min(1.45, kipp + (e.clientY - v[1]) * .008)); }
    finger.set(e.pointerId, [e.clientX, e.clientY]);
    if (finger.size === 2) { const [a, b] = [...finger.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (abstand) zoomen(abstand / d); abstand = d; }
    if (start && Math.hypot(e.clientX - start[0], e.clientY - start[1]) > 8) start = null;
  });
  const zoomen = f => { zoom = Math.max(.35, Math.min(1.7, zoom * f)); };
  const ende = e => {
    if (start && e.type === 'pointerup' && api.tippbar) {
      const r = canvas.getBoundingClientRect();
      const t = maler.treffe(wurzel, (e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2, o => !(offen && HUELLE.includes(o.userData.teil)));
      beiAuswahl(t ? t.userData.teil : null);
    }
    finger.delete(e.pointerId); start = null; abstand = 0;
  };
  canvas.addEventListener('pointerup', ende); canvas.addEventListener('pointercancel', ende);
  canvas.addEventListener('wheel', e => { if (!api.tippbar) return; e.preventDefault(); zoomen(1 + Math.sign(e.deltaY) * .08); }, { passive: false });
  canvas.addEventListener('keydown', e => {
    const k = { ArrowLeft: [-.15, 0], ArrowRight: [.15, 0], ArrowUp: [0, .12], ArrowDown: [0, -.12] }[e.key];
    if (k) { dreh += k[0]; kipp = Math.max(-1.35, Math.min(1.45, kipp + k[1])); selbst = false; e.preventDefault(); }
    if (e.key === '+') zoomen(.9); if (e.key === '-') zoomen(1.1);
  });

  const ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const groesse = new ResizeObserver(() => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    maler.groesse(w, h); seitenverhaeltnis = w / h; bild();
  });
  function bild() {
    if (!wurzel || !(still || canvas.clientWidth)) return;
    const e = zerlegt, [y0, r0] = masse.zu, [y1, r1] = masse.auf, y = y0 + (y1 - y0) * e, r = r0 + (r1 - r0) * e;
    const halbe = Math.min(1, seitenverhaeltnis * 1.12), d = r / Math.sin(15 * PI / 180) / halbe * zoom * .86;
    maler.male(wurzel, [Math.sin(dreh) * Math.cos(kipp) * d, y + Math.sin(kipp) * d, Math.cos(dreh) * Math.cos(kipp) * d], [0, y, 0], 30 * PI / 180, seitenverhaeltnis);
  }
  function schleife(t) {
    requestAnimationFrame(schleife);
    const dt = Math.min(.05, (t - letzte) / 1000 || 0); letzte = t;
    if (pausiert || !canvas.clientWidth || !wurzel) return;
    if (selbst && !ruhig) dreh += dt * .28;
    if (lauf) winkel += dt * tempo;
    const zeig = lauf && offen && zerlegt < .03;
    feuer.forEach(f => { const a = (((winkel - f.zuend) % (4 * PI)) + 4 * PI) % (4 * PI), k = a < PI ? 1 - a / PI : 0; f.fl.sichtbar = zeig && k > .04; f.fm.deckkraft = .25 + .65 * k; f.fm.glut = [1.3 * k, .55 * k, .08 * k]; });
    if (hitze > .01 || ruck) { // glühender Krümmer, Motor neigt sich beim Gasgeben
      if (gewaehlt !== 'abgaskruemmer') teile.abgaskruemmer?.forEach(g => g.geheDurch(o => { if (o.mat) o.mat.glut = [hitze * .85, hitze * .13, 0]; }));
      wurzel.rotation.x = ruhig ? 0 : ruck + (lauf ? Math.sin(t * .09) * .0022 : 0);
    } else wurzel.rotation.x = 0;
    if (Math.abs(ziel - zerlegt) > .001) { zerlegt = ruhig ? ziel : zerlegt + (ziel - zerlegt) * Math.min(1, dt * 7); stelle(); } else if (lauf) kreis();
    // Nur neu zeichnen, wenn sich etwas geändert hat (schont Akku und Lüfter)
    const jetzt = [dreh, kipp, zoom, zerlegt, winkel, gewaehlt, offen, hitze, bauart.n, bauart.v].join(); if (jetzt === stand) return; stand = jetzt; bild();
  }
  const api = {
    pause: an => { pausiert = an; },
    // Direkt vom Scrollen gesteuert: Drehung, Neigung, Abstand, Zerlegung
    fuehre: (d, k, z, e) => { selbst = false; dreh = d; kipp = k; zoom = z; if (Math.abs(e - zerlegt) > .0005) { zerlegt = ziel = e; stelle(); } },
    tippbar: false, baue, vorbauen, waehle, gehaeuse,
    zerlege: v => { ziel = v; }, laufen: an => { lauf = an; if (!an) { tempo = 5; ruck = 0; hitze = 0; feuer.forEach(f => { f.fl.sichtbar = false; }); faerbe(); } },
    gang: (v, r, h) => { tempo = v; ruck = r; hitze = h; },
    zuendwinkel: () => { const g = feuer.map(f => f.zuend * 180 / PI), m = Math.min(...g); if (!g.length) return []; if (bauart.v && g.length === 6) return [0, 120, 240, 360, 480, 600]; return g.map(x => x - m).sort((a, b) => a - b); },
    // Lack: { ventildeckel: 0x..., ... }; fehlende Teile bekommen wieder ihre Werksfarbe
    lackiere: l => Object.entries(teile).forEach(([id, gs]) => gs.forEach(g => g.geheDurch(o => { const m = o.mat; if (!m) return; m.werk ??= [m.farbe, m.metall, m.rau]; const neu = l[id] !== undefined && m.werk[0] === g.mat.farbeWerk; [m.farbe, m.metall, m.rau] = neu ? [l[id], .45, .3] : m.werk; }))), drehen: an => { selbst = an; },
    ansicht: () => { dreh = -.72; kipp = .34; zoom = 1; }, teile: () => Object.keys(teile), zoomen,
    foto: (w, h) => { maler.groesse(w, h); seitenverhaeltnis = w / h; bild(); return canvas.toDataURL('image/png'); },
  };
  if (erster) baue(erster); else baue('R4', { aufladung: 't' }); if (!still) { groesse.observe(canvas); requestAnimationFrame(schleife); }
  return api;
}
