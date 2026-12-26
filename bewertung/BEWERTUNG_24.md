# Bewertung 24: unabhängige Prüfung mit neuen Branchen, Bild und Bedienung (26.12.2026)

**Geprüfter Stand:** `index.html`, md5 `3f7845c75e705b417448dbad7ed08dbd`, Commit `3541d2710`, während der Prüfung unverändert.

**Verfahren:** Raster und Skala wie Bewertung 23 (9 = kaum Mängel, 7 = solide, 5 = durchschnittlich). 8 Templates, alle Branchen neu gegenüber Bewertung 23. 16 ganzseitige Bilder mit `tools/bilder.js` (390 und 1280 px, Kopie außerhalb des Projekts), alle angesehen. **Anders als in Bewertung 23 wurde der Export auch bedient** (Playwright, Chromium): alle Menü- und Kopfknöpfe, Anfrage, Termin, Shop, Admin, Breiten von 320 bis 1280 px.

**Die Noten sind deshalb nur begrenzt mit Bewertung 23 vergleichbar.** Andere Branchen und zusätzlich geprüfte Bedienung drücken den Schnitt. Er belegt keinen Rückschritt.

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt |
|---|---|---|---|---|---|
| hotel-pension_glas | 5 | 6 | 6 | 6 | 5,75 |
| tierarzt_minimal | 6 | 8 | 7 | 6 | 6,75 |
| baeckerei_bold | 5 | 6 | 6 | 7 | 6,00 |
| rechtsanwalt_klassisch | 6 | 6 | 7 | 7 | 6,50 |
| saas-startup_bold | 7 | 7 | 7 | 7 | **7,00** |
| buchhandlung_klassisch | 5 | 6 | 5 | 5 | **5,25** |
| musikschule_minimal | 5 | 6 | 6 | 6 | 5,75 |
| umzug-transport_glas | 6 | 6 | 7 | 6 | 6,25 |
| **Durchschnitt** | **5,63** | **6,38** | **6,38** | **6,25** | **6,16** |

**Gesamtnote 6,16.** Der Grundaufbau ist ordentlich, die einfachen Abläufe funktionieren. Es fehlen passende Bilder, geprüfte Eingaben, ein brauchbares Tablet-Layout und richtige Knopfziele.

## Die 10 wichtigsten Mängel

1. **Hauptknopf der Navigation liegt auf Tablets außerhalb des Bildes (alle 8).** Abgeschnitten ab 710 px bis je nach Template 800 px (SaaS) bis 1040 px (Buchhandlung).
   - *Nachstellen:* `rechtsanwalt:klassisch` exportieren, Fenster 768 px breit. Leiste endet bei 748 px, Knopf „Erstberatung anfragen“ liegt bei 881 bis 1007 px, die Telefonnummer ist angeschnitten.
   - *Lösung:* Menü-Symbol bis rund 1050 px zeigen oder auf tatsächlichen Platz prüfen.
2. **Anfrageformulare prüfen Datum, Uhrzeit und Zahlen nicht (alle 7 mit Anfrageformular).** Die Bestätigung kommt trotzdem.
   - *Nachstellen:* Hotel, Anreise 05.01.2020, Abreise 01.01.2019, Telefon „abc“, absenden: „Danke! Ihre Anfrage A3001 ist eingegangen.“ Ebenso Bäckerei mit Abholung 05.01.2020 um 03:00 Uhr, Buchhandlung mit −5 Personen, SaaS mit Teamgröße −3, Musikschule mit Alter −4.
   - *Lösung:* Vergangenheit und negative Zahlen ablehnen, Abreise nach Anreise, Abholzeit gegen Öffnungszeiten und Vorlauf („bis 17 Uhr am Vortag“) prüfen.
