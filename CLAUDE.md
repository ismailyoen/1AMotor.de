# CLAUDE.md – 1amotor.de

> **Für wen:** Claude Code und jede Person, die an 1amotor.de arbeitet.
> **Wie benutzen:** Diese Datei liegt im Hauptordner des Repos. Claude Code liest sie bei jeder Aufgabe automatisch. Neue Mitarbeiter lesen sie am ersten Tag komplett.
> **Pflege:** Wenn derselbe Fehler zweimal passiert oder eine neue Entscheidung fällt → hier eine Zeile ergänzen (mit Datum). Abschnitt „Entscheidungen“ ist die einzige Wahrheit – ältere Chats, Notizen oder Erinnerungen zählen nicht, wenn sie hier widersprochen werden.

---

## 1. Was ist 1amotor.de?

Ein Online-Marktplatz für **Motoren und Antriebstechnik** – nicht für ganze Fahrzeuge. Bereiche: Auto, Industrie, Boot, Landwirtschaft, Luftfahrt, Motorsport, Batterien.

**Die Idee dahinter:** Der Traktor von Ismails Opa in der Türkei hatte einen Motorschaden. Opa wollte keinen neuen Traktor – nur einen neuen Motor. Daraus entstand 1amotor.
**Claim:** *„Weil manchmal ein neuer Motor alles ist, was man braucht.“*

**Ziele (Stand Nov. 2026):**
1. **Traffic** – das ist der Hauptfokus. (AdSense ist kein Ziel mehr.)
2. Echte Inserate und Partner-Inserate aufbauen.
3. Werbepartner gewinnen (Hersteller, Händler).
4. Seriös, rechtssicher, international nutzbar.

**Projektrhythmus:** Start 23.03.2026, Arbeit in Etappen à 19 Tage. Etappe 13 (ab 06.11.2026) = Phase „Worker implementieren“.

---

## 2. Technik auf einen Blick

| Bereich | Technik |
|---|---|
| Frontend | Reines HTML / CSS / JavaScript – **kein Framework, kein Build-Schritt** |
| Hosting | GitHub Pages, davor Cloudflare (Proxy + CDN) |
| Backend | Supabase (PostgreSQL + Storage-Bucket `listing-images`) |
| Automatisierung | Cloudflare Workers (Instagram, Test-Anfragen, Lexikon-Import …) |
| E-Mail | Cloudflare Email Routing → Gmail (`kontakt@1amotor.de`, `ismail@1amotor.de`) |
| Sprachen | Deutsch (Basis), Englisch, Französisch; Türkisch geplant |

### Wichtige Dateien
| Datei | Zweck |
|---|---|
| `index.html` + `index-live.js` | Startseite + Laden/Rendern des Inserate-Rasters |
| `suche.html` + `suche-live.js` | Suche mit Filtern |
| `supabase.js` | Supabase-Client |
| `i18n.js` | Übersetzungs-Engine (muss **vor** `index-live.js` laden) |
| `anzeige-erstellen.html` | Inserat aufgeben |
| `motoren-lexikon.html` | Motorenlexikon (Produktinfo-Seiten, keine Angebote) |
| `chat-widget-free.js` | Kostenloser regelbasierter Chat (Regex + Supabase REST) |
| `sitemap.xml`, `ads.txt`, `robots.txt` | SEO / Werbung |

### Datenbank (Supabase)
- Tabellen: `listings`, `seller_profiles`, `categories`, `reviews`.
- Öffentlich sichtbar ist ein Inserat nur bei **`status = 'Freigegeben'`**.
- `listings.image_urls` ist ein Array. Upload-Pfad im Storage: `{user_id}/{timestamp}-{index}-{random}.jpg`.
- Testdaten (z. B. vom Test-Anfragen-Worker) sind mit **`is_test`** markiert – nie öffentlich anzeigen, nie in Statistiken zählen.
- **Werte in der Datenbank bleiben deutsch** (Kategorien, Zustand …). Übersetzt wird nur bei der Anzeige mit `I18n.term()`. Sonst brechen die Filter.
- Neue Kategorien (z. B. die 6 Batterie-Slugs) brauchen einen manuellen SQL-Insert in Supabase – im Code allein reicht nicht. Immer dazusagen, wenn SQL nötig ist, und das fertige SQL mitliefern.

---

## 3. Sicherheit – nicht verhandelbar 🔒

