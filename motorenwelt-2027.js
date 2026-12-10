/* ══════════════════════════════════════════════════════════════════
   motorenwelt-2027.js  v1  –  Die neue Motorenwelt (Suche)
   • Echte Inserate aus Supabase (listings, status = 'Freigegeben')
   • Passende eBay-Angebote über den Worker /api/ebay/suche mit Partner-Links
     (eBay Partner Network), immer als „Anzeige“ gekennzeichnet
   • Filter: Motorart, Anbieter, Zustand, Preis, Sortierung – alles in der URL
   Nutzereingaben gehen nie per innerHTML ins DOM.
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
  var PREISE = [{ id: "", key: "mw.p.all" }, { id: "1000", key: "mw.p.1" }, { id: "3000", key: "mw.p.3" }, { id: "6000", key: "mw.p.6" }];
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

  /* ---------- Zustand (aus der URL) ---------- */
  var p = new URLSearchParams(location.search);
  var S = {
    q: (p.get("q") || "").slice(0, 80),
    art: ARTEN.some(function (a) { return a.id === p.get("art"); }) ? p.get("art") : "",
    src: QUELLEN.some(function (a) { return a.id === p.get("anbieter"); }) ? p.get("anbieter") : "",
    zustand: ZUSTAENDE.some(function (a) { return a.id === p.get("zustand"); }) ? p.get("zustand") : "",
    preis: PREISE.some(function (a) { return a.id === p.get("preis"); }) ? p.get("preis") : "",
    sort: SORTEN.some(function (a) { return a.id === p.get("sort"); }) ? p.get("sort") : "neu"
  };
  var geladen = false, eigene = [], eigeneGesamt = 0, ebay = [], ebayGesamt = 0, ebaySuche = "", seite = 0, laufNr = 0, fehler = false;

  function urlSchreiben() {
    var u = new URLSearchParams();
    if (S.q) u.set("q", S.q);
    if (S.art) u.set("art", S.art);
    if (S.src) u.set("anbieter", S.src);
    if (S.zustand) u.set("zustand", S.zustand);
    if (S.preis) u.set("preis", S.preis);
    if (S.sort !== "neu") u.set("sort", S.sort);
    var s = u.toString();
    history.replaceState(null, "", location.pathname + (s ? "?" + s : ""));
  }

  /* ---------- Filter-Knöpfe ---------- */
  function knoepfe(ziel, liste, feld) {
    var box = $(ziel);
    if (!box) return;
    box.textContent = "";
    liste.forEach(function (o) {
      var b = el("button", null, T(o.key));
      b.type = "button";
      b.setAttribute("aria-pressed", String(S[feld] === o.id));
      b.addEventListener("click", function () {
        if (S[feld] === o.id) return;
        S[feld] = o.id;
        alleKnoepfe();
        neuLaden();
      });
      box.appendChild(b);
    });
  }
  function alleKnoepfe() {
    knoepfe("mw-arts", ARTEN, "art");
    knoepfe("mw-src", QUELLEN, "src");
    knoepfe("mw-cond", ZUSTAENDE, "zustand");
    knoepfe("mw-price", PREISE, "preis");
    knoepfe("mw-sort", SORTEN, "sort");
  }

  /* ---------- Eigene Inserate (Supabase) ---------- */
  function sauber(q) { return q.replace(/[%,()*\\]/g, " ").replace(/\s+/g, " ").trim(); }
  function ladeEigene(nr) {
    if (S.src === "ebay" || typeof supabaseClient === "undefined") return Promise.resolve({ daten: [], gesamt: 0 });
    var art = ARTEN.filter(function (a) { return a.id === S.art; })[0];
    var join = art && art.cats ? "categories!inner(name)" : "categories(name)";
    var abfrage = supabaseClient.from("listings")
      .select("id,title,manufacturer,model,condition,price,location,created_at,image_urls," + join + ",seller_profiles(company_name)", { count: "exact" })
      .eq("status", "Freigegeben");
    if (art && art.cats) abfrage = abfrage.in("categories.name", art.cats);
    var q = sauber(S.q);
    if (q) abfrage = abfrage.or("title.ilike.%" + q + "%,manufacturer.ilike.%" + q + "%,model.ilike.%" + q + "%");
    if (S.zustand) abfrage = abfrage.eq("condition", S.zustand);
    if (S.preis) abfrage = abfrage.lte("price", Number(S.preis)).gt("price", 0);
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
    var art = ARTEN.filter(function (a) { return a.id === S.art; })[0] || ARTEN[0];
    var q = sauber(S.q);
    if (!q) return art.ebay;
    return /motor|engine|aggregat/i.test(q) ? q : q + " Motor";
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
    if (S.src === "1a") return Promise.resolve({ liste: [], gesamt: 0 });
    var q = ebayBegriff();
    ebaySuche = q;
    var anzahl = S.src === "ebay" ? 24 : EBAY_ANZAHL;
    return fetch(EBAY_API + "?q=" + encodeURIComponent(q) + "&limit=" + anzahl)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (nr !== laufNr) return null;
        var liste = ((d && d.angebote) || []).map(function (a) {
          var link = a && a.link ? partnerLink(a.link) : null;
          if (!link) return null;
          var pr = a.preis != null ? Number(a.preis) : null;
          if (S.preis && pr != null && pr > Number(S.preis)) return null;
          return { titel: String(a.titel || ""), link: link, bild: a.bild ? String(a.bild) : "", preis: pr, waehrung: a.waehrung || "EUR", zustand: a.zustand ? String(a.zustand) : "", auktion: !!a.auktion };
        }).filter(Boolean);
        if (S.sort === "auf") liste.sort(function (x, y) { return (x.preis == null) - (y.preis == null) || x.preis - y.preis; });
        if (S.sort === "ab") liste.sort(function (x, y) { return (x.preis == null) - (y.preis == null) || y.preis - x.preis; });
        return { liste: liste, gesamt: (d && Number(d.gesamt)) || liste.length };
      })
      .catch(function () { return { liste: [], gesamt: 0 }; });
  }

  /* ---------- Karten ---------- */
  function karteEigen(l) {
    var c = el("article", "card");
    var top = el("div", "card-top");
    var bild = Array.isArray(l.image_urls) && l.image_urls.length ? String(l.image_urls[0]) : "";
    var kat = (erste(l.categories) || {}).name || "";
    var tags = el("div", "tags");
    tags.appendChild(el("span", null, kat ? term(kat) : T("mw.badge.own")));
    tags.appendChild(el("span", "own", T("mw.badge.own")));
    top.appendChild(tags);
    if (bild && /^https:\/\//.test(bild)) {
      var img = el("img"); img.src = bild; img.alt = l.title || ""; img.loading = "lazy";
      img.addEventListener("error", function () { img.remove(); });
      top.appendChild(img);
    }
    var dk = el("div", "datakarte");
    dk.appendChild(el("b", null, l.model || l.title || "Motor"));
    dk.appendChild(el("small", null, l.manufacturer || ""));
    top.insertBefore(dk, top.firstChild);
    c.appendChild(top);
    var body = el("div", "card-body");
    body.appendChild(el("div", "card-title", l.title || ""));
    var meta = el("div", "meta");
    [l.condition ? term(l.condition) : "", l.location || ""].forEach(function (t) { if (t) meta.appendChild(el("span", null, t)); });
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
    var tags = el("div", "tags");
    tags.appendChild(el("span", "typ", e.auktion ? T("mw.auction") : "eBay"));
    tags.appendChild(el("span", "ad", T("mw.badge.ebay")));
    top.appendChild(tags);
    var dk = el("div", "datakarte");
    dk.appendChild(el("b", null, e.titel.length > 48 ? e.titel.slice(0, 46) + " …" : e.titel));
    dk.appendChild(el("small", null, "eBay"));
    top.insertBefore(dk, top.firstChild);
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
    var nr = ++laufNr;
    seite = 0; eigene = []; ebay = []; eigeneGesamt = 0; fehler = false;
    platzhalter();
    Promise.all([
      ladeEigene(nr).catch(function (e) { console.warn("Motorenwelt: Inserate", e); fehler = true; return { daten: [], gesamt: 0 }; }),
      ladeEbay(nr)
    ]).then(function (r) {
      if (nr !== laufNr || !r[0] || !r[1]) return;
      eigene = r[0].daten; eigeneGesamt = r[0].gesamt;
      ebay = r[1].liste; ebayGesamt = r[1].gesamt;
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
      neuLaden();
    });
    $("mw-reset").addEventListener("click", function () {
      S.src = ""; S.zustand = ""; S.preis = ""; S.sort = "neu";
      alleKnoepfe(); neuLaden();
    });
    $("mw-more").addEventListener("click", mehrLaden);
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
    document.addEventListener("t27:changed", function () { alleKnoepfe(); if (geladen) zeichnen(); });
    alleKnoepfe();
    neuLaden();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