3. **Knöpfe und Menüpunkte führen an falsche Stellen** (D13 aus dem E2E-Durchspiel 3 weiter offen).
   - *Nachstellen:* Buchhandlung am Handy, Hauptknopf „Bücher entdecken“: springt an allen Büchern vorbei zum Werbeband am Seitenende (6095 von 6939 px). Der Knopf dort springt auf sich selbst.
   - Menü „Bücher“ und „Über uns“ (Buchhandlung), „Backstube“ (Bäckerei) und „Umgebung“ (Hotel) führen nur an den Seitenanfang. „Angebot“ (Umzug) führt zu den Leistungen statt zum Formular. „Kontakt“ führt immer zum Formular, nie zu Adresse und Öffnungszeiten.
   - *Lösung:* festes Ziel je Knopf statt Wortsuche.
4. **Keine Fotos, dazu falsche oder beliebige Icons (alle 8).** Größter Design-Mangel.
   - *Nachstellen:* Bilder ansehen. Kinderbuch „Mira und der Mondfuchs“ zeigt ein **T-Shirt**, alle anderen Bücher und alle Hotelzimmer denselben **Paketwürfel**. Brot zeigt Messer und Gabel, Brezel und Croissant eine Torte. „Berichte“ (SaaS) und „Möbelmontage“ zeigen eine Ortsnadel, Vertragsrecht ein Herz. Umzugskartons sehen wie Geschenke aus, die Katze beim Tierarzt verschwindet im Hintergrund.
5. **Anruf-Knopf verdeckt am Handy den Datenschutz-Link.** Betrifft Hotel, Tierarzt, Musikschule, Umzug (dreispaltiger Fuß).
   - *Nachstellen:* `hotel-pension:glas`, 390 × 844, ganz nach unten scrollen. „Datenschutz“ ist gar nicht, „Impressum“ fast nicht antippbar. Weiter scrollen geht nicht.
   - *Lösung:* unten Platz in Höhe des Knopfs lassen. Klein, aber rechtlich heikel.
6. **Admin am Handy umständlich, „Website bearbeiten“ nicht kundentauglich.**
   - *Nachstellen:* Tierarzt, Termin buchen, `#admin` bei 390 px: „Bestätigen“ beginnt bei 500 px, also außerhalb des Bildes und ohne Hinweis auf seitliches Wischen. Unter „Angebot“ sind Namen abgeschnitten („Dinkelvollko“).
   - „Website bearbeiten“ zeigt Programmnamen als Feldnamen (`button1`, `unter`, `motiv`) und verlangt Listen mit `;` und `|`. Das Datei-Feld ragt aus dem Kasten. Anfragen zeigen das Datum als „2027-03-10“.
7. **„Änderung per Prompt“ versteht alltägliche Wünsche nicht** (lokales Regelwerk, die echte KI wurde nicht geprüft).
   - *Nachstellen:* Bäckerei-Admin: „Ändere die Öffnungszeiten am Samstag auf 7 bis 12 Uhr“, „Ändere die Telefonnummer auf 0931 123456“, „Setze den Preis vom Landbrot auf 5,20 €“. Dreimal: „Das habe ich nicht verstanden.“ Farbe ändern klappt.
8. **Musikschule: zwei konkurrierende Formulare und ein Samstag, den es nicht gibt.**
   - *Nachstellen:* „Probestunde anfragen“ und „Termin für die Probestunde“ stehen direkt untereinander, beide fragen Name und E-Mail ab. Alle Hauptknöpfe führen zur Anfrage, nicht zur Buchung. Samstag 13.03.2027 wählen: „keine Termine möglich (möglich: Mo … Fr, **Sa** …)“, obwohl samstags 10–14 Uhr geöffnet ist. D1 wurde hier nur durch Ausblenden gelöst. Schlagzeug wird angeboten, eine Lehrkraft dafür fehlt.
9. **Texte und Preise laufen über oder brechen schlecht um.**
   - *Nachstellen:* Buchhandlung bei 390 px: „Naturbeobachtungen“ ragt über den Kartenrand, bei 320 px mehrere Texte und „In den Warenkorb“. Firmenname abgeschnitten („Buchhandlung Leseze…“). SaaS bei 320 und 360 px: „ab 24 € pro Nutzer/Monat“ ragt 49 bzw. 9 px hinaus.
   - Desktop: „PROJEKTE PLA-/NEN STATT TA-/BELLEN PFLEGEN“, „69 € im / Monat“ und „12 € pro / Nutzer/Monat“ in Riesenschrift.