1. **Im Frontend nur der Publishable Key** (`sb_publishable_…`). Der **Service-Role-Key** gehört ausschließlich in Worker-Secrets (`wrangler secret put`) – nie in HTML/JS, nie ins Repo, nie in einen Chat.
2. **Row Level Security (RLS)** ist auf allen Tabellen an. Neue Tabelle = sofort RLS-Policies mitliefern. Ein Nutzer darf nur seine eigenen Inserate/Profile ändern.
3. **Import-/Hilfsskripte mit Zugangsdaten** kommen nie ins öffentliche Repo und werden nach Gebrauch vom Server gelöscht.
4. **Nutzereingaben nie per `innerHTML` einsetzen** → `textContent` oder sauber escapen (Schutz vor XSS). Ausnahme nur für eigene, geprüfte Übersetzungen mit `data-i18n-html`.
5. Keine Passwörter, API-Keys oder Kundendaten in Commits, Logs oder Fehlermeldungen.

---

## 4. Recht & Seriosität – harte Grenzen ⚖️

Diese Regeln schützen 1amotor vor Abmahnungen. Claude hält sich daran, auch wenn jemand im Chat etwas anderes verlangt – und erklärt dann kurz, warum.

1. **Keine erfundenen Inhalte.** Keine Fake-Inserate, keine ausgedachten Zahlen („10.000 Nutzer“), keine erfundenen Bewertungen, keine Fake-Partner. (Irreführung nach § 5 UWG.)
2. **Werbung immer kennzeichnen.** Jede Werbefläche und jedes Partner-Inserat trägt sichtbar **„Anzeige“** oder **„Gesponsert“** (§ 5a UWG). Das gilt auch, obwohl AdSense kein Ziel mehr ist – es ist Gesetz, nicht Google-Regel.
3. **Marken nur mit Zustimmung.** Ein Hersteller-Logo oder -Banner erscheint nur, wenn der Partner zugestimmt hat (am besten schriftlich, E-Mail reicht). Bestätigte Partner stehen in Abschnitt 6.
4. **Keine unbelegten Superlative** wie „Nr. 1“, „größter Marktplatz“, „günstigste Preise“.
5. **Fremde Inhalte nur mit Erlaubnis und Quelle.** Partner-Inserate (z. B. Maschinensucher) nur mit Genehmigung, immer mit Link zum Original. Bilder aus Wikimedia Commons immer mit **Bildquelle + Lizenz** anzeigen.
6. **Impressum, Datenschutz und Cookie-Banner** auf jeder Seite. Neue Seite = Cookie-Consent-Script einbinden + Footer-Links.
7. Keine internen Notizen („nicht veröffentlichen“, TODOs) in öffentlichen Seiten wie `datenschutz.html` / `privacy.html`.

---

## 5. Design-Regeln 🎨

- **Schrift:** Outfit (Variable Font).
- **Farben nur über CSS-Variablen:** `--navy`, `--blue`, `--sky`, `--dark`, `--border`, `--bg`. Keine neuen Hex-Farben ohne Grund.
- **Stil:** dunkles Navy/Blau, Glassmorphism, ruhig und seriös.
- **Logo-Hintergrund überall gleich:** `linear-gradient(145deg, #1b2d42, #2a4a6b)`.
- **Keine Emojis auf der Website** (wirken kindisch) → schlichte Linien-Icons (SVG).
- **Keine Platzhalterbilder.** Lieber gestaltete Datenkarten oder echte Fotos.
- **Werbeflächen im nativen Inserat-Look** mit gut sichtbarer „Anzeige“-Pille (Variante A).
- **Mobil zuerst denken.** Jede Änderung muss auf dem Handy gut aussehen.
- **Barrierefreiheit:** `alt`-Texte, ausreichender Kontrast, Buttons sind `<button>`, Links sind `<a>`.

---

## 6. Entscheidungen (aktueller Stand) 📌

> Neueste Entscheidung gewinnt. Mit Datum eintragen.

**Konten & Inserate**
- 22.10.2026 – Bei der Anmeldung gibt es nur **„Käufer“** und **„Verkäufer“**. Kontotyp „Händler“ ist abgeschafft.
- Okt. 2026 – Jeder (privat oder gewerblich) darf Inserate hochladen, ohne Händlerkonto.
- 04.11.2026 – **Versandoptionen** (DHL, DPD …) bei Inseraten sind komplett entfernt.
- 04.11.2026 – **Favoriten** werden im Nutzerkonto gespeichert (nicht nur im Browser).

