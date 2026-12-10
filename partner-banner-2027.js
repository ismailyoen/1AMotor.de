/* ══════════════════════════════════════════════════════════════════
   partner-banner-2027.js  v1  –  Kategorie-Banner direkt gebuchter Werbepartner
   (Rotax in „Flugzeugmotor“, Suzuki in „Bootsmotor“) für die Motorenwelt 2027.
   Daten unverändert aus suche-partner-ads.js übernommen, Bilder jetzt als Dateien.
   Immer mit „Anzeige“ gekennzeichnet (§ 5a UWG), Links mit rel="sponsored noopener".
   Abschalten: active: false oder end: "JJJJ-MM-TT".
   ══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";
  var CATEGORY_BANNERS = [
    {
      id: "rotax-flugmotoren",
      brand: "Rotax",
      active: true,
      category: "Flugzeugmotor",
      start: "2026-10-23",
      end: null,
      domain: "flyrotax.com",
      href: { de: "https://www.flyrotax.com/de/", "*": "https://www.flyrotax.com/" },
      utm: "utm_source=1amotor&utm_medium=banner&utm_campaign=flugzeugmotor",
      img: "/rotax-banner.webp",   // Motiv (Flugzeug vor Bergen), von Rotax geliefert
      logo: "/rotax-logo.png",   // ROTAX-Schriftzug aus demselben Motiv, freigestellt
      text: {
        de: {
          label: "Anzeige",
          alt: "Rotax Werbemotiv: Ultraleichtflugzeug vor verschneiten Bergen",
          title: "Rotax Flugmotoren",
          sub: "Flugmotoren von der 912er-Reihe bis zum 916 i – Modelle, technische Daten und Kontakt direkt beim Hersteller.",
          chips: ["Kolbenflugmotoren", "Direkt vom Hersteller"],
          loc: "Gunskirchen, Österreich",
          cta: "Zur Rotax-Website",
          aria: "Anzeige: Rotax Flugmotoren – öffnet flyrotax.com in einem neuen Tab"
        },
        en: {
          label: "Ad",
          alt: "Rotax advertisement: light aircraft flying in front of snowy mountains",
          title: "Rotax aircraft engines",
          sub: "Aircraft engines from the 912 series to the 916 i – models, technical data and contact, straight from the manufacturer.",
          chips: ["Piston aircraft engines", "Direct from the manufacturer"],
          loc: "Gunskirchen, Austria",
          cta: "Visit the Rotax website",
          aria: "Ad: Rotax aircraft engines – opens flyrotax.com in a new tab"
        },
        fr: {
          label: "Annonce",
          alt: "Publicité Rotax : avion léger devant des montagnes enneigées",
          title: "Moteurs d'avion Rotax",
          sub: "De la série 912 au 916 i – modèles, données techniques et contact, directement chez le fabricant.",
          chips: ["Moteurs d'avion à pistons", "Direct fabricant"],
          loc: "Gunskirchen, Autriche",
          cta: "Vers le site Rotax",
          aria: "Annonce : moteurs d'avion Rotax – ouvre flyrotax.com dans un nouvel onglet"
        },
        tr: {
          label: "Reklam",
          alt: "Rotax reklam görseli: karlı dağların önünde uçan hafif uçak",
          title: "Rotax uçak motorları",
          sub: "912 serisinden 916 i'ye kadar uçak motorları – modeller, teknik veriler ve iletişim doğrudan üreticiden.",
          chips: ["Pistonlu uçak motorları", "Doğrudan üreticiden"],
          loc: "Gunskirchen, Avusturya",
          cta: "Rotax web sitesine git",
          aria: "Reklam: Rotax uçak motorları – flyrotax.com yeni sekmede açılır"
        }
      }
    },
    {
      id: "suzuki-marine",
      brand: "Suzuki",
      active: true,
      category: "Bootsmotor",
      start: "2026-10-23",
      end: null,
      domain: "marine.suzuki.de",
      href: { "*": "https://marine.suzuki.de/" },
      utm: "utm_source=1amotor&utm_medium=banner&utm_campaign=bootsmotor",
      img: "/suzuki-banner.webp",   // Motiv (Schlauchboot mit Suzuki-Außenborder), von Suzuki geliefert
      logo: "",                  // Logo ist auf dem Motor im Bild bereits sichtbar
      pos: "38% 45%",
      posMobile: "30% 50%",
      text: {
        de: { label: "Anzeige", alt: "Suzuki Werbemotiv: Schlauchboot mit Suzuki-Außenbordmotor in Fahrt", title: "Suzuki Außenbordmotoren", sub: "Außenborder von tragbar bis V6 – Modelle und Händler direkt bei Suzuki Marine.", chips: [], loc: "Bensheim, Deutschland", cta: "Zur Suzuki-Marine-Website", aria: "Anzeige: Suzuki Außenbordmotoren – öffnet marine.suzuki.de in einem neuen Tab" },
        en: { label: "Ad", alt: "Suzuki advertisement: inflatable boat with a Suzuki outboard motor", title: "Suzuki outboard motors", sub: "Outboards from portable to V6 – models and dealers at Suzuki Marine.", chips: [], loc: "Bensheim, Germany", cta: "Visit Suzuki Marine", aria: "Ad: Suzuki outboard motors – opens marine.suzuki.de in a new tab" },
        fr: { label: "Annonce", alt: "Publicité Suzuki : bateau pneumatique avec moteur hors-bord Suzuki", title: "Moteurs hors-bord Suzuki", sub: "Hors-bords du portable au V6 – modèles et revendeurs chez Suzuki Marine.", chips: [], loc: "Bensheim, Allemagne", cta: "Vers Suzuki Marine", aria: "Annonce : moteurs hors-bord Suzuki – ouvre marine.suzuki.de dans un nouvel onglet" },
        tr: { label: "Reklam", alt: "Suzuki reklam görseli: Suzuki dıştan takma motorlu şişme bot", title: "Suzuki dıştan takma motorlar", sub: "Portatiften V6'ya dıştan takma motorlar – modeller ve bayiler Suzuki Marine'de.", chips: [], loc: "Bensheim, Almanya", cta: "Suzuki Marine'e git", aria: "Reklam: Suzuki dıştan takma motorlar – marine.suzuki.de yeni sekmede açılır" }
      }
    }
  ];

  function heute() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function aktiv(b) { var h = heute(); return b.active && (!b.start || b.start <= h) && (!b.end || b.end >= h); }
  function sprache() { return window.T27 ? window.T27.lang() : "de"; }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }

  /* Banner zu den gewählten Kategorien (Array mit DB-Namen) – höchstens einer */
  function fuer(kategorien) {
    if (!kategorien || !kategorien.length) return null;
    var b = CATEGORY_BANNERS.filter(function (x) { return aktiv(x) && kategorien.indexOf(x.category) !== -1; })[0];
    if (!b) return null;
    var l = sprache(), t = b.text[l] || b.text.de;
    var ziel = b.href[l] || b.href["*"] || b.href.de;
    ziel += (ziel.indexOf("?") === -1 ? "?" : "&") + b.utm;
    var a = el("a", "pb-banner");
    a.href = ziel; a.target = "_blank"; a.rel = "sponsored noopener";
    a.setAttribute("aria-label", t.aria);
    var img = el("img", "pb-bild"); img.src = b.img; img.alt = t.alt; img.loading = "lazy";
    if (b.pos) img.style.objectPosition = window.innerWidth < 700 && b.posMobile ? b.posMobile : b.pos;
    a.appendChild(img);
    a.appendChild(el("span", "pb-anz", t.label));
    var box = el("span", "pb-text");
    if (b.logo) { var lg = el("img", "pb-logo"); lg.src = b.logo; lg.alt = b.brand; box.appendChild(lg); }
    box.appendChild(el("strong", null, t.title));
    box.appendChild(el("span", "pb-sub", t.sub));
    var unten = el("span", "pb-unten");
    (t.chips || []).forEach(function (c) { unten.appendChild(el("em", null, c)); });
    if (t.loc) unten.appendChild(el("em", null, t.loc));
    box.appendChild(unten);
    box.appendChild(el("span", "pb-cta", t.cta + " ↗"));
    a.appendChild(box);
    return a;
  }
  window.__1aPartnerBanner = { fuer: fuer, kategorien: CATEGORY_BANNERS.map(function (b) { return b.category; }) };
})();