10. **Inhaltliche Fehler.**
    - Bäckerei endet mit „Ein Tisch wartet auf dich“ (D26 weiter offen).
    - Kanzlei: „**ab** 190 €“ neben „Gesetzliche Obergrenze beachtet“. 190 € netto ist nach § 34 RVG die Obergrenze für die Verbraucher-Erstberatung, „ab“ ist also falsch (rechtlich gegenprüfen). „Rechtsgebiet“ ist ein freies Textfeld statt einer Auswahl.
    - SaaS: „Zeigen wir Ihnen in einer Demo.“ ist kein vollständiger Satz.
    - Umzug: Im Admin steht die Anfrageart klein als „umzug“.
    - Hotel: Preise doppelt (Zimmerkarten und „Orientierung pro Nacht“).

**Weitere, kleinere Mängel:**
- Leeres Formular: Meldung „Bitte ‚Name‘ ausfüllen“ steht unter dem Knopf, das Feld liegt 433 px oberhalb des Bildes. Kein Sprung dorthin, keine Markierung.
- Datenschutz-Kästchen am Handy nur 9 × 13 px (Beschriftung ist mit antippbar).
- Preis −3 im Admin wird ohne Meldung angenommen, der Preis verschwindet von der Seite.
- Klick auf den leeren Warenkorb springt an eine leere Stelle.
- Karfreitag und Ostermontag 2027 sind buchbar (D20 weiter offen).
- Kategorien auf dunklem Grund mit wenig Kontrast (Hotel rund 3,3:1, Bäckerei rund 3,8:1, berechnet, nötig 4,5:1).
- Lücken im Desktop-Formular bei Bäckerei, SaaS, Musikschule, Umzug. Keine Meta-Beschreibung im Export.
- Tierarzt: Der Warnhinweis bei Atemnot steht unter dem Buchungsknopf in kleiner grauer Schrift, ohne Telefonlink.

## Was funktioniert

- Kein JavaScript-Fehler, keine externen Abrufe, Export 156 bis 162 KB.
- Termin (Tierarzt, Musikschule): bucht, sperrt die Zeit, hält beim Tierarzt die Öffnungszeiten samstags ein (D1 dort behoben). Bestätigen, Absagen und Tag sperren klappen.
- Anfrage: Pflichtfelder, E-Mail und Datenschutz werden geprüft, die Anfrage kommt im Admin an.
- Shop: Menge, Summe, Bestellung und Anzeige im Admin stimmen.
- Beste Seite ist SaaS: Das Motiv passt zum Produkt, die Tarife sind klar.

## Ist 9/10 erreichbar?

**Mit dem jetzigen Ansatz nein.**
- Nach Behebung von Nr. 1 bis 3 und 5 bis 10 halte ich rund **7,3 bis 7,7** für realistisch (Schätzung). Das sind überwiegend kleine Änderungen.
- Mit guten, lizenzierten Fotos je Branche und eigenen Icons rund **8 bis 8,5** (Schätzung).
- **9** verlangt zusätzlich eigenständigere Layouts je Branche (heute überall dieselbe Abfolge, derselbe Schluss-Aufruf mit Kreis, Initialen statt Personen) sowie echten Versand und Speicherung auf einem Server. Die Seite verspricht heute „Bestätigung folgt per E-Mail“, es wird aber keine verschickt.

**Reihenfolge:** 1, 5, 3, 2 (Fehler, die Kunden sofort merken), dann 9, 10, 8, dann 6 und 7, parallel die Fotofrage (4) klären.

## Nicht geprüft

Echte Geräte, Safari, Firefox, echte KI, E-Mail, Zahlung, Server, Social-Video, Foto-Upload, Studio und Editor. Bedienung nur im jeweils genannten Stil. „mm/dd/yyyy“ und „Choose File“ kommen vom Prüfbrowser und wurden nicht gewertet, ebenso die Ersatz-Serife bei „minimal“.
