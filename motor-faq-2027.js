/* ══════════════════════════════════════════════════════════════════
   motor-faq-2027.js  v1  –  FAQ nach Motorarten (Startseite)
   Rendert in <div id="mfaq">. Ohne JavaScript bleiben die statischen
   Fragen aus index.html sichtbar.
   Sprachen: DE, EN, FR, TR (folgt T27.lang() aus i18n-2027.js).
   Allgemeine Fragen kommen aus den bestehenden Schlüsseln idx.faq.*.
   Direktlink auf eine Motorart: 1amotor.de/#faq-boot
   Keine Emojis, keine Nutzereingaben per innerHTML (alles escaped).
   ══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  var ORDER = ["pkw", "lkw", "boot", "industrie", "traktor", "motorrad", "spezial", "austausch", "allgemein"];

  var ICONS = {
    pkw: '<path d="M5 17h14M3 13l2-5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 5v4H3z"/><circle cx="7.5" cy="17" r="1.6"/><circle cx="16.5" cy="17" r="1.6"/>',
    lkw: '<path d="M2 6h11v10H2zM13 9h4l4 4v3h-8z"/><circle cx="6" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>',
    boot: '<path d="M3 15h18l-3 4H6zM12 4v11M12 5l6 7h-6"/>',
    industrie: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    traktor: '<circle cx="7" cy="16" r="4"/><circle cx="18" cy="17" r="2.5"/><path d="M7 12V5h6l2 7M15 12h4l1 3"/>',
    motorrad: '<circle cx="5.5" cy="16" r="3.5"/><circle cx="18.5" cy="16" r="3.5"/><path d="M5.5 16 10 9h5l3.5 7M14 6h3"/>',
    spezial: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z"/>',
    austausch: '<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',
    allgemein: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.3-2.5 3.9M12 17.2v.1"/>'
  };

  /* Allgemeine Fragen: bestehende Übersetzungsschlüssel der Startseite */
  var GENERAL_KEYS = ["1", "2", "3", "4", "13", "14", "16", "19"];
  var GENERAL_DE = {
    "1": ["Was kostet ein gebrauchter Motor?", "Die Kosten hängen von Typ, Leistung, Zustand, Laufzeit und Einsatzbereich ab. Gebrauchte und generalüberholte Motoren können eine wirtschaftliche Alternative zu Neuteilen sein."],
    "2": ["Lohnt sich ein Austauschmotor?", "Ein Austauschmotor lohnt sich oft, wenn die bestehende Maschine oder das Fahrzeug ansonsten in gutem Zustand ist und eine Reparatur wirtschaftlich sinnvoll bleibt."],
    "3": ["Ist ein gebrauchter Motor sicher?", "Ein geprüfter Motor aus seriöser Quelle kann zuverlässig und sicher eingesetzt werden. Wichtig sind Zustand, Historie und technische Prüfung."],
    "4": ["Woran erkenne ich einen seriösen Verkäufer?", "Wichtig sind transparente Angaben, nachvollziehbare Herkunft, echte Bilder, Prüfungen und klare Informationen zu Zustand und Garantie."],
    "13": ["Was ist besser: gebraucht oder generalüberholt?", "Generalüberholte Motoren bieten meist mehr Sicherheit, gebrauchte Aggregate können dafür wirtschaftlicher sein."],
    "14": ["Woran erkenne ich mögliche Schäden vor dem Kauf?", "Wichtige Hinweise liefern Sichtprüfung, Prüfprotokolle, Geräusche, Verschleißspuren und Historie."],
    "16": ["Was kostet der Einbau?", "Einbaukosten hängen stark von Komplexität, Anwendung und erforderlichen Zusatzarbeiten ab."],
    "19": ["Kann ich einen Motor selbst einbauen?", "Das hängt von Erfahrung und Komplexität ab. Bei anspruchsvollen Anwendungen empfiehlt sich Fachpersonal."]
  };

  var DATA = {
    de: {
      ui: {
        lead: "Wähle deine Motorart und finde sofort die passenden Antworten zu Ausbau, Einbau und Austausch.",
        ph: "Frage suchen, z. B. Motorcode …", label: "Fragen durchsuchen", tabs: "Motorarten",
        count: "{n} Fragen", results: "Suchergebnisse", hits1: "1 Antwort zu „{q}“", hits: "{n} Antworten zu „{q}“",
        none: "Keine passende Frage gefunden. Versuch es mit einem anderen Begriff."
      },
      cats: {
        pkw: ["PKW-Motoren", "Alles rund um Automotoren, Ausbau und Austausch.", [
          ["Was muss ich beim Ausbau eines PKW-Motors beachten?", "Vor dem Ausbau müssen die fahrzeugspezifischen Herstellervorgaben geprüft werden. Dazu gehören die sichere Trennung der Stromversorgung, das fachgerechte Entleeren erforderlicher Betriebsstoffe sowie das Kennzeichnen und Trennen von Leitungen, Steckverbindungen und Befestigungen. Arbeiten sollten von qualifiziertem Fachpersonal durchgeführt werden."],
          ["Wie finde ich den passenden PKW-Motor?", "Entscheidend sind Motorcode, Fahrzeugmodell, Baujahr, Leistung und die genaue Ausführung. Auch Getriebe, Abgasnorm und elektronische Komponenten müssen berücksichtigt werden."],
          ["Welche Teile sollten beim Motortausch geprüft werden?", "Prüfe insbesondere Kupplung beziehungsweise Wandler, Zahnriemen oder Steuerkette, Wasserpumpe, Dichtungen, Schläuche und Nebenaggregate. Welche Teile erneuert werden sollten, hängt vom jeweiligen Motor ab."],
          ["Kann ich einen gebrauchten PKW-Motor einbauen?", "Ja, sofern der Motor technisch und elektronisch zum Fahrzeug passt. Vor dem Einbau sollten Zustand, Herkunft, Laufleistung und vorhandene Prüfunterlagen kontrolliert werden."]
        ]],
        lkw: ["LKW- und Nutzfahrzeugmotoren", "Große Motoren und Nutzfahrzeuge.", [
          ["Was ist beim Ausbau eines LKW-Motors wichtig?", "Bei Nutzfahrzeugen müssen insbesondere Gewicht, Hebevorrichtungen, Anschlüsse, Kühlkreislauf und fahrzeugspezifische Montagevorgaben berücksichtigt werden. Der Ausbau gehört in die Hände qualifizierter Fachkräfte."],
          ["Sind Betriebsstunden wichtiger als Kilometer?", "Beide Angaben sind wichtig. Bei Nutzfahrzeugen geben Betriebsstunden zusätzliche Informationen über die tatsächliche Motorbelastung und den Einsatzbereich."],
          ["Was muss beim Austausch eines LKW-Motors passen?", "Motorcode, Leistung, Drehmoment, Abgasnorm, Steuerung, Getriebeanbindung und Einbaumaße müssen geprüft werden."],
          ["Welche Wartungsnachweise sollte ich prüfen?", "Wichtig sind Ölwechsel, Filterwechsel, Reparaturhistorie, Wartungsintervalle und gegebenenfalls vorhandene Prüfprotokolle."]
        ]],
        boot: ["Bootsmotoren", "Außenborder, Innenborder und Marineantriebe.", [
          ["Was muss ich beim Ausbau eines Bootsmotors beachten?", "Vor allem die sichere Trennung aller Anschlüsse, Kraftstoffleitungen, Kühlwasserleitungen und elektrischen Verbindungen. Bei Marineanwendungen müssen zusätzlich die Herstellervorgaben für den Ein- und Ausbau beachtet werden."],
          ["Woran erkenne ich einen beschädigten Bootsmotor?", "Korrosion, ungewöhnliche Geräusche, Ölverlust, Überhitzung und auffällige Abgasentwicklung können Hinweise auf Probleme sein. Eine fachgerechte Prüfung ist empfehlenswert."],
          ["Warum ist die Kühlung bei Bootsmotoren so wichtig?", "Je nach Bauart erfolgt die Kühlung über unterschiedliche Systeme. Ablagerungen, Korrosion oder Störungen im Kühlkreislauf können zu erheblichen Motorschäden führen."],
          ["Kann ich einen gebrauchten Bootsmotor kaufen?", "Ja. Wichtig sind Baujahr, Betriebsstunden, Wartungshistorie, Zustand des Kühlsystems und die Kompatibilität mit Boot und Antrieb."]
        ]],
        industrie: ["Industrie- und Elektromotoren", "Für Maschinen und Anlagen.", [
          ["Was muss beim Ausbau eines Industriemotors beachtet werden?", "Die Anlage muss fachgerecht stillgesetzt und gegen Wiedereinschalten gesichert werden. Anschlüsse, Befestigungen, Lasten und Einbaulage müssen dokumentiert werden. Elektrische Arbeiten dürfen nur durch qualifiziertes Fachpersonal erfolgen."],
          ["Welche technischen Daten sind entscheidend?", "Leistung, Spannung, Stromaufnahme, Drehzahl, Frequenz, Baugröße, Schutzart und Befestigungsmaße sind wichtige Auswahlkriterien."],
          ["Kann ein Elektromotor durch ein anderes Modell ersetzt werden?", "Ja, wenn die elektrischen, mechanischen und thermischen Anforderungen erfüllt sind. Auch Steuerung und Anlaufverhalten müssen berücksichtigt werden."],
          ["Was ist bei der Wartung wichtig?", "Lager, Kühlung, elektrische Anschlüsse, Isolation und mögliche Vibrationen sollten regelmäßig geprüft werden."]
        ]],
        traktor: ["Landmaschinen- und Traktormotoren", "Landwirtschaft und schwere Maschinen.", [
          ["Was muss beim Ausbau eines Traktormotors beachtet werden?", "Besonders wichtig sind die sichere Abstützung, die Herstellervorgaben, die Trennung von Leitungen und Anschlüssen sowie die Berücksichtigung der Anbaugeräte und Nebenaggregate."],
          ["Wie wichtig sind Betriebsstunden bei Traktormotoren?", "Sie sind ein wichtiger Anhaltspunkt. Zusätzlich zählen Wartung, Einsatzbedingungen, Belastung und der allgemeine technische Zustand."],
          ["Passt jeder Traktormotor zum gleichen Modell?", "Nein. Selbst innerhalb einer Baureihe können Motorcode, Leistung, Baujahr, Getriebe und Anschlüsse unterschiedlich sein."],
          ["Welche Teile sollte ich vor dem Einbau prüfen?", "Kühlung, Einspritzsystem, Dichtungen, Filter, Schläuche und Nebenaggregate sollten auf Verschleiß und Kompatibilität geprüft werden."]
        ]],
        motorrad: ["Motorrad- und Zweiradmotoren", "Motorrad, Roller und Quad.", [
          ["Was ist beim Ausbau eines Motorradmotors wichtig?", "Die Bauweise unterscheidet sich je nach Modell. Vor dem Ausbau sollten Leitungen, elektrische Anschlüsse, Befestigungen und die Herstellervorgaben dokumentiert werden."],
          ["Welche Angaben benötige ich für einen Ersatzmotor?", "Hersteller, Modell, Baujahr, Hubraum, Motorcode und gegebenenfalls Fahrgestellnummer helfen bei der Zuordnung."],
          ["Kann ein Motor mit gleichem Hubraum verwendet werden?", "Nicht automatisch. Befestigungen, Getriebe, Elektronik, Ansaugung und weitere technische Details müssen ebenfalls übereinstimmen."],
          ["Was sollte ich bei einem gebrauchten Motorradmotor prüfen?", "Achte auf Ölverlust, Geräusche, Kompression, Wartungshistorie und sichtbare Beschädigungen."]
        ]],
        spezial: ["Spezial- und Sondermotoren", "Für besondere Anwendungen und Maschinen.", [
          ["Was ist bei Spezialmotoren besonders wichtig?", "Spezialmotoren können individuelle Bauformen, Anschlüsse und Betriebsbedingungen besitzen. Deshalb müssen technische Daten und Einsatzbereich besonders genau geprüft werden."],
          ["Wie finde ich den richtigen Ersatzmotor?", "Typenschild, Hersteller, Modellnummer, Leistung, Drehzahl und Einbaumaße sind wichtige Ausgangspunkte."],
          ["Kann ein Spezialmotor individuell ersetzt werden?", "In bestimmten Fällen sind alternative Motoren möglich. Die technische Eignung muss jedoch im Einzelfall geprüft werden."],
          ["Welche Unterlagen sollte ich bereithalten?", "Hilfreich sind Datenblätter, Typenschilder, Schaltpläne, Montageunterlagen und technische Zeichnungen."]
        ]],
        austausch: ["Austausch- und generalüberholte Motoren", "Gebraucht, instandgesetzt und überholt.", [
          ["Was ist der Unterschied zwischen gebraucht und generalüberholt?", "Ein gebrauchter Motor wird in seinem vorhandenen Zustand angeboten. Ein generalüberholter Motor wurde nach einem bestimmten Umfang zerlegt, geprüft und instand gesetzt. Welche Arbeiten tatsächlich erfolgt sind, sollte dokumentiert sein."],
          ["Worauf muss ich beim Kauf eines Austauschmotors achten?", "Prüfe Motorcode, Kompatibilität, Zustand, Lieferumfang, Prüfprotokolle sowie Garantie- und Gewährleistungsbedingungen des Verkäufers."],
          ["Welche Teile sind bei einem Austauschmotor enthalten?", "Das ist vom jeweiligen Angebot abhängig. Häufig werden Motoren ohne Anbauteile angeboten. Der genaue Lieferumfang sollte vor dem Kauf geklärt werden."],
          ["Lohnt sich ein generalüberholter Motor?", "Das hängt von Fahrzeug oder Maschine, Kosten, Zustand und Umfang der Instandsetzung ab. Ein nachvollziehbares Prüfprotokoll schafft zusätzliche Transparenz."]
        ]],
        allgemein: ["Allgemein: Kauf und Einbau", "Preise, Sicherheit, Verkäufer und Einbau.", null]
      }
    },

    en: {
      ui: {
        lead: "Choose your engine type and instantly find the right answers on removal, installation and replacement.",
        ph: "Search a question, e.g. engine code …", label: "Search questions", tabs: "Engine types",
        count: "{n} questions", results: "Search results", hits1: "1 answer for “{q}”", hits: "{n} answers for “{q}”",
        none: "No matching question found. Try a different term."
      },
      cats: {
        pkw: ["Car engines", "Everything about car engines, removal and replacement.", [
          ["What do I need to consider when removing a car engine?", "Before removal, the vehicle-specific manufacturer specifications must be checked. This includes safely disconnecting the power supply, properly draining the necessary fluids, and labelling and disconnecting lines, connectors and mountings. The work should be carried out by qualified specialists."],
          ["How do I find the right car engine?", "The engine code, vehicle model, year of manufacture, power output and exact version are decisive. Transmission, emission standard and electronic components must also be taken into account."],
          ["Which parts should be checked when replacing an engine?", "Check in particular the clutch or torque converter, timing belt or timing chain, water pump, seals, hoses and ancillary units. Which parts should be replaced depends on the engine in question."],
          ["Can I install a used car engine?", "Yes, as long as the engine fits the vehicle technically and electronically. Before installation, check its condition, origin, mileage and any available inspection documents."]
        ]],
        lkw: ["Truck and commercial vehicle engines", "Large engines and commercial vehicles.", [
          ["What is important when removing a truck engine?", "With commercial vehicles, weight, lifting equipment, connections, the cooling circuit and vehicle-specific assembly specifications must be taken into account. Removal should be left to qualified specialists."],
          ["Are operating hours more important than kilometres?", "Both figures matter. For commercial vehicles, operating hours give additional information about the actual engine load and the area of use."],
          ["What has to match when replacing a truck engine?", "Engine code, power output, torque, emission standard, control unit, transmission connection and installation dimensions must be checked."],
          ["Which maintenance records should I check?", "Oil changes, filter changes, repair history, service intervals and any available inspection reports are important."]
        ]],
        boot: ["Boat engines", "Outboards, inboards and marine drives.", [
          ["What do I need to consider when removing a boat engine?", "Above all, safely disconnecting all connections, fuel lines, cooling water lines and electrical connections. For marine applications, the manufacturer's specifications for removal and installation must also be followed."],
          ["How can I tell if a boat engine is damaged?", "Corrosion, unusual noises, oil leaks, overheating and conspicuous exhaust emissions can indicate problems. A professional inspection is recommended."],
          ["Why is cooling so important for boat engines?", "Depending on the design, cooling works via different systems. Deposits, corrosion or faults in the cooling circuit can lead to serious engine damage."],
          ["Can I buy a used boat engine?", "Yes. What matters are the year of manufacture, operating hours, service history, condition of the cooling system and compatibility with the boat and drive."]
        ]],
        industrie: ["Industrial and electric motors", "For machines and plants.", [
          ["What must be considered when removing an industrial motor?", "The plant must be shut down properly and secured against being switched back on. Connections, mountings, loads and installation position must be documented. Electrical work may only be carried out by qualified specialists."],
          ["Which technical data are decisive?", "Power, voltage, current consumption, speed, frequency, frame size, degree of protection and mounting dimensions are important selection criteria."],
          ["Can an electric motor be replaced by a different model?", "Yes, if the electrical, mechanical and thermal requirements are met. Control and starting behaviour must also be taken into account."],
          ["What is important for maintenance?", "Bearings, cooling, electrical connections, insulation and possible vibrations should be checked regularly."]
        ]],
        traktor: ["Agricultural and tractor engines", "Agriculture and heavy machinery.", [
          ["What must be considered when removing a tractor engine?", "Particularly important are secure support, the manufacturer's specifications, disconnecting lines and connections, and taking attachments and ancillary units into account."],
          ["How important are operating hours for tractor engines?", "They are an important indicator. Maintenance, operating conditions, load and the general technical condition also count."],
          ["Does every tractor engine fit the same model?", "No. Even within one series, engine code, power output, year of manufacture, transmission and connections can differ."],
          ["Which parts should I check before installation?", "Cooling, injection system, seals, filters, hoses and ancillary units should be checked for wear and compatibility."]
        ]],
        motorrad: ["Motorcycle and two-wheeler engines", "Motorcycle, scooter and quad.", [
          ["What is important when removing a motorcycle engine?", "The design varies from model to model. Before removal, lines, electrical connections, mountings and the manufacturer's specifications should be documented."],
          ["What information do I need for a replacement engine?", "Manufacturer, model, year, displacement, engine code and, if applicable, the chassis number help with identification."],
          ["Can an engine with the same displacement be used?", "Not automatically. Mountings, transmission, electronics, intake and other technical details must also match."],
          ["What should I check on a used motorcycle engine?", "Look out for oil leaks, noises, compression, service history and visible damage."]
        ]],
        spezial: ["Special and custom engines", "For special applications and machines.", [
          ["What is particularly important with special engines?", "Special engines can have individual designs, connections and operating conditions. That is why technical data and area of use must be checked particularly carefully."],
          ["How do I find the right replacement engine?", "Type plate, manufacturer, model number, power output, speed and installation dimensions are important starting points."],
          ["Can a special engine be replaced with an alternative?", "In certain cases alternative engines are possible. However, technical suitability must be checked case by case."],
          ["Which documents should I have ready?", "Data sheets, type plates, wiring diagrams, assembly documents and technical drawings are helpful."]
        ]],
        austausch: ["Exchange and remanufactured engines", "Used, repaired and overhauled.", [
          ["What is the difference between used and remanufactured?", "A used engine is offered in its existing condition. A remanufactured engine has been dismantled, inspected and repaired to a defined scope. Which work was actually carried out should be documented."],
          ["What should I look for when buying an exchange engine?", "Check engine code, compatibility, condition, scope of delivery, inspection reports and the seller's guarantee and warranty terms."],
          ["Which parts are included with an exchange engine?", "That depends on the offer. Engines are often sold without attachments. The exact scope of delivery should be clarified before purchase."],
          ["Is a remanufactured engine worth it?", "That depends on the vehicle or machine, costs, condition and scope of the overhaul. A traceable inspection report provides additional transparency."]
        ]],
        allgemein: ["General: buying and installation", "Prices, safety, sellers and installation.", null]
      }
    },

    fr: {
      ui: {
        lead: "Choisissez votre type de moteur et trouvez tout de suite les réponses sur la dépose, le montage et le remplacement.",
        ph: "Rechercher une question, p. ex. code moteur …", label: "Rechercher dans les questions", tabs: "Types de moteurs",
        count: "{n} questions", results: "Résultats de recherche", hits1: "1 réponse pour « {q} »", hits: "{n} réponses pour « {q} »",
        none: "Aucune question trouvée. Essayez un autre terme."
      },
      cats: {
        pkw: ["Moteurs de voiture", "Tout sur les moteurs automobiles, la dépose et le remplacement.", [
          ["Que dois-je prendre en compte lors de la dépose d'un moteur de voiture ?", "Avant la dépose, il faut vérifier les prescriptions du constructeur propres au véhicule. Cela comprend la coupure sécurisée de l'alimentation électrique, la vidange conforme des fluides nécessaires ainsi que le marquage et le débranchement des conduites, connecteurs et fixations. Les travaux doivent être réalisés par du personnel qualifié."],
          ["Comment trouver le bon moteur de voiture ?", "Le code moteur, le modèle du véhicule, l'année de construction, la puissance et la version exacte sont déterminants. La boîte de vitesses, la norme antipollution et les composants électroniques doivent aussi être pris en compte."],
          ["Quelles pièces faut-il contrôler lors d'un échange de moteur ?", "Contrôlez en particulier l'embrayage ou le convertisseur, la courroie ou la chaîne de distribution, la pompe à eau, les joints, les durites et les accessoires. Les pièces à remplacer dépendent du moteur concerné."],
          ["Puis-je monter un moteur de voiture d'occasion ?", "Oui, à condition que le moteur soit techniquement et électroniquement compatible avec le véhicule. Avant le montage, il faut vérifier l'état, la provenance, le kilométrage et les éventuels rapports de contrôle."]
        ]],
        lkw: ["Moteurs de camion et d'utilitaire", "Gros moteurs et véhicules utilitaires.", [
          ["Qu'est-ce qui est important lors de la dépose d'un moteur de camion ?", "Pour les véhicules utilitaires, il faut tenir compte notamment du poids, des engins de levage, des raccordements, du circuit de refroidissement et des prescriptions de montage propres au véhicule. La dépose doit être confiée à des professionnels qualifiés."],
          ["Les heures de fonctionnement sont-elles plus importantes que les kilomètres ?", "Les deux indications sont importantes. Pour les véhicules utilitaires, les heures de fonctionnement renseignent en plus sur la sollicitation réelle du moteur et son domaine d'utilisation."],
          ["Que faut-il vérifier lors du remplacement d'un moteur de camion ?", "Le code moteur, la puissance, le couple, la norme antipollution, la commande, le raccordement à la boîte de vitesses et les dimensions de montage doivent être vérifiés."],
          ["Quels justificatifs d'entretien dois-je vérifier ?", "Les vidanges, les changements de filtres, l'historique des réparations, les intervalles d'entretien et les éventuels rapports de contrôle sont importants."]
        ]],
        boot: ["Moteurs de bateau", "Hors-bord, in-bord et propulsions marines.", [
          ["Que dois-je prendre en compte lors de la dépose d'un moteur de bateau ?", "Avant tout le débranchement sécurisé de tous les raccordements, conduites de carburant, conduites d'eau de refroidissement et connexions électriques. Pour les applications marines, il faut en plus respecter les prescriptions du constructeur pour la dépose et le montage."],
          ["Comment reconnaître un moteur de bateau endommagé ?", "Corrosion, bruits inhabituels, fuites d'huile, surchauffe et fumées d'échappement anormales peuvent indiquer des problèmes. Un contrôle par un professionnel est recommandé."],
          ["Pourquoi le refroidissement est-il si important pour les moteurs de bateau ?", "Selon la conception, le refroidissement s'effectue par différents systèmes. Des dépôts, de la corrosion ou des défauts dans le circuit de refroidissement peuvent provoquer de graves dommages au moteur."],
          ["Puis-je acheter un moteur de bateau d'occasion ?", "Oui. L'année de construction, les heures de fonctionnement, l'historique d'entretien, l'état du système de refroidissement et la compatibilité avec le bateau et la propulsion sont importants."]
        ]],
        industrie: ["Moteurs industriels et électriques", "Pour machines et installations.", [
          ["Que faut-il prendre en compte lors de la dépose d'un moteur industriel ?", "L'installation doit être mise à l'arrêt dans les règles et protégée contre toute remise en marche. Les raccordements, fixations, charges et la position de montage doivent être documentés. Les travaux électriques ne doivent être effectués que par du personnel qualifié."],
          ["Quelles caractéristiques techniques sont déterminantes ?", "Puissance, tension, courant absorbé, vitesse de rotation, fréquence, taille, indice de protection et dimensions de fixation sont des critères de choix importants."],
          ["Un moteur électrique peut-il être remplacé par un autre modèle ?", "Oui, si les exigences électriques, mécaniques et thermiques sont remplies. La commande et le comportement au démarrage doivent aussi être pris en compte."],
          ["Qu'est-ce qui est important pour l'entretien ?", "Les roulements, le refroidissement, les connexions électriques, l'isolation et d'éventuelles vibrations doivent être contrôlés régulièrement."]
        ]],
        traktor: ["Moteurs de tracteur et de machine agricole", "Agriculture et machines lourdes.", [
          ["Que faut-il prendre en compte lors de la dépose d'un moteur de tracteur ?", "Sont particulièrement importants le calage sécurisé, les prescriptions du constructeur, le débranchement des conduites et raccordements ainsi que la prise en compte des outils attelés et des accessoires."],
          ["Quelle est l'importance des heures de fonctionnement pour un moteur de tracteur ?", "Elles constituent un repère important. L'entretien, les conditions d'utilisation, la charge et l'état technique général comptent également."],
          ["Tout moteur de tracteur convient-il au même modèle ?", "Non. Même au sein d'une même série, le code moteur, la puissance, l'année de construction, la boîte de vitesses et les raccordements peuvent différer."],
          ["Quelles pièces dois-je contrôler avant le montage ?", "Le refroidissement, le système d'injection, les joints, les filtres, les durites et les accessoires doivent être contrôlés quant à l'usure et à la compatibilité."]
        ]],
        motorrad: ["Moteurs de moto et de deux-roues", "Moto, scooter et quad.", [
          ["Qu'est-ce qui est important lors de la dépose d'un moteur de moto ?", "La construction diffère selon le modèle. Avant la dépose, les conduites, connexions électriques, fixations et prescriptions du constructeur doivent être documentées."],
          ["De quelles informations ai-je besoin pour un moteur de remplacement ?", "Le constructeur, le modèle, l'année, la cylindrée, le code moteur et, le cas échéant, le numéro de châssis aident à l'identification."],
          ["Peut-on utiliser un moteur de même cylindrée ?", "Pas automatiquement. Les fixations, la boîte de vitesses, l'électronique, l'admission et d'autres détails techniques doivent également correspondre."],
          ["Que dois-je vérifier sur un moteur de moto d'occasion ?", "Faites attention aux fuites d'huile, aux bruits, à la compression, à l'historique d'entretien et aux dommages visibles."]
        ]],
        spezial: ["Moteurs spéciaux", "Pour applications et machines particulières.", [
          ["Qu'est-ce qui est particulièrement important pour les moteurs spéciaux ?", "Les moteurs spéciaux peuvent avoir des formes de construction, des raccordements et des conditions de fonctionnement individuels. C'est pourquoi les caractéristiques techniques et le domaine d'utilisation doivent être vérifiés avec un soin particulier."],
          ["Comment trouver le bon moteur de remplacement ?", "La plaque signalétique, le constructeur, la référence du modèle, la puissance, la vitesse de rotation et les dimensions de montage sont des points de départ importants."],
          ["Un moteur spécial peut-il être remplacé par une alternative ?", "Dans certains cas, des moteurs alternatifs sont possibles. L'aptitude technique doit toutefois être vérifiée au cas par cas."],
          ["Quels documents dois-je avoir à disposition ?", "Les fiches techniques, plaques signalétiques, schémas électriques, documents de montage et plans techniques sont utiles."]
        ]],
        austausch: ["Moteurs d'échange et reconditionnés", "Occasion, remis en état et révisés.", [
          ["Quelle est la différence entre occasion et reconditionné ?", "Un moteur d'occasion est proposé dans son état actuel. Un moteur reconditionné a été démonté, contrôlé et remis en état selon un périmètre défini. Les travaux réellement effectués devraient être documentés."],
          ["À quoi dois-je faire attention lors de l'achat d'un moteur d'échange ?", "Vérifiez le code moteur, la compatibilité, l'état, le contenu de la livraison, les rapports de contrôle ainsi que les conditions de garantie du vendeur."],
          ["Quelles pièces sont incluses avec un moteur d'échange ?", "Cela dépend de l'offre. Les moteurs sont souvent proposés sans accessoires. Le contenu exact de la livraison doit être clarifié avant l'achat."],
          ["Un moteur reconditionné vaut-il le coup ?", "Cela dépend du véhicule ou de la machine, des coûts, de l'état et de l'étendue de la remise en état. Un rapport de contrôle traçable apporte une transparence supplémentaire."]
        ]],
        allgemein: ["Général : achat et montage", "Prix, sécurité, vendeurs et montage.", null]
      }
    },

    tr: {
      ui: {
        lead: "Motor türünü seç ve sökme, takma ve değiştirme hakkında doğru cevapları hemen bul.",
        ph: "Soru ara, ör. motor kodu …", label: "Sorularda ara", tabs: "Motor türleri",
        count: "{n} soru", results: "Arama sonuçları", hits1: "„{q}“ için 1 cevap", hits: "„{q}“ için {n} cevap",
        none: "Uygun soru bulunamadı. Başka bir terim dene."
      },
      cats: {
        pkw: ["Otomobil motorları", "Otomobil motorları, sökme ve değiştirme hakkında her şey.", [
          ["Bir otomobil motorunu sökerken nelere dikkat etmeliyim?", "Sökmeden önce araca özel üretici talimatları kontrol edilmelidir. Buna elektrik bağlantısının güvenli şekilde kesilmesi, gerekli sıvıların usulüne uygun boşaltılması ve hatların, soket bağlantılarının ve bağlantı elemanlarının işaretlenip ayrılması dahildir. İşler kalifiye uzman personel tarafından yapılmalıdır."],
          ["Doğru otomobil motorunu nasıl bulurum?", "Belirleyici olan motor kodu, araç modeli, üretim yılı, güç ve tam versiyondur. Şanzıman, emisyon normu ve elektronik bileşenler de dikkate alınmalıdır."],
          ["Motor değişiminde hangi parçalar kontrol edilmelidir?", "Özellikle debriyajı veya tork konvertörünü, triger kayışını veya zincirini, su pompasını, contaları, hortumları ve yardımcı üniteleri kontrol et. Hangi parçaların yenilenmesi gerektiği ilgili motora bağlıdır."],
          ["İkinci el bir otomobil motoru takabilir miyim?", "Evet, motor araca teknik ve elektronik olarak uyuyorsa. Takmadan önce durumu, kaynağı, kilometresi ve mevcut test belgeleri kontrol edilmelidir."]
        ]],
        lkw: ["Kamyon ve ticari araç motorları", "Büyük motorlar ve ticari araçlar.", [
          ["Bir kamyon motorunu sökerken neler önemlidir?", "Ticari araçlarda özellikle ağırlık, kaldırma ekipmanları, bağlantılar, soğutma devresi ve araca özel montaj talimatları dikkate alınmalıdır. Sökme işlemi kalifiye uzmanlara bırakılmalıdır."],
          ["Çalışma saatleri kilometreden daha mı önemli?", "Her iki bilgi de önemlidir. Ticari araçlarda çalışma saatleri, motorun gerçek yükü ve kullanım alanı hakkında ek bilgi verir."],
          ["Kamyon motoru değiştirilirken neyin uyması gerekir?", "Motor kodu, güç, tork, emisyon normu, kontrol ünitesi, şanzıman bağlantısı ve montaj ölçüleri kontrol edilmelidir."],
          ["Hangi bakım kayıtlarını kontrol etmeliyim?", "Yağ değişimleri, filtre değişimleri, onarım geçmişi, bakım aralıkları ve varsa test raporları önemlidir."]
        ]],
        boot: ["Tekne motorları", "Dıştan takma, içten takma ve deniz tahrikleri.", [
          ["Bir tekne motorunu sökerken nelere dikkat etmeliyim?", "Her şeyden önce tüm bağlantıların, yakıt hatlarının, soğutma suyu hatlarının ve elektrik bağlantılarının güvenli şekilde ayrılmasına. Deniz uygulamalarında ayrıca sökme ve montaj için üretici talimatlarına uyulmalıdır."],
          ["Hasarlı bir tekne motorunu nasıl anlarım?", "Korozyon, alışılmadık sesler, yağ kaçağı, aşırı ısınma ve dikkat çekici egzoz dumanı sorunlara işaret edebilir. Uzman bir kontrol önerilir."],
          ["Tekne motorlarında soğutma neden bu kadar önemli?", "Yapıya bağlı olarak soğutma farklı sistemlerle sağlanır. Soğutma devresindeki tortular, korozyon veya arızalar ciddi motor hasarlarına yol açabilir."],
          ["İkinci el tekne motoru alabilir miyim?", "Evet. Önemli olan üretim yılı, çalışma saatleri, bakım geçmişi, soğutma sisteminin durumu ve tekne ile tahrik sistemine uyumluluktur."]
        ]],
        industrie: ["Endüstriyel ve elektrik motorları", "Makineler ve tesisler için.", [
          ["Bir endüstriyel motoru sökerken nelere dikkat edilmelidir?", "Tesis usulüne uygun şekilde durdurulmalı ve yeniden çalıştırılmaya karşı emniyete alınmalıdır. Bağlantılar, bağlantı elemanları, yükler ve montaj konumu belgelenmelidir. Elektrik işleri yalnızca kalifiye uzman personel tarafından yapılabilir."],
          ["Hangi teknik veriler belirleyicidir?", "Güç, gerilim, akım tüketimi, devir sayısı, frekans, gövde boyutu, koruma sınıfı ve bağlantı ölçüleri önemli seçim kriterleridir."],
          ["Bir elektrik motoru başka bir modelle değiştirilebilir mi?", "Evet, elektriksel, mekanik ve termal gereksinimler karşılanıyorsa. Kontrol sistemi ve kalkış davranışı da dikkate alınmalıdır."],
          ["Bakımda neler önemlidir?", "Rulmanlar, soğutma, elektrik bağlantıları, yalıtım ve olası titreşimler düzenli olarak kontrol edilmelidir."]
        ]],
        traktor: ["Tarım makinesi ve traktör motorları", "Tarım ve ağır makineler.", [
          ["Bir traktör motorunu sökerken nelere dikkat edilmelidir?", "Özellikle önemli olan güvenli destekleme, üretici talimatları, hatların ve bağlantıların ayrılması ile ek ekipmanların ve yardımcı ünitelerin dikkate alınmasıdır."],
          ["Traktör motorlarında çalışma saatleri ne kadar önemli?", "Önemli bir referans noktasıdır. Bunun yanında bakım, kullanım koşulları, yük ve genel teknik durum da önemlidir."],
          ["Her traktör motoru aynı modele uyar mı?", "Hayır. Aynı seri içinde bile motor kodu, güç, üretim yılı, şanzıman ve bağlantılar farklı olabilir."],
          ["Takmadan önce hangi parçaları kontrol etmeliyim?", "Soğutma, enjeksiyon sistemi, contalar, filtreler, hortumlar ve yardımcı üniteler aşınma ve uyumluluk açısından kontrol edilmelidir."]
        ]],
        motorrad: ["Motosiklet ve iki tekerlekli araç motorları", "Motosiklet, scooter ve ATV.", [
          ["Bir motosiklet motorunu sökerken neler önemlidir?", "Yapı modele göre farklılık gösterir. Sökmeden önce hatlar, elektrik bağlantıları, bağlantı elemanları ve üretici talimatları belgelenmelidir."],
          ["Yedek motor için hangi bilgilere ihtiyacım var?", "Üretici, model, üretim yılı, silindir hacmi, motor kodu ve gerekirse şasi numarası eşleştirmede yardımcı olur."],
          ["Aynı silindir hacmine sahip bir motor kullanılabilir mi?", "Otomatik olarak hayır. Bağlantı elemanları, şanzıman, elektronik, emme sistemi ve diğer teknik detaylar da uyuşmalıdır."],
          ["İkinci el bir motosiklet motorunda neleri kontrol etmeliyim?", "Yağ kaçağına, seslere, kompresyona, bakım geçmişine ve görünür hasarlara dikkat et."]
        ]],
        spezial: ["Özel motorlar", "Özel uygulamalar ve makineler için.", [
          ["Özel motorlarda özellikle ne önemlidir?", "Özel motorlar kendine özgü yapı biçimlerine, bağlantılara ve çalışma koşullarına sahip olabilir. Bu nedenle teknik veriler ve kullanım alanı özellikle dikkatli kontrol edilmelidir."],
          ["Doğru yedek motoru nasıl bulurum?", "Tip etiketi, üretici, model numarası, güç, devir sayısı ve montaj ölçüleri önemli başlangıç noktalarıdır."],
          ["Özel bir motor alternatif bir motorla değiştirilebilir mi?", "Bazı durumlarda alternatif motorlar mümkündür. Ancak teknik uygunluk her durumda ayrı ayrı kontrol edilmelidir."],
          ["Hangi belgeleri hazır bulundurmalıyım?", "Veri sayfaları, tip etiketleri, devre şemaları, montaj belgeleri ve teknik çizimler faydalıdır."]
        ]],
        austausch: ["Değişim ve revizyonlu motorlar", "İkinci el, onarılmış ve revizyonlu.", [
          ["İkinci el ile revizyonlu arasındaki fark nedir?", "İkinci el bir motor mevcut durumuyla sunulur. Revizyonlu bir motor ise belirli bir kapsamda sökülmüş, kontrol edilmiş ve onarılmıştır. Gerçekte hangi işlerin yapıldığı belgelenmiş olmalıdır."],
          ["Değişim motoru alırken nelere dikkat etmeliyim?", "Motor kodunu, uyumluluğu, durumu, teslimat kapsamını, test raporlarını ve satıcının garanti koşullarını kontrol et."],
          ["Değişim motoruna hangi parçalar dahildir?", "Bu, ilgili teklife bağlıdır. Motorlar genellikle ek parçalar olmadan sunulur. Tam teslimat kapsamı satın almadan önce netleştirilmelidir."],
          ["Revizyonlu bir motor değer mi?", "Bu; araca veya makineye, maliyetlere, duruma ve revizyonun kapsamına bağlıdır. İzlenebilir bir test raporu ek şeffaflık sağlar."]
        ]],
        allgemein: ["Genel: satın alma ve montaj", "Fiyatlar, güvenlik, satıcılar ve montaj.", null]
      }
    }
  };

  /* ── Hilfen ── */
  function lang() {
    var l = "de";
    try { if (window.T27 && typeof window.T27.lang === "function") l = window.T27.lang(); } catch (e) {}
    return DATA[l] ? l : "de";
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function fill(t, v) { return t.replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; }); }
  function mark(text, q) {
    if (!q) return esc(text);
    var i = norm(text).indexOf(norm(q));
    if (i < 0) return esc(text);
    return esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length));
  }
  function generalQA() {
    var T = window.T27;
    return GENERAL_KEYS.map(function (n) {
      var de = GENERAL_DE[n];
      var q = T ? T("idx.faq.q" + n, null, de[0]) : de[0];
      var a = T ? T("idx.faq.a" + n, null, de[1]) : de[1];
      if (!q || q === "idx.faq.q" + n) q = de[0];
      if (!a || a === "idx.faq.a" + n) a = de[1];
      return [q, a];
    });
  }
  function cat(id) {
    var c = DATA[lang()].cats[id];
    return { id: id, name: c[0], desc: c[1], qa: c[2] || generalQA() };
  }

  /* ── Zustand ── */
  var root, input, tabsEl, panel, leadEl;
  var active = "pkw";

  function qHTML(q, a, label, term, open) {
    return '<details class="mfaq-q"' + (open ? " open" : "") + '><summary><span>' +
      (label ? "<small>" + esc(label) + "</small>" : "") + mark(q, term) +
      '</span></summary><p>' + mark(a, term) + "</p></details>";
  }

  function buildShell() {
    root.innerHTML =
      '<div class="mfaq-search">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
        '<input type="search" id="mfaq-input" autocomplete="off">' +
      "</div>" +
      '<div class="mfaq-tabs" role="tablist"></div>' +
      '<div class="mfaq-panel" id="mfaq-panel" role="tabpanel" aria-live="polite"></div>';
    input = root.querySelector("#mfaq-input");
    tabsEl = root.querySelector(".mfaq-tabs");
    panel = root.querySelector("#mfaq-panel");

    input.addEventListener("input", function () {
      var t = input.value.trim();
      if (t.length >= 2) showSearch(t); else showCat(active, false);
    });
    tabsEl.addEventListener("click", function (e) {
      var b = e.target.closest(".mfaq-tab");
      if (!b) return;
      input.value = "";
      showCat(b.getAttribute("data-id"), true);
      try { history.replaceState(null, "", "#faq-" + b.getAttribute("data-id")); } catch (err) {}
    });
    tabsEl.addEventListener("keydown", function (e) {
      var keys = ["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"];
      if (keys.indexOf(e.key) < 0) return;
      var tabs = Array.prototype.slice.call(tabsEl.querySelectorAll(".mfaq-tab"));
      var i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      var step = (e.key === "ArrowDown" || e.key === "ArrowRight") ? 1 : -1;
      var next = tabs[(i + step + tabs.length) % tabs.length];
      next.focus();
      input.value = "";
      showCat(next.getAttribute("data-id"), false);
      e.preventDefault();
    });
    texts();
  }

  function texts() {
    var U = DATA[lang()].ui;
    if (leadEl) leadEl.textContent = U.lead;
    input.setAttribute("placeholder", U.ph);
    input.setAttribute("aria-label", U.label);
    tabsEl.setAttribute("aria-label", U.tabs);
    tabsEl.innerHTML = ORDER.map(function (id) {
      var c = cat(id);
      return '<button type="button" class="mfaq-tab" role="tab" id="mfaq-tab-' + id + '" data-id="' + id +
        '" aria-controls="mfaq-panel" aria-selected="false" tabindex="-1">' +
        '<span class="mfaq-ic"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[id] + "</svg></span>" +
        "<span><b>" + esc(c.name) + "</b><small>" + esc(fill(U.count, { n: c.qa.length })) + "</small></span></button>";
    }).join("");
  }

  function select(id) {
    tabsEl.querySelectorAll(".mfaq-tab").forEach(function (t) {
      var on = t.getAttribute("data-id") === id;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.setAttribute("tabindex", on || (!id && t === tabsEl.firstChild) ? "0" : "-1");
    });
  }

  function showCat(id, scroll) {
    if (ORDER.indexOf(id) < 0) id = "pkw";
    active = id;
    var c = cat(id);
    select(id);
    panel.setAttribute("aria-labelledby", "mfaq-tab-" + id);
    panel.innerHTML = '<div class="mfaq-head"><h3>' + esc(c.name) + "</h3><p>" + esc(c.desc) + "</p></div>" +
      c.qa.map(function (x, i) { return qHTML(x[0], x[1], "", "", i === 0); }).join("");
    if (scroll && window.matchMedia("(max-width:900px)").matches) {
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function showSearch(term) {
    var U = DATA[lang()].ui, t = norm(term), hits = [];
    select(null);
    panel.removeAttribute("aria-labelledby");
    ORDER.forEach(function (id) {
      var c = cat(id);
      c.qa.forEach(function (x) {
        if (norm(x[0]).indexOf(t) > -1 || norm(x[1]).indexOf(t) > -1 || norm(c.name).indexOf(t) > -1) hits.push([x[0], x[1], c.name]);
      });
    });
    var info = hits.length === 1 ? fill(U.hits1, { q: term }) : fill(U.hits, { n: hits.length, q: term });
    panel.innerHTML = '<div class="mfaq-head"><h3>' + esc(U.results) + "</h3><p>" + esc(info) + "</p></div>" +
      (hits.length
        ? hits.map(function (h) { return qHTML(h[0], h[1], h[2], term, hits.length <= 3); }).join("")
        : '<p class="mfaq-none">' + esc(U.none) + "</p>");
  }

  function refresh() {
    if (!root || !input) return;
    texts();
    var t = input.value.trim();
    if (t.length >= 2) showSearch(t); else showCat(active, false);
  }

  function start() {
    root = document.getElementById("mfaq");
    if (!root) return;
    leadEl = document.getElementById("mfaq-lead");
    var h = (location.hash || "").replace("#faq-", "");
    if (ORDER.indexOf(h) > -1) active = h;
    buildShell();
    showCat(active, false);
    if (ORDER.indexOf(h) > -1) {
      var sec = document.getElementById("faq");
      if (sec) setTimeout(function () { sec.scrollIntoView(); }, 60);
    }
    document.addEventListener("t27:changed", refresh);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
