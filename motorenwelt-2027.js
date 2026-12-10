/* ══════════════════════════════════════════════════════════════════
   motorenwelt-2027.js  v2  –  Die Motorenwelt (Suche)
   • Echte Inserate aus Supabase (listings, status = 'Freigegeben')
   • Alle Kategorien aus der Datenbank, gruppiert nach Motorart, mit Zählern,
     Suche und Mehrfachauswahl; dazu Hersteller, Zustand, Preis, Baujahr
   • Passende eBay-Angebote über den Worker /api/ebay/suche mit Partner-Links
     (eBay Partner Network), immer als „Anzeige“ gekennzeichnet
   • Kategorie-Banner direkt gebuchter Partner (partner-banner-2027.js)
   • Alle Filter stehen in der URL; alte Links der Suche (?category=…,
     ?condition=…) funktionieren weiter.
   Nutzereingaben und Datenbankwerte gehen nie per innerHTML ins DOM.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  /* ---------- Einstellungen ---------- */
  var EBAY_API = "/api/ebay/suche";            // Worker 1amotor-ebay
  var EBAY_CAMPAIGN = "5339264276";            // eBay Partner Network
  var EBAY_CUSTOMID = "motorenwelt2027";
  var PRO_SEITE = 24;                          // eigene Inserate je Ladung
  var EBAY_ANZAHL = 8;                         // eBay-Angebote je Suche
  var EBAY_JEDE = 4;                           // jede 4. Karte ein eBay-Angebot (bei „Alle Anbieter“)
  var HERSTELLER_START = 12;                   // so viele Hersteller sichtbar, Rest per Knopf

  /* Motorarten → Kategorienamen in der Datenbank (bleiben deutsch) */
  var ARTEN = [
    { id: "", key: "mw.all", ebay: "Austauschmotor" },
    { id: "pkw", key: "lp.c1.t", ebay: "Motor Auto", cats: ["Automotor", "Dieselmotor Auto", "Benzinmotor Auto", "Hybridmotor", "Elektromotor Auto"] },
    { id: "lkw", key: "lp.c2.t", ebay: "LKW Motor", cats: ["LKW Motor", "Busmotor"] },
    { id: "boot", key: "lp.c3.t", ebay: "Außenbordmotor", cats: ["Bootsmotor", "Außenbordmotor", "Innenbordmotor", "Schiffsdieselmotor", "Jetski Motor", "Elektro Bootsmotor", "Elektro Außenbordmotor", "Schiffsturbinenmotor"] },
    { id: "flug", key: "lp.c4.t", ebay: "Flugmotor", cats: ["Flugzeugmotor", "Turbinenmotor", "Jetmotor", "Propellermotor Flugzeug", "Hubschraubermotor", "Elektro Flugmotor"] },
    { id: "agrar", key: "lp.c5.t", ebay: "Traktor Motor", cats: ["Traktormotor", "Landmaschinenmotor", "Baumaschinenmotor", "Baggermotor", "Radlader Motor", "Gabelstapler Motor"] },
    { id: "moto", key: "lp.c6.t", ebay: "Motorrad Motor", cats: ["Motorradmotor", "Roller Motor", "Elektro Motorrad Motor", "E-Bike Motor", "Elektro Roller Motor"] },
    { id: "kart", key: "lp.c7.t", ebay: "Kartmotor", cats: ["Kartmotor", "RC Motor", "Modellbau Motor", "Drohnenmotor"] },
    { id: "generator", key: "lp.c8.t", ebay: "Stromaggregat Motor", cats: ["Generator Motor", "Generator Kleinmotor", "Stromaggregat Motor", "Dieselaggregat Motor", "Notstromaggregat Motor"] },
    { id: "industrie", key: "lp.c9.t", ebay: "Drehstrommotor", cats: ["Elektromotor Industrie", "Drehstrommotor", "Wechselstrommotor", "Gleichstrommotor", "Servomotor", "Schrittmotor", "Getriebemotor", "Linearmotor", "Synchronmotor", "Asynchronmotor", "Hochspannungsmotor", "Niederspannungsmotor", "Großmotor Industrie", "Spezialmotor Industrie", "Pumpenmotor", "Kompressormotor", "Lüftermotor", "Ventilatormotor", "Mischermotor", "Schneckenmotor", "Hydraulikmotor", "Pneumatikmotor", "Vibrationsmotor", "Spindelmotor", "CNC Motor", "Robotermotor", "Industrieroboter Motor", "Werkzeugmaschinenmotor", "Industrie Diesel Motor", "Gasturbinenmotor", "Dampfturbinenmotor", "Permanentmagnet Motor", "Energiesparmotor", "Hochdrehzahlmotor", "Präzisionsmotor", "Hochleistungsmotor", "Schwerlastmotor", "Smart Motor", "IoT Motor"] },
    { id: "garten", key: "lp.c10.t", ebay: "Rasenmäher Motor", cats: ["Rasenmähermotor", "Aufsitzmäher Motor", "Kettensägenmotor", "Heckenscherenmotor", "Laubbläser Motor", "Schneefräsenmotor", "Gartenmaschinenmotor", "Wasserpumpenmotor"] },
    { id: "aufzug", key: "lp.c11.t", ebay: "Aufzug Motor", cats: ["Aufzugmotor", "Rolltreppenmotor", "Kranmotor", "Förderbandmotor"] },
    { id: "austausch", key: "lp.c12.t", ebay: "Austauschmotor", cats: ["Austauschmotor"] }
  ];
  var QUELLEN = [{ id: "", key: "mw.src.all" }, { id: "1a", key: "mw.src.own" }, { id: "ebay", key: "mw.src.ebay" }];
  var ZUSTAENDE = [{ id: "", key: "mw.c.all" }, { id: "Gebraucht", key: "mw.c.used" }, { id: "Generalüberholt", key: "mw.c.reman" }, { id: "Neu", key: "mw.c.new" }];
  var SORTEN = [{ id: "neu", key: "mw.s.new" }, { id: "auf", key: "mw.s.asc" }, { id: "ab", key: "mw.s.desc" }];

  /* ---------- Hilfen ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var T = function (k, v) { return window.T27 ? window.T27(k, v) : k; };
  function sprache() { return window.T27 ? window.T27.lang() : "de"; }
  function locale() { return { de: "de-DE", en: "en-GB", fr: "fr-FR", tr: "tr-TR" }[sprache()] || "de-DE"; }
  function zahl(n) { try { return Number(n).toLocaleString(locale()); } catch (e) { return String(n); } }
  function preis(n, w) {
    if (n == null || n === "" || isNaN(Number(n))) return null;
    try { return Number(n).toLocaleString(locale(), { style: "currency", currency: w || "EUR", maximumFractionDigits: 2 }); }
    catch (e) { return n + " " + (w || "EUR"); }
  }
  function term(s) { return window.I18n && typeof window.I18n.term === "function" ? window.I18n.term(s) : s; }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function erste(v) { return Array.isArray(v) ? v[0] : v; }
  function ganz(v, min, max) { var n = parseInt(v, 10); return isNaN(n) || n < min || n > max ? "" : String(n); }
  function liste(v) { return String(v || "").split(",").map(function (x) { return x.trim(); }).filter(Boolean).slice(0, 40); }
  function artVon(id) { return ARTEN.filter(function (a) { return a.id === id; })[0] || ARTEN[0]; }
  function gruppeVon(kat) {
    for (var i = 1; i < ARTEN.length; i++) if (ARTEN[i].cats.indexOf(kat) !== -1) return ARTEN[i];
    return null;
  }

  /* ---------- Zustand (aus der URL, inkl. alter Suche) ---------- */
  var p = new URLSearchParams(location.search);
  var zu = p.get("zustand") || p.get("condition") || "";
  if (/^generalue?berholt$/i.test(zu)) zu = "Generalüberholt";
  var S = {
    q: (p.get("q") || "").slice(0, 80),
    art: ARTEN.some(function (a) { return a.id === p.get("art"); }) ? p.get("art") : "",
    kats: liste(p.get("kategorie") || p.get("category")),
    hersteller: liste(p.get("hersteller")),
    src: QUELLEN.some(function (a) { return a.id === p.get("anbieter"); }) ? p.get("anbieter") : "",
    zustand: ZUSTAENDE.some(function (a) { return a.id === zu; }) ? zu : "",
    pmin: ganz(p.get("preis_von"), 0, 10000000),
    pmax: ganz(p.get("preis_bis") || p.get("preis"), 0, 10000000),
    jmin: ganz(p.get("jahr_von"), 1850, 2100),
    jmax: ganz(p.get("jahr_bis"), 1850, 2100),
    sort: SORTEN.some(function (a) { return a.id === p.get("sort"); }) ? p.get("sort") : "neu"
  };
  if (S.kats.length) S.art = "";

  var geladen = false, eigene = [], eigeneGesamt = 0, ebay = [], ebaySuche = "", seite = 0, laufNr = 0, fehler = false;
  var KATEGORIEN = [], KAT_ZAHL = {}, HST_ZAHL = {}, katSuche = "", hstSuche = "", hstAlle = false;

  function urlSchreiben() {
    var u = new URLSearchParams();
    if (S.q) u.set("q", S.q);
    if (S.art) u.set("art", S.art);
    if (S.kats.length) u.set("kategorie", S.kats.join(","));
    if (S.hersteller.length) u.set("hersteller", S.hersteller.join(","));
    if (S.src) u.set("anbieter", S.src);
    if (S.zustand) u.set("zustand", S.zustand);
    if (S.pmin) u.set("preis_von", S.pmin);
    if (S.pmax) u.set("preis_bis", S.pmax);
    if (S.jmin) u.set("jahr_von", S.jmin);
    if (S.jmax) u.set("jahr_bis", S.jmax);
    if (S.sort !== "neu") u.set("sort", S.sort);
    var s = u.toString();
    history.replaceState(null, "", location.pathname + (s ? "?" + s : ""));
  }

  /* Welche Kategorien gelten gerade? (Auswahl schlägt Motorart) */
  function aktiveKats() {
    if (S.kats.length) return S.kats;
    var a = artVon(S.art);
    return a.cats || [];
  }

  /* ---------- Einfache Knopf-Gruppen ---------- */
  function knoepfe(ziel, liste_, feld) {
    var box = $(ziel);
    if (!box) return;
    box.textContent = "";
    liste_.forEach(function (o) {
      var aktivNun = feld === "art" ? (!S.kats.length && S.art === o.id) : S[feld] === o.id;
      var b = el("button", null, T(o.key));
      b.type = "button";
      b.setAttribute("aria-pressed", String(aktivNun));
      b.addEventListener("click", function () {
        if (feld === "art") { S.art = o.id; S.kats = []; }
        else { if (S[feld] === o.id) return; S[feld] = o.id; }
        alleFilter(); neuLaden();
      });
      box.appendChild(b);
    });
  }

  /* ---------- Kategorie-Liste (die ganze Palette) ---------- */
  function katListe() {
    var box = $("mw-kat-liste");
    if (!box) return;
    box.textContent = "";
    var suche = katSuche.trim().toLowerCase();
    var gruppen = ARTEN.slice(1).map(function (a) { return { art: a, label: T(a.key), kats: [] }; });
    var weitere = { art: null, label: T("mw.g.more"), kats: [] };
    KATEGORIEN.forEach(function (k) {
      var g = gruppeVon(k);
      var ziel = g ? gruppen.filter(function (x) { return x.art === g; })[0] : weitere;
      ziel.kats.push(k);
    });
    if (weitere.kats.length) gruppen.push(weitere);
    gruppen.forEach(function (g) {
      var kats = g.kats.filter(function (k) {
        return !suche || k.toLowerCase().indexOf(suche) !== -1 || term(k).toLowerCase().indexOf(suche) !== -1 || g.label.toLowerCase().indexOf(suche) !== -1;
      });
      if (!kats.length) return;
      kats.sort(function (x, y) { return (KAT_ZAHL[y] || 0) - (KAT_ZAHL[x] || 0) || term(x).localeCompare(term(y), locale()); });
      var summe = g.kats.reduce(function (s, k) { return s + (KAT_ZAHL[k] || 0); }, 0);
      var gewaehlt = g.kats.filter(function (k) { return S.kats.indexOf(k) !== -1; }).length;
      var det = el("details", "kat-gruppe");
      if (suche || gewaehlt || (g.art && !S.kats.length && S.art === g.art.id)) det.open = true;
      var sum = el("summary");
      sum.appendChild(el("span", "kg-name", g.label));
      if (gewaehlt) sum.appendChild(el("span", "kg-sel", String(gewaehlt)));
      sum.appendChild(el("span", "kg-zahl", zahl(summe)));
      det.appendChild(sum);
      kats.forEach(function (k) {
        var lab = el("label", "kat" + ((KAT_ZAHL[k] || 0) ? "" : " leer"));
        var cb = el("input"); cb.type = "checkbox"; cb.value = k; cb.checked = S.kats.indexOf(k) !== -1;
        cb.addEventListener("change", function () {
          if (cb.checked) { if (S.kats.indexOf(k) === -1) S.kats.push(k); }
          else S.kats = S.kats.filter(function (x) { return x !== k; });
          S.art = "";
          alleFilter(); neuLaden();
        });
        lab.appendChild(cb);
        lab.appendChild(el("span", "kat-name", term(k)));
        lab.appendChild(el("span", "kat-zahl", zahl(KAT_ZAHL[k] || 0)));
        det.appendChild(lab);
      });
      box.appendChild(det);
    });
    if (!box.children.length) box.appendChild(el("p", "leer-hinweis", "–"));
  }

  /* ---------- Hersteller-Liste ---------- */
  function hstListe() {
    var box = $("mw-hst-liste");
    if (!box) return;
    box.textContent = "";
    var suche = hstSuche.trim().toLowerCase();
    var namen = Object.keys(HST_ZAHL).filter(function (h) { return !suche || h.toLowerCase().indexOf(suche) !== -1; });
    S.hersteller.forEach(function (h) { if (namen.indexOf(h) === -1 && (!suche || h.toLowerCase().indexOf(suche) !== -1)) namen.push(h); });
    namen.sort(function (x, y) {
      var a = S.hersteller.indexOf(x) !== -1, b = S.hersteller.indexOf(y) !== -1;
      return (b - a) || (HST_ZAHL[y] || 0) - (HST_ZAHL[x] || 0) || x.localeCompare(y, locale());
    });
    var sichtbar = hstAlle || suche ? namen : namen.slice(0, HERSTELLER_START);
    sichtbar.forEach(function (h) {
      var lab = el("label", "kat");
      var cb = el("input"); cb.type = "checkbox"; cb.value = h; cb.checked = S.hersteller.indexOf(h) !== -1;
      cb.addEventListener("change", function () {
        if (cb.checked) { if (S.hersteller.indexOf(h) === -1) S.hersteller.push(h); }
        else S.hersteller = S.hersteller.filter(function (x) { return x !== h; });
        alleFilter(); neuLaden();
      });
      lab.appendChild(cb);
      lab.appendChild(el("span", "kat-name", h));
      lab.appendChild(el("span", "kat-zahl", zahl(HST_ZAHL[h] || 0)));
      box.appendChild(lab);
    });
    var mehr = $("mw-hst-mehr");
    if (mehr) {
      mehr.hidden = hstAlle || !!suche || namen.length <= HERSTELLER_START;
      mehr.textContent = T("mw.f.showall", { n: zahl(namen.length) });
    }
  }

  /* ---------- Aktive Filter als Chips ---------- */
  function chips() {
    var box = $("mw-chips");
    if (!box) return;
    box.textContent = "";
    var liste_ = [];
    if (S.q) liste_.push(["„" + S.q + "“", function () { S.q = ""; $("mw-q").value = ""; }]);
    if (!S.kats.length && S.art) liste_.push([T(artVon(S.art).key), function () { S.art = ""; }]);
    S.kats.forEach(function (k) { liste_.push([term(k), function () { S.kats = S.kats.filter(function (x) { return x !== k; }); }]); });
    S.hersteller.forEach(function (h) { liste_.push([h, function () { S.hersteller = S.hersteller.filter(function (x) { return x !== h; }); }]); });
    if (S.src) liste_.push([T(QUELLEN.filter(function (o) { return o.id === S.src; })[0].key), function () { S.src = ""; }]);
    if (S.zustand) liste_.push([T(ZUSTAENDE.filter(function (o) { return o.id === S.zustand; })[0].key), function () { S.zustand = ""; }]);
    if (S.pmin || S.pmax) liste_.push([T("mw.f.price") + " " + (S.pmin ? zahl(S.pmin) : "0") + "–" + (S.pmax ? zahl(S.pmax) : "∞") + " €", function () { S.pmin = ""; S.pmax = ""; }]);
    if (S.jmin || S.jmax) liste_.push([T("mw.f.year") + " " + (S.jmin || "…") + "–" + (S.jmax || "…"), function () { S.jmin = ""; S.jmax = ""; }]);
    liste_.forEach(function (c) {
      var b = el("button", "chip");
      b.type = "button";
      b.appendChild(el("span", null, c[0]));
      b.appendChild(el("span", "x", "×"));
      b.setAttribute("aria-label", c[0] + " – " + T("mw.f.remove"));
      b.addEventListener("click", function () { c[1](); alleFilter(); neuLaden(); });
      box.appendChild(b);
    });
    box.hidden = !liste_.length;
  }

  function felder() {
    [["mw-pmin", "pmin"], ["mw-pmax", "pmax"], ["mw-jmin", "jmin"], ["mw-jmax", "jmax"]].forEach(function (f) { if ($(f[0])) $(f[0]).value = S[f[1]]; });
  }
  function alleFilter() {
    knoepfe("mw-arts", ARTEN, "art");
    knoepfe("mw-src", QUELLEN, "src");
    knoepfe("mw-cond", ZUSTAENDE, "zustand");
    knoepfe("mw-sort", SORTEN, "sort");
    katListe(); hstListe(); chips(); felder();
    var n = S.kats.length;
    if ($("mw-kat-sel")) { $("mw-kat-sel").textContent = n ? T("mw.f.selected", { n: n }) : ""; $("mw-kat-sel").hidden = !n; }
  }

  /* ---------- Kategorien + Zähler laden (einmal) ---------- */
  function ladeKatalog() {
    if (typeof supabaseClient === "undefined") return Promise.resolve();
    var kat = supabaseClient.from("categories").select("name").order("name", { ascending: true })
      .then(function (r) { if (!r.error && r.data) KATEGORIEN = r.data.map(function (x) { return x.name; }).filter(Boolean); });
    function seiteHolen(i) {
      return supabaseClient.from("listings").select("manufacturer,categories(name)").eq("status", "Freigegeben")
        .range(i * 1000, i * 1000 + 999)
        .then(function (r) {
          if (r.error || !r.data) return;
          r.data.forEach(function (l) {
            var k = (erste(l.categories) || {}).name;
            if (k) KAT_ZAHL[k] = (KAT_ZAHL[k] || 0) + 1;
            var h = String(l.manufacturer || "").trim();
            if (h && h !== "-") HST_ZAHL[h] = (HST_ZAHL[h] || 0) + 1;
          });
          if (r.data.length === 1000 && i < 19) return seiteHolen(i + 1);
        });
    }
    return Promise.all([kat, seiteHolen(0)]).then(function () {
      Object.keys(KAT_ZAHL).forEach(function (k) { if (KATEGORIEN.indexOf(k) === -1) KATEGORIEN.push(k); });
      S.kats.forEach(function (k) { if (KATEGORIEN.indexOf(k) === -1) KATEGORIEN.push(k); });
    }).catch(function (e) { console.warn("Motorenwelt: Katalog", e); });
  }

  /* ---------- Eigene Inserate (Supabase) ---------- */
  function sauber(q) { return q.replace(/[%,()*\\]/g, " ").replace(/\s+/g, " ").trim(); }
  function ladeEigene(nr) {
    if (S.src === "ebay" || typeof supabaseClient === "undefined") return Promise.resolve({ daten: [], gesamt: 0 });
    var kats = aktiveKats();
    var join = kats.length ? "categories!inner(name)" : "categories(name)";
    var abfrage = supabaseClient.from("listings")
      .select("id,title,manufacturer,model,condition,price,year,location,created_at,image_urls," + join + ",seller_profiles(company_name)", { count: "exact" })
      .eq("status", "Freigegeben");
    if (kats.length) abfrage = abfrage.in("categories.name", kats);
    if (S.hersteller.length) abfrage = abfrage.in("manufacturer", S.hersteller);
    var q = sauber(S.q);
    if (q) abfrage = abfrage.or("title.ilike.%" + q + "%,manufacturer.ilike.%" + q + "%,model.ilike.%" + q + "%");
    if (S.zustand) abfrage = abfrage.eq("condition", S.zustand);
    if (S.pmin) abfrage = abfrage.gte("price", Number(S.pmin));
    if (S.pmax) abfrage = abfrage.lte("price", Number(S.pmax)).gt("price", 0);
    if (S.jmin) abfrage = abfrage.gte("year", Number(S.jmin));
    if (S.jmax) abfrage = abfrage.lte("year", Number(S.jmax));
    if (S.sort === "auf") abfrage = abfrage.order("price", { ascending: true, nullsFirst: false });
    else if (S.sort === "ab") abfrage = abfrage.order("price", { ascending: false, nullsFirst: false });
    else abfrage = abfrage.order("created_at", { ascending: false });
    abfrage = abfrage.range(seite * PRO_SEITE, seite * PRO_SEITE + PRO_SEITE - 1);
    return abfrage.then(function (r) {
      if (nr !== laufNr) return null;
      if (r.error) throw r.error;
      return { daten: r.data || [], gesamt: typeof r.count === "number" ? r.count : (r.data || []).length };
    });
  }

  /* ---------- eBay (Worker + Partner-Links) ---------- */
  function ebayBegriff() {
    var q = sauber(S.q);
    var teile = [];
    if (S.hersteller.length === 1) teile.push(S.hersteller[0]);
    if (q) teile.push(q);
    if (S.kats.length) teile.push(S.kats[0]);
    else if (!q) teile.push(artVon(S.art).ebay);
    var s = teile.join(" ").replace(/\s+/g, " ").trim();
    if (!/motor|engine|aggregat|antrieb/i.test(s)) s += " Motor";
    return s.slice(0, 100);
  }
  function partnerLink(url) {
    try {
      var u = new URL(url);
      if (!/(^|\.)ebay\.[a-z.]+$/i.test(u.hostname)) return null;
      if (!u.searchParams.get("campid")) {
        u.searchParams.set("mkcid", "1"); u.searchParams.set("mkrid", "707-53477-19255-0");
        u.searchParams.set("siteid", "77"); u.searchParams.set("campid", EBAY_CAMPAIGN);
        u.searchParams.set("customid", EBAY_CUSTOMID); u.searchParams.set("toolid", "10001");
        u.searchParams.set("mkevt", "1");
      }
      return u.toString();
    } catch (e) { return null; }
  }
  function ebaySuchLink(q) {
    return "https://www.ebay.de/sch/i.html?_nkw=" + encodeURIComponent(q) +
      "&mkcid=1&mkrid=707-53477-19255-0&siteid=77&campid=" + EBAY_CAMPAIGN + "&customid=" + EBAY_CUSTOMID + "&toolid=10001&mkevt=1";
  }
  function ladeEbay(nr) {
    if (S.src === "1a") return Promise.resolve({ liste: [] });
    var q = ebayBegriff();
    ebaySuche = q;
    var anzahl = S.src === "ebay" ? 24 : EBAY_ANZAHL;
    return fetch(EBAY_API + "?q=" + encodeURIComponent(q) + "&limit=" + anzahl)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (nr !== laufNr) return null;
        var liste_ = ((d && d.angebote) || []).map(function (a) {
          var link = a && a.link ? partnerLink(a.link) : null;
          if (!link) return null;
          var pr = a.preis != null ? Number(a.preis) : null;
          if (S.pmax && pr != null && pr > Number(S.pmax)) return null;
          if (S.pmin && pr != null && pr < Number(S.pmin)) return null;
          return { titel: String(a.titel || ""), link: link, bild: a.bild ? String(a.bild) : "", preis: pr, waehrung: a.waehrung || "EUR", zustand: a.zustand ? String(a.zustand) : "", auktion: !!a.auktion };
        }).filter(Boolean);
        if (S.sort === "auf") liste_.sort(function (x, y) { return (x.preis == null) - (y.preis == null) || x.preis - y.preis; });
        if (S.sort === "ab") liste_.sort(function (x, y) { return (x.preis == null) - (y.preis == null) || y.preis - x.preis; });
        return { liste: liste_ };
      })
      .catch(function () { return { liste: [] }; });
  }

  /* ---------- Karten ---------- */
  function karteEigen(l) {
    var c = el("article", "card");
    var top = el("div", "card-top");
    var bild = Array.isArray(l.image_urls) && l.image_urls.length ? String(l.image_urls[0]) : "";
    var kat = (erste(l.categories) || {}).name || "";
    var dk = el("div", "datakarte");
    dk.appendChild(el("b", null, l.model || l.title || "Motor"));
    dk.appendChild(el("small", null, l.manufacturer || ""));
    top.appendChild(dk);
    var tags = el("div", "tags");
    tags.appendChild(el("span", null, kat ? term(kat) : T("mw.badge.own")));
    tags.appendChild(el("span", "own", T("mw.badge.own")));
    top.appendChild(tags);
    if (bild && /^https:\/\//.test(bild)) {
      var img = el("img"); img.src = bild; img.alt = l.title || ""; img.loading = "lazy";
      img.addEventListener("error", function () { img.remove(); });
      top.appendChild(img);
    }
    c.appendChild(top);
    var body = el("div", "card-body");
    body.appendChild(el("div", "card-title", l.title || ""));
    var meta = el("div", "meta");
    [l.condition ? term(l.condition) : "", l.year ? String(l.year) : "", l.location || ""].forEach(function (t) { if (t) meta.appendChild(el("span", null, t)); });
    body.appendChild(meta);
    var foot = el("div", "card-foot");
    foot.appendChild(el("span", "price", preis(l.price) && Number(l.price) > 0 ? preis(l.price) : T("mw.priceask")));
    var sp = erste(l.seller_profiles) || {};
    foot.appendChild(el("span", "seller", sp.company_name || ""));
    body.appendChild(foot);
    c.appendChild(body);
    var a = el("a", "cover");
    a.href = "/listing-detail?id=" + encodeURIComponent(l.id);
    a.setAttribute("aria-label", T("mw.view") + ": " + (l.title || ""));
    c.appendChild(a);
    return c;
  }
  function karteEbay(e) {
    var c = el("article", "card");
    var top = el("div", "card-top");
    var dk = el("div", "datakarte");
    dk.appendChild(el("b", null, e.titel.length > 48 ? e.titel.slice(0, 46) + " …" : e.titel));
    dk.appendChild(el("small", null, "eBay"));
    top.appendChild(dk);
    var tags = el("div", "tags");
    tags.appendChild(el("span", "typ", e.auktion ? T("mw.auction") : "eBay"));
    tags.appendChild(el("span", "ad", T("mw.badge.ebay")));
    top.appendChild(tags);
    if (e.bild && /^https:\/\//.test(e.bild)) {
      var img = el("img"); img.src = e.bild; img.alt = ""; img.loading = "lazy";
      img.addEventListener("error", function () { img.remove(); });
      top.appendChild(img);
    }
    c.appendChild(top);
    var body = el("div", "card-body");
    body.appendChild(el("div", "card-title", e.titel));
    var meta = el("div", "meta");
    if (e.zustand) meta.appendChild(el("span", null, e.zustand));
    body.appendChild(meta);
    var foot = el("div", "card-foot");
    foot.appendChild(el("span", "price", preis(e.preis, e.waehrung) || T("mw.priceebay")));
    foot.appendChild(el("span", "seller", T("mw.toebay") + " ↗"));
    body.appendChild(foot);
    c.appendChild(body);
    var a = el("a", "cover");
    a.href = e.link; a.target = "_blank"; a.rel = "sponsored nofollow noopener";
    a.setAttribute("aria-label", T("mw.toebay") + ": " + e.titel);
    c.appendChild(a);
    return c;
  }

  /* ---------- Anzeigen ---------- */
  function banner() {
    var box = $("mw-banner");
    if (!box) return;
    box.textContent = "";
    var b = window.__1aPartnerBanner ? window.__1aPartnerBanner.fuer(aktiveKats()) : null;
    if (b) box.appendChild(b);
    box.hidden = !b;
  }
  function zeichnen() {
    var grid = $("mw-grid");
    grid.textContent = "";
    var karten = [];
    if (S.src === "ebay") {
      ebay.forEach(function (e) { karten.push(karteEbay(e)); });
    } else if (S.src === "1a") {
      eigene.forEach(function (l) { karten.push(karteEigen(l)); });
    } else {
      var ei = 0;
      eigene.forEach(function (l, i) {
        karten.push(karteEigen(l));
        if ((i + 1) % (EBAY_JEDE - 1) === 0 && ei < ebay.length) karten.push(karteEbay(ebay[ei++]));
      });
      while (ei < ebay.length) karten.push(karteEbay(ebay[ei++]));
    }
    karten.forEach(function (k) { grid.appendChild(k); });

    var anzahl = (S.src === "ebay" ? 0 : eigeneGesamt) + ebay.length;
    $("mw-count").removeAttribute("data-i18n");
    $("mw-count").textContent = anzahl === 1 ? T("mw.count.one") : T("mw.count", { n: zahl(anzahl) });

    var st = $("mw-state");
    if (fehler && !karten.length) { st.textContent = T("mw.error"); st.hidden = false; }
    else if (!karten.length) { st.textContent = T("mw.empty"); st.hidden = false; }
    else st.hidden = true;

    $("mw-more").hidden = S.src === "ebay" || eigene.length >= eigeneGesamt;

    var note = $("mw-ebay-note");
    note.textContent = "";
    if (ebay.length) {
      note.appendChild(document.createTextNode("* " + T("mw.ebay.note") + " "));
      var a = el("a", null, T("mw.ebay.all") + " ↗");
      a.href = ebaySuchLink(ebaySuche); a.target = "_blank"; a.rel = "sponsored nofollow noopener";
      note.appendChild(a);
      note.hidden = false;
    } else note.hidden = true;
  }
  function platzhalter() {
    var grid = $("mw-grid");
    grid.textContent = "";
    for (var i = 0; i < 6; i++) grid.appendChild(el("div", "skel"));
    $("mw-state").hidden = true; $("mw-more").hidden = true;
  }

  function neuLaden() {
    urlSchreiben();
    banner();
    var nr = ++laufNr;
    seite = 0; eigene = []; ebay = []; eigeneGesamt = 0; fehler = false;
    platzhalter();
    Promise.all([
      ladeEigene(nr).catch(function (e) { console.warn("Motorenwelt: Inserate", e); fehler = true; return { daten: [], gesamt: 0 }; }),
      ladeEbay(nr)
    ]).then(function (r) {
      if (nr !== laufNr || !r[0] || !r[1]) return;
      eigene = r[0].daten; eigeneGesamt = r[0].gesamt;
      ebay = r[1].liste;
      geladen = true;
      zeichnen();
    });
  }
  function mehrLaden() {
    var nr = laufNr;
    seite += 1;
    $("mw-more").disabled = true;
    ladeEigene(nr).then(function (r) {
      $("mw-more").disabled = false;
      if (!r || nr !== laufNr) return;
      eigene = eigene.concat(r.daten); eigeneGesamt = r.gesamt;
      zeichnen();
    }).catch(function () { $("mw-more").disabled = false; seite -= 1; });
  }

  /* ---------- Start ---------- */
  function start() {
    var input = $("mw-q");
    input.value = S.q;
    $("mw-form").addEventListener("submit", function (e) {
      e.preventDefault();
      S.q = input.value.trim().slice(0, 80);
      alleFilter(); neuLaden();
    });
    $("mw-reset").addEventListener("click", function () {
      S.art = ""; S.kats = []; S.hersteller = []; S.src = ""; S.zustand = "";
      S.pmin = ""; S.pmax = ""; S.jmin = ""; S.jmax = ""; S.sort = "neu";
      katSuche = ""; hstSuche = "";
      if ($("mw-kat-suche")) $("mw-kat-suche").value = "";
      if ($("mw-hst-suche")) $("mw-hst-suche").value = "";
      alleFilter(); neuLaden();
    });
    $("mw-more").addEventListener("click", mehrLaden);
    $("mw-kat-suche").addEventListener("input", function (e) { katSuche = e.target.value; katListe(); });
    $("mw-hst-suche").addEventListener("input", function (e) { hstSuche = e.target.value; hstListe(); });
    $("mw-hst-mehr").addEventListener("click", function () { hstAlle = true; hstListe(); });
    $("mw-range-form").addEventListener("submit", function (e) {
      e.preventDefault();
      S.pmin = ganz($("mw-pmin").value, 0, 10000000); S.pmax = ganz($("mw-pmax").value, 0, 10000000);
      S.jmin = ganz($("mw-jmin").value, 1850, 2100); S.jmax = ganz($("mw-jmax").value, 1850, 2100);
      alleFilter(); neuLaden();
    });
    var tog = $("mw-filter-toggle"), box = $("mw-filterbox");
    tog.addEventListener("click", function () {
      var auf = box.classList.toggle("open");
      tog.setAttribute("aria-expanded", String(auf));
    });
    /* Handy-Menü und Abmelden wie auf der Startseite */
    var mt = $("mob-toggle"), mn = $("mob-nav");
    if (mt && mn) mt.addEventListener("click", function () { mt.setAttribute("aria-expanded", String(mn.classList.toggle("open"))); });
    var out = $("logout-btn");
    if (out) out.addEventListener("click", function (e) {
      e.preventDefault();
      if (typeof supabaseClient !== "undefined") supabaseClient.auth.signOut().then(function () { location.href = "./"; });
    });
    document.addEventListener("t27:changed", function () { alleFilter(); banner(); if (geladen) zeichnen(); });
    alleFilter();
    neuLaden();
    ladeKatalog().then(alleFilter);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