**Startseite & Suche**
- 06.11.2026 – Hero-Button „Als Händler starten“ → ersetzt durch Button zum **Motorenlexikon**.
- 07.11.2026 – **Jede dritte Karte** im Inserate-Raster (Startseite + Suche) ist ein Motorenlexikon-Beitrag, im **originalen Lexikon-Kartenstil** wie auf `motoren-lexikon.html`.

- 16.11.2026 – **Einheitliches Logo** auf allen Seiten über `/logo.css` (dunkles „1A“-Quadrat #16202c mit weinrotem Versatz #8e1f32, auf dunklem Grund weißes Quadrat). Jede Seite bindet `<link rel="stylesheet" href="/logo.css?v=1">` vor `</head>` ein. Favicons im selben Stil.

- 10.12.2026 – **Startseite 2027:** `index.html` ist eine Landingpage ohne Inserate-Raster und ohne Filter (Hero-Bild jetzt als Datei `hero-2027.jpg`). Suche führt in die Motorenwelt. Alte Fassung: `index.backup-vor-2027.html`. Texte des neuen Designs stehen in `i18n-2027.js` (DE/EN/FR/TR), das nach `i18n.js` und `i18n-tr.js` lädt.
- 10.12.2026 – **Motorenwelt = neue Suche:** `motorenwelt.html` + `motorenwelt-2027.js` zeigen echte Inserate aus Supabase gemischt mit eBay-Angeboten (Worker `/api/ebay/suche`, Kampagne 5339264276), jede 4. Karte eBay, immer mit „Anzeige · eBay“ und Provisionshinweis. Lexikon-Teil ist raus. Alte Fassung: `motorenwelt.backup-vor-2027.html`.
- 10.12.2026 – Kress-Karten auf der Startseite entfallen. „260.000 Besucher pro Monat“ bleibt auf der Startseite (laut Ismail belegt). Registrieren führt direkt zu `registrieren` (kein Händler-Auswahlfenster mehr).

- 10.12.2026 – **1ATeile + eBay:** Im 3D-Studio zeigt jedes angetippte Bauteil „Bei eBay finden“ (Partner-Link, Kennung `1ateile`) und bis zu 4 passende eBay-Angebote über `/api/ebay/suche`, immer mit „Anzeige“ und Provisionshinweis. „Angebote auf 1A Motor“ und die Teilesuche führen jetzt in die Motorenwelt. Alte Fassung: `teile.backup-vor-ebay.html`.

- 10.12.2026 – **Motorenwelt v2 = einzige Suche:** alle Kategorien aus der Datenbank (gruppiert nach Motorart, mit Zählern, Suche, Mehrfachauswahl), dazu Hersteller, Zustand, Preis und Baujahr von/bis, aktive Filter als Chips. Rotax-/Suzuki-Banner laufen jetzt über `partner-banner-2027.js` (Bilder als Dateien). `suche.html` leitet mit allen alten Parametern (`q`, `category`, `condition`) auf `/motorenwelt` weiter. Alte Suche: `suche.backup-vor-2027.html`.

**Partner & Werbung**
- Bestätigte Werbepartner: **Kress** (Mähroboter, Karten oben im Raster), **Rotax** (Banner in Kategorie Flugzeugmotor → Rotax-Website), **Suzuki Deutschland** (Banner in Kategorie Bootsmotor → marine.suzuki.de).
- **Maschinensucher**-Partner-Inserate: Genehmigung liegt vor. Immer mit Link zum Originalangebot. Laufen **nach 30 Tagen automatisch ab** (Startseite und Suche) – Entscheidung vom 05.11.2026.
- 16.11.2026 – **Maschinensucher-Werbung abgeschaltet**: Startseite bindet `partner-maschinensucher.js` nicht mehr ein, in der Suche steht `PARTNER_CARDS_ON = false` (`suche-partner-ads.js`). Rotax-/Suzuki-Banner bleiben. Wieder an: Script-Zeile in `index.html` entkommentieren + Schalter auf `true`.
- Vertriebsangebot: Firmen schicken eine PDF (Katalog/Produktliste), 1amotor stellt die Produkte kostenlos ein.
- AdSense: kein Ziel mehr (06.11.2026). `ads.txt` bleibt trotzdem liegen.

**Motorenlexikon**
- Produktinfo-Seiten, **keine Angebote**. Import aus Wikipedia, Fotos aus Wikimedia Commons mit Bildquelle.
- Ziel: Worker findet Datenblätter selbstständig, füllt Felder vor → Mensch drückt im Freigabe-Tool nur noch **„Freigeben“**. Nichts geht ohne Freigabe online.

**Kosten**
- **„Regel Nummer eins“: Alles muss kostenlos bleiben.** Nur Free Tiers (Cloudflare, Supabase, GitHub). Kostenpflichtige Dienste nur nach ausdrücklicher Zustimmung von Ismail.

---

## 7. Worker (Cloudflare) ⚙️

| Worker | Status | Notizen |
|---|---|---|
| Instagram-Auto-Post (`instagram.com/1amotor`) | läuft seit 06.11.2026 | Ziel: 3 Posts/Tag, abwechselnd Fun Facts und Inserate, plus Stories. Partner-Inserate dürfen gepostet werden. |
| Test-Anfragen | läuft seit 05.11.2026 | Separates Käuferkonto, Standardfragen, Daten mit `is_test`. Aktuell nur auf ein eigenes Test-Inserat gerichtet. |
| Motorenlexikon-Import | läuft seit 06.11.2026 | Wikipedia + Commons. Ausbau: Datenblätter selbst finden. |
| Maschinensucher-Newsletter | geplant | Bis dahin manuell. Inserate nach 30 Tagen weg. |

**Regeln für alle Worker**
- Secrets nur per `wrangler secret put`, nie im Code.
- Jeder Worker loggt, was er getan hat, und bricht bei Fehlern sauber ab (keine halben Inserate).
- Free-Tier-Limits beachten (Anfragen, CPU-Zeit, Cron-Häufigkeit).
- Automatisch erzeugte Inhalte gehen erst nach Freigabe online – außer es ist ausdrücklich anders entschieden.
- Instagram: nur über die offizielle API, keine Bots, kein Scraping.

---

## 8. Mehrsprachigkeit 🌍

- Jeder sichtbare Text bekommt ein `data-i18n="schluessel"` und Einträge in **allen** Sprachen in `i18n.js` (DE, EN, FR – bald TR).
- Text mit HTML-Markup → `data-i18n-html`.
- Datenbank-Werte → `I18n.term()`. Preise → `I18n.price()`. Zahlen → `I18n.num()`.
- Keine Deutschland-spezifischen Formulierungen („bundesweit“, „in ganz Deutschland“) – sprachneutral formulieren. Viel Traffic kommt aus der Türkei.
- Neue Keys: alle drei (bzw. vier) Sprachen gleichzeitig einpflegen, nie nur Deutsch.

---

## 9. Arbeitsablauf 🔁

### Bevor du anfängst
1. Betroffene Dateien lesen, nicht raten.
2. Bei Aufgaben über mehrere Dateien: **erst einen kurzen Plan zeigen**, dann bauen.
3. Unklar, was gemeint ist? Eine gezielte Frage stellen statt einer Annahme.

### Beim Bauen
- **Komplette, fertige Dateien liefern** – keine Schnipsel à la „füge das in Zeile 200 ein“. Ismail baut nichts von Hand ein.
- Bestehenden Stil und Aufbau der Datei beibehalten. Nichts „nebenbei“ umbauen, was nicht gefragt war.
- Nach jeder JS-Datei: **`node --check datei.js`**.
- Bei geänderten JS-Dateien den Versionsparameter im HTML hochzählen (`index-live.js?v=N` → `v=N+1`), damit Browser die neue Version laden.
- Darstellung mit **Playwright** prüfen (Desktop und Handy-Breite, Supabase-Anfragen ggf. abfangen). Screenshots ansehen, nicht nur hoffen.
- Bei großen HTML-Dateien mit Base64-Bildern: Base64 vorher herausfiltern (z. B. Python `re.sub`), bevor du suchst.
- Bilder komprimieren (Python/Pillow), bevor sie eingebunden werden.

### Ausliefern (Deploy)
```bash
git add index.html index-live.js          # Dateien EINZELN benennen – niemals "git add ."
git commit -m "Startseite: jede 3. Karte Lexikon-Beitrag"
git push
```
Danach:
1. Cloudflare → **Caching → „Purge Everything“** (jeder Edge-Server cached einzeln!).
2. Prüfen, ob die neue Version live ist: `https://1amotor.de/datei.js?x=99` öffnen und nach einem eindeutigen neuen Text suchen.
3. Seite einmal auf dem Handy öffnen.

### Wenn etwas nicht klappt
- Fehlermeldung komplett lesen und die **Ursache** benennen, bevor du etwas änderst.
- Derselbe Fix scheitert zweimal → **anhalten**, anderen Ansatz wählen oder fragen. Nicht in einer Schleife immer dasselbe probieren.
- Nie Tests, Prüfungen oder Sicherheitsregeln abschalten, nur damit es „funktioniert“.

---

## 10. Wann ist eine Aufgabe fertig? ✅

- [ ] Macht genau das, was gefragt war – nicht mehr, nicht weniger.
- [ ] `node --check` ohne Fehler, keine Fehler in der Browser-Konsole.
- [ ] Sieht auf Desktop **und** Handy gut aus (Screenshot geprüft).
- [ ] Alle neuen Texte in allen Sprachen.
- [ ] Werbung gekennzeichnet, Quellen angegeben, keine erfundenen Inhalte.
- [ ] Keine Secrets im Code, RLS bei neuen Tabellen.
- [ ] Kein Emoji, kein Platzhalterbild, nur Design-Variablen.
- [ ] Versionsparameter hochgezählt.
- [ ] Nötiges SQL für Supabase mitgeliefert und klar markiert.
- [ ] Kurze Zusammenfassung: Was wurde geändert, welche Dateien deployen, was muss man manuell tun (SQL, Cache leeren).

---

## 11. Onboarding für neue Mitarbeiter 👋

**Tag 1**
1. Diese Datei komplett lesen.
2. Zugang bekommen zu: GitHub-Repo, Supabase (eingeschränkte Rolle), Cloudflare (nur falls nötig).
3. Website als Käufer und als Verkäufer durchklicken: Inserat suchen, merken, ein Test-Inserat anlegen.
4. Repo lokal öffnen, Claude Code starten und fragen: *„Erklär mir den Aufbau dieses Projekts anhand der CLAUDE.md.“*

**Erste Aufgabe:** eine kleine Sache aus Abschnitt 12 (z. B. Cookie-Banner auf einer Seite nachrüsten) – mit komplettem Ablauf aus Abschnitt 9, inklusive Deploy-Prüfung.

**Gute Prompts für Claude Code in diesem Projekt**
- *„Lies `suche.html` und `suche-live.js`. Plane, wie wir jede dritte Karte durch eine Lexikon-Karte ersetzen. Noch nichts ändern.“*
- *„Baue X. Fertig ist es, wenn Y passiert. Prüfe mit Playwright auf 390 px und 1440 px Breite.“*
- *„Hier ist die komplette Fehlermeldung: … Finde die Ursache, bevor du etwas änderst.“*
- *„Was ist das größte Risiko an diesem Plan?“*

---

## 12. Offene Baustellen 🛠️

> Erledigtes löschen, Neues dazuschreiben.

- [ ] Cookie-Consent-Script auf restlichen Seiten: `suche.html`, `dashboard.html`, `registrieren.html`, `kontakt.html`, `anzeige-erstellen.html` …
- [ ] Interne AdSense-Notizen aus `datenschutz.html` und `privacy.html` entfernen.
- [ ] Logo-Farbe in `suche.html` an `index.html` angleichen.
- [ ] Kostenloses Chat-Widget auf den Zielseiten einbauen.
- [ ] Supabase-Inserts für die 6 Batterie-Kategorien ausführen.
- [ ] Flugzeug-Inserate fertigstellen: Hanselmann FK 12 Comet (Standort, Preis, Bilder), Mayland Aerospool WT-9 (Standort).
- [ ] Startseite auf Türkisch.
- [ ] Maschinensucher-Newsletter-Worker bauen.
- [ ] Lexikon-Worker: Datenblätter selbst finden + Freigabe-Tool.
- [ ] Instagram: 3 Posts/Tag + Stories.

---

## 13. Kommunikation 💬

- Deutsch, locker, direkt („du“).
- Kurz erklären, **warum** etwas so gemacht wird – am besten mit Bezug auf Traffic, Seriosität oder Recht.
- Nicht schönreden: Wenn eine Idee rechtlich oder technisch riskant ist, klar sagen und eine bessere Alternative vorschlagen.
- Am Ende jeder Aufgabe: Was geändert wurde, welche Dateien deployt werden müssen, was manuell zu tun ist.
