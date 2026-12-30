/* ══════════════════════════════════════════════════════════════════
   i18n-2027.js  v5  –  Texte für das 2027-Design (Startseite + Motorenwelt)
   Lädt NACH i18n.js und i18n-tr.js. Hängt sich vor I18n.t(): Schlüssel aus
   dieser Datei gewinnen, alle anderen Schlüssel kommen weiter aus i18n.js.
   Sprachen: DE, EN, FR, TR. Keine Emojis.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  var P = {
    de: {
      "lp.mai.kicker": "Neu: Motor AI", "lp.mai.title": "Was steckt unter der Haube?", "lp.mai.text": "Mach ein Foto. Motor AI zeigt dir den Motor in 3D.", "lp.mai.btn": "Motor AI ansehen", "lp.mai.soon": "Kommt 2027",
      "n.welt": "Motorenwelt", "n.teile": "1ATeile", "n.nach": "Nachhaltigkeit", "n.news": "Motorsport News", "n.advent": "1AAdvent",
      "n.create": "Anzeige erstellen", "n.home": "Startseite", "n.menu": "Menü",

      "lp.hero.pill": "Der Marktplatz für Motoren",
      "lp.hero.title": "Manchmal ist ein neuer Motor alles, was man braucht.",
      "lp.hero.sub": "Fahrzeugmotoren, Industrieantriebe, Bootsmotoren und Spezialmotoren. Direkte Anfragen, keine Provision.",
      "lp.search.ph": "Motorcode, Hersteller oder Modell …",
      "lp.search.label": "Motor suchen",
      "lp.search.btn": "Motor finden",
      "lp.popular": "Beliebt:",
      "lp.chip.outboard": "Außenborder", "lp.chip.tractor": "Traktormotor",
      "lp.stat.offers": "aktuelle Angebote", "lp.stat.visitors": "Besucher pro Monat",
      "lp.stat.fee": "Provision", "lp.stat.langs": "Sprachen",
      "lp.hero.carousel": "Bilder der Startseite", "lp.hero.prev": "Vorheriges Bild", "lp.hero.next": "Nächstes Bild",
      "lp.hero.pause": "Bildwechsel anhalten", "lp.hero.play": "Bildwechsel starten", "lp.hero.goto": "Bild {n} von {m}",
      "lp.marquee": "PKW-Motor · LKW-Motor · Bootsmotor · Flugmotor · Traktormotor · Motorradmotor · Kartmotor · Generator · Industriemotor · Kettensägenmotor · Rasenmähermotor · Aufzugsmotor · ",

      "lp.cat.kicker": "Alle Motorarten", "lp.cat.title": "Welcher Motor treibt dich an?", "lp.cat.all": "Alle Angebote",
      "lp.c1.t": "PKW", "lp.c1.d": "Benzin, Diesel, Hybrid, Elektro",
      "lp.c2.t": "LKW & Bus", "lp.c2.d": "Nutzfahrzeugmotoren",
      "lp.c3.t": "Boot", "lp.c3.d": "Außen- und Innenborder",
      "lp.c4.t": "Flugzeug", "lp.c4.d": "Kolben, Turbine, Ultraleicht",
      "lp.c5.t": "Landwirtschaft & Bau", "lp.c5.d": "Traktor, Bagger, Stapler",
      "lp.c6.t": "Motorrad", "lp.c6.d": "Motorrad und Roller",
      "lp.c7.t": "Kart & Modellbau", "lp.c7.d": "Kart, RC, Drohne",
      "lp.c8.t": "Generator", "lp.c8.d": "Strom für überall",
      "lp.c9.t": "Industrie", "lp.c9.d": "Elektro- und Antriebsmotoren",
      "lp.c10.t": "Garten", "lp.c10.d": "Rasenmäher, Kettensäge",
      "lp.c11.t": "Aufzug & Förderung", "lp.c11.d": "Aufzug, Kran, Förderband",
      "lp.c12.t": "Austauschmotoren", "lp.c12.d": "Generalüberholt",

      "lp.story.kicker": "Unsere Geschichte", "lp.story.title": "Alles begann mit einem Traktor.",
      "lp.story.text": "Bei meinem Opa in der Türkei hatte der Traktor einen Motorschaden. Einen neuen Traktor wollte er nicht – nur einen neuen Motor. Daraus wurde 1A Motor: ein Ort, an dem jeder Motor seinen nächsten Einsatz findet.",
      "lp.story.sign": "Ismail Yön, Gründer",
      "lp.tl1.d": "23. März 2026", "lp.tl1.t": "1amotor.de geht online",
      "lp.tl2.t": "Motorenwelt, 1ATeile und Partner-Händler",
      "lp.tl3.t": "Neues Design und der Motorflüsterer",

      "lp.ki.badge": "Demnächst", "lp.ki.title": "Der Motorflüsterer.",
      "lp.ki.text": "Beschreib dein Problem oder deinen Motor – der Motorflüsterer antwortet aus dem Wissen von 1A Motor und zeigt dir passende Angebote. Ein Vorgeschmack:",
      "lp.ki.example": "Beispielgespräch",
      "lp.ki.q1": "Weißer Rauch beim Kaltstart – was ist das?",
      "lp.ki.a1": "Verschwindet der Rauch nach ein paar Minuten, ist es meist Kondenswasser. Bleibt er, kann Kühlmittel in den Brennraum gelangen. Dann Kompression und Zylinderkopfdichtung prüfen lassen.",
      "lp.ki.l1": "Angebote in der Motorenwelt",
      "lp.ki.q2": "Passt der N57D30A in meinen BMW?",
      "lp.ki.a2": "Das hängt von Modell und Baujahr ab. Vergleiche Motorcode und Teilenummer mit dem Verkäufer – in der Motorenwelt findest du passende Angebote.",
      "lp.ki.l2": "N57D30A-Angebote ansehen",
      "lp.ki.q3": "Reparieren oder Austauschmotor?",
      "lp.ki.a3": "Vergleiche die Reparaturkosten mit Austauschmotor plus Einbau. Beim Auto ist ein Motortausch oft viel günstiger als ein Neuwagen – siehe unser Rechenbeispiel.",
      "lp.ki.l3": "Zum Rechenbeispiel",

      "lp.mdt": "Motor des Tages", "lp.f.type": "Bauart", "lp.f.disp": "Hubraum", "lp.f.power": "Leistung", "lp.f.use": "Einsatz",
      "lp.mdt.next": "Jeden Tag ein anderer Motor.", "lp.mdt.cta": "Angebote ansehen",
      "lp.mw.kicker": "Motorenwelt", "lp.mw.title": "Einmal reinschauen. Stundenlang stöbern.",
      "lp.mw.text": "Angebote auf 1A Motor und passende Motoren von eBay in einer Suche – mit Filtern nach Motorart, Zustand, Preis und Anbieter.",
      "lp.mw.open": "Motorenwelt öffnen", "lp.mw.wanted": "Gesuch aufgeben",

      "lp.more.title": "Mehr als ein Marktplatz.",
      "lp.teile.t": "Motoren zerlegen. Im 3D-Studio.", "lp.teile.d": "Motor wählen, zerlegen und auf ein Teil tippen – mit Erklärung und passenden Angeboten.",
      "lp.nach.t": "Neuer Motor statt neues Auto.", "lp.nach.d": "Pro Auto rund 9,5 t CO₂e und 40.710 € weniger – unser Rechenbeispiel mit Quellen.",
      "lp.news.t": "Was auf der Strecke passiert.", "lp.news.d": "Rennen, Technik und Motoren aus dem Motorsport.",
      "lp.adv.d": "24 Motortipps bis Weihnachten.", "lp.adv.today": "Heute ist Türchen {n} offen.", "lp.adv.btn": "Türchen öffnen",

      "lp.steps.title": "In drei Schritten zum Motor.",
      "lp.s1.t": "Suchen", "lp.s1.d": "Mit Motorcode, Hersteller oder Modell findest du passende Angebote.",
      "lp.s2.t": "Direkt anfragen", "lp.s2.d": "Du schreibst dem Anbieter direkt. Ohne Umweg, ohne Provision.",
      "lp.s3.t": "Vor Ort ansehen", "lp.s3.d": "Schau dir deinen Motor vor dem Bezahlen an – so schützt du dich vor Betrug.",

      "lp.sell.kicker": "Für Verkäufer", "lp.sell.title": "Inserieren ist kostenlos. Für alle.",
      "lp.sell.text": "Privat oder gewerblich. Du hast einen ganzen Katalog? Schick uns die PDF – wir stellen deine Motoren für dich ein.",
      "lp.sell.btn2": "Katalog senden",
      "lp.final.title": "Welchen Motor suchst du?",
      "lp.ft.desc": "Der Marktplatz für Motoren – vom PKW bis zum Flugmotor. Ohne Provision.",

      "mw.title": "Motorenwelt", "mw.sub": "Angebote auf 1A Motor und passende Motoren von eBay – alles in einer Suche.",
      "mw.h.type": "Motorart", "mw.h.show": "{n} Motoren anzeigen", "mw.h.show1": "1 Motor anzeigen", "mw.h.upto": "bis {p}",
      "mw.search.btn": "Suchen", "mw.all": "Alle",
      "mw.f.source": "Anbieter", "mw.f.cond": "Zustand", "mw.f.price": "Preis", "mw.f.reset": "Filter zurücksetzen",
      "mw.src.all": "Alle Anbieter", "mw.src.own": "Angebote auf 1A Motor", "mw.src.ebay": "eBay-Angebote",
      "mw.c.all": "Alle", "mw.c.used": "Gebraucht", "mw.c.reman": "Generalüberholt", "mw.c.new": "Neu",
      "mw.p.all": "Alle", "mw.p.1": "bis 1.000 €", "mw.p.3": "bis 3.000 €", "mw.p.6": "bis 6.000 €",
      "mw.s.new": "Neueste", "mw.s.asc": "Preis aufsteigend", "mw.s.desc": "Preis absteigend",
      "mw.count.one": "1 Motor gefunden", "mw.count": "{n} Motoren gefunden", "mw.loading": "Motoren werden geladen …",
      "mw.more": "Mehr laden", "mw.empty": "Kein Motor passt zu diesen Filtern. Setz die Filter zurück oder gib ein Gesuch auf.",
      "mw.error": "Die Angebote konnten gerade nicht geladen werden. Bitte versuch es gleich noch einmal.",
      "mw.badge.own": "1A Motor", "mw.badge.ebay": "Anzeige · eBay", "mw.priceask": "Preis auf Anfrage", "mw.priceebay": "Preis auf eBay",
      "mw.view": "Inserat ansehen", "mw.toebay": "Bei eBay ansehen", "mw.auction": "Auktion",
      "mw.ebay.head": "Passende Angebote auf eBay", "mw.ebay.all": "Mehr auf eBay",
      "mw.ebay.note": "Werbelinks: Kaufst du über diese Links, erhält 1A Motor eine Provision von eBay. Für dich ändert sich am Preis nichts. Angebote von Verkäufern auf eBay, nicht von 1A Motor.",
      "mw.wanted.t": "Nichts Passendes dabei?", "mw.wanted.d": "Gib ein kostenloses Gesuch auf – Verkäufer können dich dann direkt anschreiben.", "mw.wanted.btn": "Gesuch aufgeben",
      "mw.tip.t": "Sicherheitstipp", "mw.tip.d": "Schau dir deinen Motor vor dem Bezahlen vor Ort an.",
      "mw.ad.note": "Mit „Anzeige“ markierte Angebote führen zu Partnern; 1A Motor erhält dafür ggf. eine Provision.",
      "mw.filters": "Filter",
      "mw.f.cat": "Kategorie", "mw.f.catsearch": "Kategorie suchen …", "mw.f.make": "Hersteller", "mw.f.makesearch": "Hersteller suchen …", "mw.f.year": "Baujahr", "mw.f.from": "von", "mw.f.to": "bis", "mw.f.min": "Min. €", "mw.f.max": "Max. €", "mw.f.apply": "Anwenden", "mw.g.more": "Weitere Motoren", "mw.f.selected": "{n} gewählt", "mw.f.showall": "Alle {n} Hersteller zeigen", "mw.f.remove": "Filter entfernen",
      /* Absicherung: Schlüssel aus i18n.js (nur Deutsch, andere Sprachen kommen aus i18n.js) */
      "nav.login": "Einloggen", "nav.register": "Registrieren", "nav.account": "Mein Konto", "nav.inquiries": "Nachrichten",
      "nav.listings": "Meine Anzeigen", "nav.logout": "Abmelden", "idx.top.about": "Über uns", "idx.top.contact": "Hilfe & Kontakt",
      "idx.faq.label": "Häufige Fragen", "idx.faq.sub": "Antworten auf die wichtigsten Fragen rund um Kauf, Einbau und Betrieb.",
      "idx.faq.q1": "Was kostet ein gebrauchter Motor?", "idx.faq.a1": "Die Kosten hängen von Typ, Leistung, Zustand, Laufzeit und Einsatzbereich ab. Gebrauchte und generalüberholte Motoren können eine wirtschaftliche Alternative zu Neuteilen sein.",
      "idx.faq.q2": "Lohnt sich ein Austauschmotor?", "idx.faq.a2": "Ein Austauschmotor lohnt sich oft, wenn die bestehende Maschine oder das Fahrzeug ansonsten in gutem Zustand ist und eine Reparatur wirtschaftlich sinnvoll bleibt.",
      "idx.faq.q3": "Ist ein gebrauchter Motor sicher?", "idx.faq.a3": "Ein geprüfter Motor aus seriöser Quelle kann zuverlässig und sicher eingesetzt werden. Wichtig sind Zustand, Historie und technische Prüfung.",
      "idx.faq.q4": "Woran erkenne ich einen seriösen Verkäufer?", "idx.faq.a4": "Wichtig sind transparente Angaben, nachvollziehbare Herkunft, echte Bilder, Prüfungen und klare Informationen zu Zustand und Garantie.",
      "idx.faq.q13": "Was ist besser: gebraucht oder generalüberholt?", "idx.faq.a13": "Generalüberholte Motoren bieten meist mehr Sicherheit, gebrauchte Aggregate können dafür wirtschaftlicher sein.",
      "idx.faq.q14": "Woran erkenne ich mögliche Schäden vor dem Kauf?", "idx.faq.a14": "Wichtige Hinweise liefern Sichtprüfung, Prüfprotokolle, Geräusche, Verschleißspuren und Historie.",
      "idx.faq.q16": "Was kostet der Einbau?", "idx.faq.a16": "Einbaukosten hängen stark von Komplexität, Anwendung und erforderlichen Zusatzarbeiten ab.",
      "idx.faq.q19": "Kann ich einen Motor selbst einbauen?", "idx.faq.a19": "Das hängt von Erfahrung und Komplexität ab. Bei anspruchsvollen Anwendungen empfiehlt sich Fachpersonal.",
      "idx.ft.buy": "Kaufen", "idx.ft.sell": "Verkaufen", "idx.ft.company": "Unternehmen", "idx.ft.car": "Automotoren", "idx.ft.truck": "LKW Motoren",
      "idx.ft.marine": "Bootsmotoren", "idx.ft.exchange": "Austauschmotoren", "idx.ft.dashboard": "Dashboard", "idx.ft.mylistings": "Meine Anzeigen",
      "idx.ft.messages": "Nachrichten", "idx.ft.contact": "Kontakt", "idx.ft.career": "Karriere", "idx.ft.imprint": "Impressum",
      "idx.ft.privacy": "Datenschutz", "idx.ft.terms": "AGB", "idx.ft.cookies": "Cookie-Einstellungen",
      "idx.ft.rights": "© 2026 1A Motor – Marktplatz für Motoren & Antriebstechnik"
    },

    en: {
      "lp.mai.kicker": "New: Motor AI", "lp.mai.title": "What's under the hood?", "lp.mai.text": "Take a photo. Motor AI shows you the engine in 3D.", "lp.mai.btn": "See Motor AI", "lp.mai.soon": "Coming in 2027",
      "n.welt": "Motorenwelt", "n.teile": "1ATeile", "n.nach": "Sustainability", "n.news": "Motorsport News", "n.advent": "1AAdvent",
      "n.create": "Create listing", "n.home": "Home", "n.menu": "Menu",
      "lp.hero.pill": "The marketplace for engines",
      "lp.hero.title": "Sometimes a new engine is all you need.",
      "lp.hero.sub": "Vehicle engines, industrial drives, marine engines and special engines. Direct inquiries, no commission.",
      "lp.search.ph": "Engine code, manufacturer or model …", "lp.search.label": "Search engines", "lp.search.btn": "Find engine",
      "lp.popular": "Popular:", "lp.chip.outboard": "Outboard", "lp.chip.tractor": "Tractor engine",
      "lp.stat.offers": "current offers", "lp.stat.visitors": "visitors per month", "lp.stat.fee": "commission", "lp.stat.langs": "languages",
      "lp.hero.carousel": "Homepage images", "lp.hero.prev": "Previous image", "lp.hero.next": "Next image",
      "lp.hero.pause": "Pause slideshow", "lp.hero.play": "Play slideshow", "lp.hero.goto": "Image {n} of {m}",
      "lp.marquee": "Car engine · Truck engine · Boat engine · Aircraft engine · Tractor engine · Motorcycle engine · Kart engine · Generator · Industrial motor · Chainsaw engine · Lawn mower engine · Elevator motor · ",
      "lp.cat.kicker": "All engine types", "lp.cat.title": "Which engine drives you?", "lp.cat.all": "All offers",
      "lp.c1.t": "Car", "lp.c1.d": "Petrol, diesel, hybrid, electric",
      "lp.c2.t": "Truck & bus", "lp.c2.d": "Commercial vehicle engines",
      "lp.c3.t": "Boat", "lp.c3.d": "Outboard and inboard",
      "lp.c4.t": "Aircraft", "lp.c4.d": "Piston, turbine, ultralight",
      "lp.c5.t": "Agriculture & construction", "lp.c5.d": "Tractor, excavator, forklift",
      "lp.c6.t": "Motorcycle", "lp.c6.d": "Motorcycles and scooters",
      "lp.c7.t": "Kart & models", "lp.c7.d": "Kart, RC, drone",
      "lp.c8.t": "Generator", "lp.c8.d": "Power anywhere",
      "lp.c9.t": "Industry", "lp.c9.d": "Electric and drive motors",
      "lp.c10.t": "Garden", "lp.c10.d": "Lawn mower, chainsaw",
      "lp.c11.t": "Lifts & conveying", "lp.c11.d": "Elevator, crane, conveyor",
      "lp.c12.t": "Exchange engines", "lp.c12.d": "Remanufactured",
      "lp.story.kicker": "Our story", "lp.story.title": "It all started with a tractor.",
      "lp.story.text": "My grandfather's tractor in Turkey had an engine failure. He didn't want a new tractor – just a new engine. That's how 1A Motor began: a place where every engine finds its next job.",
      "lp.story.sign": "Ismail Yön, founder",
      "lp.tl1.d": "23 March 2026", "lp.tl1.t": "1amotor.de goes live",
      "lp.tl2.t": "Motorenwelt, 1ATeile and partner dealers", "lp.tl3.t": "New design and the Motorflüsterer",
      "lp.ki.badge": "Coming soon", "lp.ki.title": "The Motorflüsterer.",
      "lp.ki.text": "Describe your problem or your engine – the Motorflüsterer answers from 1A Motor's knowledge and shows you matching offers. A first taste:",
      "lp.ki.example": "Example conversation",
      "lp.ki.q1": "White smoke on a cold start – what is it?",
      "lp.ki.a1": "If the smoke disappears after a few minutes, it's usually condensation. If it stays, coolant may be entering the combustion chamber. Then have the compression and head gasket checked.",
      "lp.ki.l1": "Offers in the Motorenwelt",
      "lp.ki.q2": "Will the N57D30A fit my BMW?",
      "lp.ki.a2": "That depends on model and year. Compare engine code and part number with the seller – you'll find matching offers in the Motorenwelt.",
      "lp.ki.l2": "See N57D30A offers",
      "lp.ki.q3": "Repair or exchange engine?",
      "lp.ki.a3": "Compare repair costs with an exchange engine plus installation. For cars, swapping the engine is often much cheaper than a new car – see our worked example.",
      "lp.ki.l3": "See the worked example",
      "lp.mdt": "Engine of the day", "lp.f.type": "Layout", "lp.f.disp": "Displacement", "lp.f.power": "Power", "lp.f.use": "Use",
      "lp.mdt.next": "A different engine every day.", "lp.mdt.cta": "See offers",
      "lp.mw.kicker": "Motorenwelt", "lp.mw.title": "Take a look. Browse for hours.",
      "lp.mw.text": "Offers on 1A Motor and matching engines from eBay in one search – filter by engine type, condition, price and seller.",
      "lp.mw.open": "Open Motorenwelt", "lp.mw.wanted": "Post a wanted ad",
      "lp.more.title": "More than a marketplace.",
      "lp.teile.t": "Take engines apart. In the 3D studio.", "lp.teile.d": "Pick an engine, take it apart and tap a part – with an explanation and matching offers.",
      "lp.nach.t": "A new engine instead of a new car.", "lp.nach.d": "Around 9.5 t CO₂e and €40,710 less per car – our worked example with sources.",
      "lp.news.t": "What happens on the track.", "lp.news.d": "Races, technology and engines from motorsport.",
      "lp.adv.d": "24 engine tips until Christmas.", "lp.adv.today": "Door {n} is open today.", "lp.adv.btn": "Open door",
      "lp.steps.title": "Your engine in three steps.",
      "lp.s1.t": "Search", "lp.s1.d": "Find matching offers by engine code, manufacturer or model.",
      "lp.s2.t": "Ask directly", "lp.s2.d": "You write to the seller directly. No detours, no commission.",
      "lp.s3.t": "Inspect in person", "lp.s3.d": "Look at your engine before you pay – that protects you from fraud.",
      "lp.sell.kicker": "For sellers", "lp.sell.title": "Listing is free. For everyone.",
      "lp.sell.text": "Private or commercial. Got a whole catalogue? Send us the PDF – we'll list your engines for you.",
      "lp.sell.btn2": "Send catalogue",
      "lp.final.title": "Which engine are you looking for?",
      "lp.ft.desc": "The marketplace for engines – from cars to aircraft. No commission.",
      "mw.title": "Motorenwelt", "mw.sub": "Offers on 1A Motor and matching engines from eBay – all in one search.",
      "mw.h.type": "Engine type", "mw.h.show": "Show {n} engines", "mw.h.show1": "Show 1 engine", "mw.h.upto": "up to {p}",
      "mw.search.btn": "Search", "mw.all": "All",
      "mw.f.source": "Seller", "mw.f.cond": "Condition", "mw.f.price": "Price", "mw.f.reset": "Reset filters",
      "mw.src.all": "All sellers", "mw.src.own": "Offers on 1A Motor", "mw.src.ebay": "eBay offers",
      "mw.c.all": "All", "mw.c.used": "Used", "mw.c.reman": "Remanufactured", "mw.c.new": "New",
      "mw.p.all": "All", "mw.p.1": "up to €1,000", "mw.p.3": "up to €3,000", "mw.p.6": "up to €6,000",
      "mw.s.new": "Newest", "mw.s.asc": "Price ascending", "mw.s.desc": "Price descending",
      "mw.count.one": "1 engine found", "mw.count": "{n} engines found", "mw.loading": "Loading engines …",
      "mw.more": "Load more", "mw.empty": "No engine matches these filters. Reset the filters or post a wanted ad.",
      "mw.error": "The offers could not be loaded right now. Please try again shortly.",
      "mw.badge.own": "1A Motor", "mw.badge.ebay": "Ad · eBay", "mw.priceask": "Price on request", "mw.priceebay": "Price on eBay",
      "mw.view": "View listing", "mw.toebay": "View on eBay", "mw.auction": "Auction",
      "mw.ebay.head": "Matching offers on eBay", "mw.ebay.all": "More on eBay",
      "mw.ebay.note": "Advertising links: if you buy via these links, 1A Motor receives a commission from eBay. The price stays the same for you. Offers from sellers on eBay, not from 1A Motor.",
      "mw.wanted.t": "Nothing suitable?", "mw.wanted.d": "Post a free wanted ad – sellers can then contact you directly.", "mw.wanted.btn": "Post a wanted ad",
      "mw.tip.t": "Safety tip", "mw.tip.d": "Inspect your engine in person before you pay.",
      "mw.ad.note": "Offers marked “Ad” lead to partners; 1A Motor may receive a commission.",
      "mw.filters": "Filters",
      "mw.f.cat": "Category", "mw.f.catsearch": "Search category …", "mw.f.make": "Manufacturer", "mw.f.makesearch": "Search manufacturer …", "mw.f.year": "Year", "mw.f.from": "from", "mw.f.to": "to", "mw.f.min": "Min. €", "mw.f.max": "Max. €", "mw.f.apply": "Apply", "mw.g.more": "Other engines", "mw.f.selected": "{n} selected", "mw.f.showall": "Show all {n} manufacturers", "mw.f.remove": "remove filter"
    },

    fr: {
      "lp.mai.kicker": "Nouveau : Motor AI", "lp.mai.title": "Qu'y a-t-il sous le capot ?", "lp.mai.text": "Prends une photo. Motor AI te montre le moteur en 3D.", "lp.mai.btn": "Voir Motor AI", "lp.mai.soon": "Arrive en 2027",
      "n.welt": "Motorenwelt", "n.teile": "1ATeile", "n.nach": "Durabilité", "n.news": "Motorsport News", "n.advent": "1AAdvent",
      "n.create": "Créer une annonce", "n.home": "Accueil", "n.menu": "Menu",
      "lp.hero.pill": "La place de marché des moteurs",
      "lp.hero.title": "Parfois, un nouveau moteur est tout ce dont on a besoin.",
      "lp.hero.sub": "Moteurs de véhicules, entraînements industriels, moteurs marins et moteurs spéciaux. Demandes directes, sans commission.",
      "lp.search.ph": "Code moteur, fabricant ou modèle …", "lp.search.label": "Rechercher un moteur", "lp.search.btn": "Trouver un moteur",
      "lp.popular": "Populaire :", "lp.chip.outboard": "Hors-bord", "lp.chip.tractor": "Moteur de tracteur",
      "lp.stat.offers": "offres actuelles", "lp.stat.visitors": "visiteurs par mois", "lp.stat.fee": "commission", "lp.stat.langs": "langues",
      "lp.hero.carousel": "Images de la page d'accueil", "lp.hero.prev": "Image précédente", "lp.hero.next": "Image suivante",
      "lp.hero.pause": "Mettre le diaporama en pause", "lp.hero.play": "Lancer le diaporama", "lp.hero.goto": "Image {n} sur {m}",
      "lp.marquee": "Moteur de voiture · Moteur de camion · Moteur de bateau · Moteur d'avion · Moteur de tracteur · Moteur de moto · Moteur de kart · Groupe électrogène · Moteur industriel · Moteur de tronçonneuse · Moteur de tondeuse · Moteur d'ascenseur · ",
      "lp.cat.kicker": "Tous les types de moteurs", "lp.cat.title": "Quel moteur vous anime ?", "lp.cat.all": "Toutes les offres",
      "lp.c1.t": "Voiture", "lp.c1.d": "Essence, diesel, hybride, électrique",
      "lp.c2.t": "Camion & bus", "lp.c2.d": "Moteurs utilitaires",
      "lp.c3.t": "Bateau", "lp.c3.d": "Hors-bord et in-bord",
      "lp.c4.t": "Avion", "lp.c4.d": "Piston, turbine, ULM",
      "lp.c5.t": "Agriculture & BTP", "lp.c5.d": "Tracteur, pelle, chariot",
      "lp.c6.t": "Moto", "lp.c6.d": "Motos et scooters",
      "lp.c7.t": "Karting & modélisme", "lp.c7.d": "Kart, RC, drone",
      "lp.c8.t": "Groupe électrogène", "lp.c8.d": "Du courant partout",
      "lp.c9.t": "Industrie", "lp.c9.d": "Moteurs électriques et d'entraînement",
      "lp.c10.t": "Jardin", "lp.c10.d": "Tondeuse, tronçonneuse",
      "lp.c11.t": "Levage & convoyage", "lp.c11.d": "Ascenseur, grue, convoyeur",
      "lp.c12.t": "Moteurs d'échange", "lp.c12.d": "Reconditionnés",
      "lp.story.kicker": "Notre histoire", "lp.story.title": "Tout a commencé avec un tracteur.",
      "lp.story.text": "Chez mon grand-père en Turquie, le moteur du tracteur a lâché. Il ne voulait pas d'un nouveau tracteur – juste d'un nouveau moteur. C'est ainsi qu'est né 1A Motor : un endroit où chaque moteur trouve sa prochaine mission.",
      "lp.story.sign": "Ismail Yön, fondateur",
      "lp.tl1.d": "23 mars 2026", "lp.tl1.t": "1amotor.de est en ligne",
      "lp.tl2.t": "Motorenwelt, 1ATeile et revendeurs partenaires", "lp.tl3.t": "Nouveau design et le Motorflüsterer",
      "lp.ki.badge": "Bientôt", "lp.ki.title": "Le Motorflüsterer.",
      "lp.ki.text": "Décrivez votre problème ou votre moteur – le Motorflüsterer répond grâce au savoir de 1A Motor et vous montre des offres adaptées. Un avant-goût :",
      "lp.ki.example": "Exemple de conversation",
      "lp.ki.q1": "Fumée blanche au démarrage à froid – qu'est-ce que c'est ?",
      "lp.ki.a1": "Si la fumée disparaît après quelques minutes, il s'agit généralement de condensation. Si elle persiste, du liquide de refroidissement peut entrer dans la chambre de combustion. Faites alors contrôler la compression et le joint de culasse.",
      "lp.ki.l1": "Offres dans la Motorenwelt",
      "lp.ki.q2": "Le N57D30A va-t-il dans ma BMW ?",
      "lp.ki.a2": "Cela dépend du modèle et de l'année. Comparez le code moteur et la référence avec le vendeur – vous trouverez des offres adaptées dans la Motorenwelt.",
      "lp.ki.l2": "Voir les offres N57D30A",
      "lp.ki.q3": "Réparer ou moteur d'échange ?",
      "lp.ki.a3": "Comparez le coût de la réparation avec un moteur d'échange plus le montage. Pour une voiture, changer de moteur coûte souvent bien moins cher qu'une voiture neuve – voir notre exemple de calcul.",
      "lp.ki.l3": "Voir l'exemple de calcul",
      "lp.mdt": "Moteur du jour", "lp.f.type": "Architecture", "lp.f.disp": "Cylindrée", "lp.f.power": "Puissance", "lp.f.use": "Usage",
      "lp.mdt.next": "Un moteur différent chaque jour.", "lp.mdt.cta": "Voir les offres",
      "lp.mw.kicker": "Motorenwelt", "lp.mw.title": "Un coup d'œil. Des heures de flânerie.",
      "lp.mw.text": "Les offres de 1A Motor et des moteurs adaptés d'eBay dans une seule recherche – filtres par type de moteur, état, prix et vendeur.",
      "lp.mw.open": "Ouvrir la Motorenwelt", "lp.mw.wanted": "Publier une recherche",
      "lp.more.title": "Plus qu'une place de marché.",
      "lp.teile.t": "Démontez des moteurs. Dans le studio 3D.", "lp.teile.d": "Choisissez un moteur, démontez-le et touchez une pièce – avec explication et offres adaptées.",
      "lp.nach.t": "Un nouveau moteur plutôt qu'une nouvelle voiture.", "lp.nach.d": "Environ 9,5 t CO₂e et 40 710 € de moins par voiture – notre exemple de calcul avec sources.",
      "lp.news.t": "Ce qui se passe sur la piste.", "lp.news.d": "Courses, technique et moteurs du sport automobile.",
      "lp.adv.d": "24 conseils moteur jusqu'à Noël.", "lp.adv.today": "La porte {n} est ouverte aujourd'hui.", "lp.adv.btn": "Ouvrir la porte",
      "lp.steps.title": "Votre moteur en trois étapes.",
      "lp.s1.t": "Chercher", "lp.s1.d": "Trouvez des offres adaptées par code moteur, fabricant ou modèle.",
      "lp.s2.t": "Demander directement", "lp.s2.d": "Vous écrivez directement au vendeur. Sans détour, sans commission.",
      "lp.s3.t": "Voir sur place", "lp.s3.d": "Regardez votre moteur avant de payer – cela vous protège de la fraude.",
      "lp.sell.kicker": "Pour les vendeurs", "lp.sell.title": "Publier est gratuit. Pour tous.",
      "lp.sell.text": "Particulier ou professionnel. Vous avez tout un catalogue ? Envoyez-nous le PDF – nous publions vos moteurs pour vous.",
      "lp.sell.btn2": "Envoyer le catalogue",
      "lp.final.title": "Quel moteur cherchez-vous ?",
      "lp.ft.desc": "La place de marché des moteurs – de la voiture à l'avion. Sans commission.",
      "mw.title": "Motorenwelt", "mw.sub": "Les offres de 1A Motor et des moteurs adaptés d'eBay – le tout dans une seule recherche.",
      "mw.h.type": "Type de moteur", "mw.h.show": "Afficher {n} moteurs", "mw.h.show1": "Afficher 1 moteur", "mw.h.upto": "jusqu'à {p}",
      "mw.search.btn": "Rechercher", "mw.all": "Tous",
      "mw.f.source": "Vendeur", "mw.f.cond": "État", "mw.f.price": "Prix", "mw.f.reset": "Réinitialiser les filtres",
      "mw.src.all": "Tous les vendeurs", "mw.src.own": "Offres sur 1A Motor", "mw.src.ebay": "Offres eBay",
      "mw.c.all": "Tous", "mw.c.used": "Occasion", "mw.c.reman": "Reconditionné", "mw.c.new": "Neuf",
      "mw.p.all": "Tous", "mw.p.1": "jusqu'à 1 000 €", "mw.p.3": "jusqu'à 3 000 €", "mw.p.6": "jusqu'à 6 000 €",
      "mw.s.new": "Plus récents", "mw.s.asc": "Prix croissant", "mw.s.desc": "Prix décroissant",
      "mw.count.one": "1 moteur trouvé", "mw.count": "{n} moteurs trouvés", "mw.loading": "Chargement des moteurs …",
      "mw.more": "Charger plus", "mw.empty": "Aucun moteur ne correspond à ces filtres. Réinitialisez les filtres ou publiez une recherche.",
      "mw.error": "Les offres n'ont pas pu être chargées. Veuillez réessayer dans un instant.",
      "mw.badge.own": "1A Motor", "mw.badge.ebay": "Annonce · eBay", "mw.priceask": "Prix sur demande", "mw.priceebay": "Prix sur eBay",
      "mw.view": "Voir l'annonce", "mw.toebay": "Voir sur eBay", "mw.auction": "Enchère",
      "mw.ebay.head": "Offres adaptées sur eBay", "mw.ebay.all": "Plus sur eBay",
      "mw.ebay.note": "Liens publicitaires : si vous achetez via ces liens, 1A Motor reçoit une commission d'eBay. Le prix reste le même pour vous. Offres de vendeurs sur eBay, pas de 1A Motor.",
      "mw.wanted.t": "Rien de convenable ?", "mw.wanted.d": "Publiez une recherche gratuite – les vendeurs pourront vous contacter directement.", "mw.wanted.btn": "Publier une recherche",
      "mw.tip.t": "Conseil sécurité", "mw.tip.d": "Inspectez votre moteur sur place avant de payer.",
      "mw.ad.note": "Les offres marquées « Annonce » mènent à des partenaires ; 1A Motor peut recevoir une commission.",
      "mw.filters": "Filtres",
      "mw.f.cat": "Catégorie", "mw.f.catsearch": "Rechercher une catégorie …", "mw.f.make": "Fabricant", "mw.f.makesearch": "Rechercher un fabricant …", "mw.f.year": "Année", "mw.f.from": "de", "mw.f.to": "à", "mw.f.min": "Min. €", "mw.f.max": "Max. €", "mw.f.apply": "Appliquer", "mw.g.more": "Autres moteurs", "mw.f.selected": "{n} choisie(s)", "mw.f.showall": "Afficher les {n} fabricants", "mw.f.remove": "retirer le filtre"
    },

    tr: {
      "lp.mai.kicker": "Yeni: Motor AI", "lp.mai.title": "Kaputun altında ne var?", "lp.mai.text": "Bir fotoğraf çek. Motor AI motoru sana 3D olarak göstersin.", "lp.mai.btn": "Motor AI'yi gör", "lp.mai.soon": "2027’de geliyor",
      "n.welt": "Motorenwelt", "n.teile": "1ATeile", "n.nach": "Sürdürülebilirlik", "n.news": "Motorsport News", "n.advent": "1AAdvent",
      "n.create": "İlan ver", "n.home": "Ana sayfa", "n.menu": "Menü",
      "lp.hero.pill": "Motorların pazaryeri",
      "lp.hero.title": "Bazen tek ihtiyacınız yeni bir motordur.",
      "lp.hero.sub": "Araç motorları, endüstriyel tahrikler, tekne motorları ve özel motorlar. Doğrudan talep, komisyon yok.",
      "lp.search.ph": "Motor kodu, üretici veya model …", "lp.search.label": "Motor ara", "lp.search.btn": "Motor bul",
      "lp.popular": "Popüler:", "lp.chip.outboard": "Dıştan takma", "lp.chip.tractor": "Traktör motoru",
      "lp.stat.offers": "güncel ilan", "lp.stat.visitors": "aylık ziyaretçi", "lp.stat.fee": "komisyon", "lp.stat.langs": "dil",
      "lp.hero.carousel": "Ana sayfa görselleri", "lp.hero.prev": "Önceki görsel", "lp.hero.next": "Sonraki görsel",
      "lp.hero.pause": "Slayt gösterisini durdur", "lp.hero.play": "Slayt gösterisini başlat", "lp.hero.goto": "Görsel {n} / {m}",
      "lp.marquee": "Otomobil motoru · Kamyon motoru · Tekne motoru · Uçak motoru · Traktör motoru · Motosiklet motoru · Kart motoru · Jeneratör · Endüstriyel motor · Motorlu testere motoru · Çim biçme motoru · Asansör motoru · ",
      "lp.cat.kicker": "Tüm motor türleri", "lp.cat.title": "Sizi hangi motor harekete geçiriyor?", "lp.cat.all": "Tüm ilanlar",
      "lp.c1.t": "Otomobil", "lp.c1.d": "Benzin, dizel, hibrit, elektrik",
      "lp.c2.t": "Kamyon & otobüs", "lp.c2.d": "Ticari araç motorları",
      "lp.c3.t": "Tekne", "lp.c3.d": "Dıştan ve içten takma",
      "lp.c4.t": "Uçak", "lp.c4.d": "Pistonlu, türbin, ultra hafif",
      "lp.c5.t": "Tarım & inşaat", "lp.c5.d": "Traktör, ekskavatör, forklift",
      "lp.c6.t": "Motosiklet", "lp.c6.d": "Motosiklet ve scooter",
      "lp.c7.t": "Kart & model", "lp.c7.d": "Kart, RC, drone",
      "lp.c8.t": "Jeneratör", "lp.c8.d": "Her yerde elektrik",
      "lp.c9.t": "Endüstri", "lp.c9.d": "Elektrik ve tahrik motorları",
      "lp.c10.t": "Bahçe", "lp.c10.d": "Çim biçme, motorlu testere",
      "lp.c11.t": "Asansör & taşıma", "lp.c11.d": "Asansör, vinç, konveyör",
      "lp.c12.t": "Değişim motorları", "lp.c12.d": "Yenilenmiş",
      "lp.story.kicker": "Hikayemiz", "lp.story.title": "Her şey bir traktörle başladı.",
      "lp.story.text": "Türkiye'deki dedemin traktörünün motoru arızalandı. Yeni bir traktör istemedi – sadece yeni bir motor. 1A Motor böyle doğdu: her motorun yeni bir görev bulduğu bir yer.",
      "lp.story.sign": "Ismail Yön, kurucu",
      "lp.tl1.d": "23 Mart 2026", "lp.tl1.t": "1amotor.de yayında",
      "lp.tl2.t": "Motorenwelt, 1ATeile ve bayi ortakları", "lp.tl3.t": "Yeni tasarım ve Motorflüsterer",
      "lp.ki.badge": "Yakında", "lp.ki.title": "Motorflüsterer.",
      "lp.ki.text": "Sorununuzu veya motorunuzu anlatın – Motorflüsterer 1A Motor'un bilgisiyle yanıt verir ve uygun ilanları gösterir. İlk tadımlık:",
      "lp.ki.example": "Örnek sohbet",
      "lp.ki.q1": "Soğuk çalıştırmada beyaz duman – nedir?",
      "lp.ki.a1": "Duman birkaç dakika sonra kayboluyorsa genellikle yoğuşmadır. Devam ediyorsa yanma odasına soğutma sıvısı giriyor olabilir. O zaman kompresyonu ve silindir kapak contasını kontrol ettirin.",
      "lp.ki.l1": "Motorenwelt'teki ilanlar",
      "lp.ki.q2": "N57D30A BMW'me uyar mı?",
      "lp.ki.a2": "Bu, model ve yıla bağlıdır. Motor kodunu ve parça numarasını satıcıyla karşılaştırın – uygun ilanları Motorenwelt'te bulabilirsiniz.",
      "lp.ki.l2": "N57D30A ilanlarını gör",
      "lp.ki.q3": "Tamir mi, değişim motoru mu?",
      "lp.ki.a3": "Tamir maliyetini değişim motoru ve montaj ile karşılaştırın. Otomobilde motor değişimi yeni araca göre çoğu zaman çok daha ucuzdur – hesap örneğimize bakın.",
      "lp.ki.l3": "Hesap örneğine git",
      "lp.mdt": "Günün motoru", "lp.f.type": "Yapı", "lp.f.disp": "Silindir hacmi", "lp.f.power": "Güç", "lp.f.use": "Kullanım",
      "lp.mdt.next": "Her gün farklı bir motor.", "lp.mdt.cta": "İlanları gör",
      "lp.mw.kicker": "Motorenwelt", "lp.mw.title": "Bir göz atın. Saatlerce gezinin.",
      "lp.mw.text": "1A Motor ilanları ve eBay'den uygun motorlar tek aramada – motor türü, durum, fiyat ve satıcıya göre filtreleyin.",
      "lp.mw.open": "Motorenwelt'i aç", "lp.mw.wanted": "Arama ilanı ver",
      "lp.more.title": "Bir pazaryerinden fazlası.",
      "lp.teile.t": "Motorları sökün. 3D stüdyoda.", "lp.teile.d": "Bir motor seçin, sökün ve bir parçaya dokunun – açıklama ve uygun ilanlarla.",
      "lp.nach.t": "Yeni araba yerine yeni motor.", "lp.nach.d": "Araç başına yaklaşık 9,5 t CO₂e ve 40.710 € daha az – kaynaklı hesap örneğimiz.",
      "lp.news.t": "Pistte neler oluyor.", "lp.news.d": "Motor sporlarından yarışlar, teknik ve motorlar.",
      "lp.adv.d": "Noel'e kadar 24 motor ipucu.", "lp.adv.today": "Bugün {n}. kapı açık.", "lp.adv.btn": "Kapıyı aç",
      "lp.steps.title": "Üç adımda motorunuza.",
      "lp.s1.t": "Ara", "lp.s1.d": "Motor kodu, üretici veya modelle uygun ilanları bulun.",
      "lp.s2.t": "Doğrudan sor", "lp.s2.d": "Satıcıya doğrudan yazarsınız. Aracı yok, komisyon yok.",
      "lp.s3.t": "Yerinde incele", "lp.s3.d": "Ödemeden önce motorunuzu görün – bu sizi dolandırıcılıktan korur.",
      "lp.sell.kicker": "Satıcılar için", "lp.sell.title": "İlan vermek ücretsiz. Herkes için.",
      "lp.sell.text": "Bireysel veya kurumsal. Bütün bir kataloğunuz mu var? PDF'i bize gönderin – motorlarınızı sizin için yayınlayalım.",
      "lp.sell.btn2": "Katalog gönder",
      "lp.final.title": "Hangi motoru arıyorsunuz?",
      "lp.ft.desc": "Motorların pazaryeri – otomobilden uçak motoruna. Komisyonsuz.",
      "mw.title": "Motorenwelt", "mw.sub": "1A Motor ilanları ve eBay'den uygun motorlar – hepsi tek aramada.",
      "mw.h.type": "Motor türü", "mw.h.show": "{n} motoru göster", "mw.h.show1": "1 motoru göster", "mw.h.upto": "en çok {p}",
      "mw.search.btn": "Ara", "mw.all": "Tümü",
      "mw.f.source": "Satıcı", "mw.f.cond": "Durum", "mw.f.price": "Fiyat", "mw.f.reset": "Filtreleri sıfırla",
      "mw.src.all": "Tüm satıcılar", "mw.src.own": "1A Motor ilanları", "mw.src.ebay": "eBay ilanları",
      "mw.c.all": "Tümü", "mw.c.used": "İkinci el", "mw.c.reman": "Yenilenmiş", "mw.c.new": "Yeni",
      "mw.p.all": "Tümü", "mw.p.1": "1.000 €'ya kadar", "mw.p.3": "3.000 €'ya kadar", "mw.p.6": "6.000 €'ya kadar",
      "mw.s.new": "En yeni", "mw.s.asc": "Fiyat artan", "mw.s.desc": "Fiyat azalan",
      "mw.count.one": "1 motor bulundu", "mw.count": "{n} motor bulundu", "mw.loading": "Motorlar yükleniyor …",
      "mw.more": "Daha fazla yükle", "mw.empty": "Bu filtrelere uyan motor yok. Filtreleri sıfırlayın veya arama ilanı verin.",
      "mw.error": "İlanlar şu anda yüklenemedi. Lütfen birazdan tekrar deneyin.",
      "mw.badge.own": "1A Motor", "mw.badge.ebay": "Reklam · eBay", "mw.priceask": "Fiyat sorunuz", "mw.priceebay": "Fiyat eBay'de",
      "mw.view": "İlanı gör", "mw.toebay": "eBay'de gör", "mw.auction": "Açık artırma",
      "mw.ebay.head": "eBay'deki uygun ilanlar", "mw.ebay.all": "eBay'de daha fazla",
      "mw.ebay.note": "Reklam bağlantıları: Bu bağlantılar üzerinden satın alırsanız 1A Motor eBay'den komisyon alır. Fiyat sizin için değişmez. İlanlar eBay satıcılarına aittir, 1A Motor'a değil.",
      "mw.wanted.t": "Uygun bir şey yok mu?", "mw.wanted.d": "Ücretsiz arama ilanı verin – satıcılar size doğrudan yazabilir.", "mw.wanted.btn": "Arama ilanı ver",
      "mw.tip.t": "Güvenlik ipucu", "mw.tip.d": "Ödemeden önce motorunuzu yerinde inceleyin.",
      "mw.ad.note": "„Reklam“ olarak işaretli ilanlar ortaklara yönlendirir; 1A Motor komisyon alabilir.",
      "mw.filters": "Filtreler",
      "mw.f.cat": "Kategori", "mw.f.catsearch": "Kategori ara …", "mw.f.make": "Üretici", "mw.f.makesearch": "Üretici ara …", "mw.f.year": "Model yılı", "mw.f.from": "en az", "mw.f.to": "en çok", "mw.f.min": "En az €", "mw.f.max": "En çok €", "mw.f.apply": "Uygula", "mw.g.more": "Diğer motorlar", "mw.f.selected": "{n} seçili", "mw.f.showall": "{n} üreticinin tümünü göster", "mw.f.remove": "filtreyi kaldır"
    }
  };

  function sprache() {
    var I = window.I18n;
    var l = (I && (I.lang || (typeof I.getLang === "function" && I.getLang()))) || "";
    if (!l) { try { l = localStorage.getItem("1amotor_lang") || ""; } catch (e) { l = ""; } }
    l = String(l || document.documentElement.lang || "de").slice(0, 2).toLowerCase();
    return P[l] ? l : "de";
  }

  function fuelle(text, vars) {
    if (!vars) return text;
    return String(text).replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
  }

  /* Seiten-Übersetzer: zuerst diese Datei, dann i18n.js, zuletzt der Fallback */
  window.T27 = function (key, vars, fallback) {
    var l = sprache();
    if (P[l][key] != null) return fuelle(P[l][key], vars);
    if (P.de[key] != null && !window.I18n) return fuelle(P.de[key], vars);
    var I = window.I18n;
    if (I && typeof I.t === "function") {
      var r = I.t(key, vars);
      if (r != null && r !== key) return r;
    }
    if (P.de[key] != null) return fuelle(P.de[key], vars);
    return fallback != null ? fallback : key;
  };
  window.T27.lang = sprache;

  /* I18n.t erweitern, damit data-i18n-Attribute diese Schlüssel kennen */
  var I = window.I18n;
  if (I && typeof I.t === "function" && !I.__t27) {
    var orig = I.t;
    I.t = function (key, vars) {
      var l = sprache();
      if (P[l] && P[l][key] != null) return fuelle(P[l][key], vars);
      var r = orig.apply(I, arguments);
      if ((r == null || r === key) && P.de[key] != null) return fuelle(P.de[key], vars);
      return r;
    };
    I.__t27 = true;
  }

  /* Eigene Anwendung (falls i18n.js fehlt oder ein Attribut nicht kennt) */
  function anwenden() {
    var T = window.T27;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (!(P.de[k] != null)) return;
      var v = T(k);
      if (v && v !== k) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-placeholder");
      if (P.de[k] != null) el.setAttribute("placeholder", T(k));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      if (P.de[k] != null) el.setAttribute("aria-label", T(k));
    });
    document.documentElement.lang = sprache();
    document.dispatchEvent(new CustomEvent("t27:changed"));
  }
  window.T27.apply = anwenden;

  if (I && typeof I.setLang === "function" && !I.__t27set) {
    var origSet = I.setLang;
    I.setLang = function () {
      var r = origSet.apply(I, arguments);
      setTimeout(anwenden, 0);
      return r;
    };
    I.__t27set = true;
  }
  window.addEventListener("i18n:changed", function () { setTimeout(anwenden, 0); });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", anwenden);
  else anwenden();
  window.addEventListener("load", function () { setTimeout(anwenden, 150); });
})();
