# Bewertung 27: unabhängige Prüfung mit acht anderen Branchen und Nachprüfung von Bewertung 26 (26.12.2026)

**Geprüfter Stand:** `index.html` aus Commit `c51aeaf44`, md5 `1c979a1fbbd1bb96b70fb842ed5dd9db`, geprüft als eingefrorene Kopie. Während der Prüfung wurde `index.html` im Arbeitsordner von anderer Seite geändert (nicht committet, u. a. Editor-Eingabe). Dieser neuere Stand ist **nicht** bewertet.

**Verfahren:** Raster wie Bewertung 26 (9 = kaum Mängel, 7 = solide, 5 = durchschnittlich).
- Acht Branchen, die in den Bewertungen 24 bis 26 nicht vorkamen, je zwei pro Stil. In älteren Bewertungen kommen sie teilweise vor.
- Export über `http://tc.test/` mit Playwright/Chromium, Titelfotos geladen. Alle Seiten bei 1280 und 390 px ganz angesehen, bei 320 und 360 px die Kopfbereiche. Maße bei 320 bis 430 px.
- Bedient: alle Menü- und Kopfknöpfe, alle Formulare der acht Seiten, Warenkorb, Admin, Studio, Wunsch-Assistent.
- 88 Prompt-Wünsche übernommen, die Kundenseite danach **neu geladen und abgelesen**, nicht nur der gespeicherte Datensatz.

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt |
|---|---|---|---|---|---|
| restaurant_klassisch | 7 | 5 | 6 | 6 | 6,00 |
| zahnarzt_klassisch | 7 | 6 | 6 | 6 | 6,25 |
| online-shop-mode_bold | 6 | 4 | 6 | 5 | **5,25** |
| elektriker_bold | 7 | 6 | 6 | 7 | **6,50** |
| yoga-studio_minimal | 7 | 5 | 6 | 6 | 6,00 |
| fotograf_minimal | 5 | 6 | 6 | 6 | 5,75 |
| friseur_glas | 7 | 6 | 7 | 6 | **6,50** |
| mietwagen_glas | 7 | 5 | 6 | 6 | 6,00 |
| **Durchschnitt** | **6,63** | **5,38** | **6,13** | **6,00** | **6,03** |

**Gesamtnote 6,03** (Bewertung 26: 6,19). Der Unterschied ist klein und liegt teils an anderen Branchen. Er belegt keinen allgemeinen Rückschritt, aber auch **keinen Fortschritt**. Mehrere Einzelmängel sind wirklich behoben. Dem steht ein schwerer, bisher übersehener Fehler gegenüber (N1).

Nicht in der Note: **Studio-Domain 6/10** (vorher 3), **Neu aus Website 4/10**, **Kundenliste 6/10**, **Wunsch-Assistent 5/10** (vorher 3).

## Sind die Mängel aus Bewertung 26 behoben?

| Nr. | Ergebnis | Beleg |
|---|---|---|
| N1 Öffnungszeiten | **teilweise** | Die Samstags-Fälle stimmen (Optiker, Barbershop, Friseur): Die übrigen Tage bleiben buchbar. Weiter falsch: ganze Woche auf einmal und einzelne Tage aus einem Bereich (N2 unten). |
| N2 Domain .de/.eu | **behoben** | `heise.de` und alle .de/.eu: „nicht prüfbar“, mit Hinweis auf DENIC/EURid. Geprüft mit nachgebildeter Antwort, nicht live. |
| N3 Preise | **teilweise** | Der Text trifft jetzt den richtigen Artikel. Bei Sortimentsartikeln ändert sich die Kundenseite aber **gar nicht** (N1 unten). „Flex 49,90 €“: Tarifliste neu, Sortiment weiter 44,90 €, „mtl.“ verloren. Hot-Stone: Formular 95 €, Preisliste weiter 92 €. |
| N4 Wunsch-Assistent | **teilweise** | 36 von 50 Branchennamen führen zur Katalogvorlage, 14 zu alten Kurzvorlagen ohne Foto. Autowerkstatt gut. Optiker: kein Shop mehr, aber 9:30–18:30 statt 9–18 Uhr. „Sanitärbetrieb Hellmann … Telefon“ heißt weiter „Meisterbetrieb Lang“, ohne Nummer. |
| N5 Überschriften | **teilweise, mit neuem Fehler** | 375 px: 30 zu 24 px, gut. Bei 320 px ist die Schlusszeile mit 28 px weiter größer als die Hauptüberschrift (26 px). Neu: unnötige Worttrennung (N7 unten). |
| N6 Ziele | **teilweise** | Sanitär „Termin“ stimmt. „Kontakt“ führt bei 27 von 50 Branchen zu Zeiten und Adresse, bei 15 weiteren trotz vorhandenem Abschnitt zum Formular. Unverändert: Fitness „Training“, Autowerkstatt „Leistungen“, Garten „Angebot“/„Referenzen“, „Barbers“. |
| N7 eigene Regeln | **teilweise** | Catering lehnt 5, 900, 0 und 30,5 Personen ab, Nachhilfe Klasse 99. Weiter angenommen: Catering für heute (trotz 48 Stunden Vorlauf), Fitness sonntags 23:30 Uhr. |
| N8 Telefon „abc“ | **teilweise** | Sanitär-Notdienst und Anfrageformulare lehnen ab. Das **Terminformular** nimmt „abc“ weiter an (Zahnarzt, Yoga, Friseur), im Admin steht „e@t.de · abc“. |
| N9 Domain am Handy | **behoben** | Felder bei 390 px jetzt 169 und 139 px breit (vorher 29). Der Einleitungstext bleibt abgeschnitten. |
| N13 Alltagswünsche | **teilweise** | Neu verstanden: „Samstag geschlossen“, „ist 199 Euro“, „kosten ab 199 €“, Tausenderpunkt. Weiter nicht: „Freitags nur bis 12 Uhr geöffnet“, „Entferne die Terminbuchung“, Urlaub, Titelfoto. |
| N14 Schlusssätze | **für die drei Fälle behoben** | Massage, Hochzeit, Optiker passen. Gleiche Art beim Fotografen: „Ihr nächstes Erlebnis wartet“. |
| N21 Stand-Stempel | **behoben** | „Stand 26.12. 13:05“, plausibel. Der Text steht weiter fest in der Datei. |

**Bilanz der zwölf: 4 behoben (N2, N9, N14, N21), 8 teilweise (N1, N3, N4, N5, N6, N7, N8, N13), keiner unverändert.** Die Commit-Texte nennen sie pauschal als bearbeitet.

Weiter offen, erneut gesehen: Pexels-Fotos ohne Erwähnung im Datenschutz-Entwurf, Fehlermeldung ohne Sprung zum Feld (Name liegt 585 px über dem Bildrand), Karfreitag und Ostermontag buchbar, Menüpunkt „Team“ bleibt nach dem Entfernen, `müller-optik.de` wird abgelehnt, Rechtsform bleibt in Domain-Vorschlägen, Editor-Eingabe versteht im geprüften Stand weder Telefon noch Öffnungszeiten.

## Neue Mängel

### Kritisch

**N1. Preisänderung im Sortiment meldet Erfolg, die Kundenseite zeigt weiter den alten Preis.**
- *Nachstellen (Shop):* Admin → Änderung per Prompt → „Straight Jeans kostet 89,90 €“ → übernehmen → Seite neu laden. Meldung: „Preis ‚Straight Jeans‘ geändert auf 89,90 €“. Seite **und Warenkorb** rechnen weiter mit **79,90 €**.
- Ebenso bei allen 9 geprüften Sortimentswünschen: Schweinebraten 17,90 statt 18,90 €, Zander, T-Shirt (zwei Sätze), Reihenhaus 689.000 statt 675.000 €, klassisches und vegetarisches Buffet, „Premium 12 Monate“ 49,90 statt 54,90 €.
- *Ursache:* Die Änderung landet nur im Seitendokument (`doc`, 89,90). Angezeigt und berechnet wird aus einer zweiten Liste (`st.katalog`, 79,9), die `apply()` nicht aktualisiert.
- `test_alltag.js` prüft nur das Dokument und ist deshalb grün. Auch Bewertung 26 nannte Käsekuchen und Rosenstrauß „klappen“; das ist nach diesem Befund zweifelhaft, denn dieser Code ist seither unverändert.
- *Lösung:* nach `apply()` `st.katalog` abgleichen oder nur eine Quelle führen. Test auf den sichtbaren Preis und die Warenkorbsumme umstellen.

**N2. Öffnungszeiten für die ganze Woche kürzen weiter alle Tage.**
- *Zahnarzt:* „Öffnungszeiten Mo-Do 8-18 Uhr, Fr 8-14 Uhr“. Danach ist Montag bis Donnerstag nur noch **08:00 bis 11:00** buchbar (7 statt 12 Zeiten). Der Kunde wollte länger öffnen.
- *Friseur:* „Di-Fr 10-19 Uhr, Sa 10-14 Uhr“: Dienstag bis Freitag endet die Buchung um 13:30 (4 statt 10 Zeiten).
- *Doppelte Zeilen:* „Freitag 9-14 Uhr“ lässt „Di–Fr 9–18“ stehen und ergänzt „Fr 9–14“. Freitag bleibt bis 16:30 buchbar. Ebenso Optiker „Freitag 7:30-14“, „Mo-Do …, Fr …“ und Friseur „Mo bis Fr 8 bis 16“.
- *Ursache:* Die gemeinsame Spanne `lo`/`hi` gibt es noch, sie greift nun, wenn alle Tage genannt sind. Die Aufteilung von Tagesbereichen existiert, aber nur im neuen Weg für „geschlossen“.

### Hoch

**N3. „Tag geschlossen“ wirkt bei Kursen nicht, die Meldung behauptet das Gegenteil.**
- *Yoga:* „Mittwoch geschlossen“ → „in der Terminbuchung nicht mehr wählbar“. Danach Hatha Yoga am Mittwoch, 13.01.2027, 09:00 Uhr gebucht, **Bestätigung kam**. Ebenso Rücken-Yoga am geschlossenen Samstag. Feste Kurszeiten umgehen Tage und Öffnungszeiten.
- *Friseur:* „Dienstag **und** Mittwoch geschlossen“ schließt nur Mittwoch, ohne Hinweis.
- Wieder öffnen („Öffnungszeiten Mittwoch 9-18 Uhr“) macht den Tag nicht buchbar. Hier gibt es einen Hinweis, aber keine Lösung per Prompt.

**N4. Reservierung und Mietwagen ignorieren die Öffnungszeiten.**
- *Restaurant:* Montag (Ruhetag) 19:00, Dienstag 23:30 und 16:00 (Pause) sowie heute 06:00 (bereits vorbei) werden angenommen. Die eigene Regel im Katalog lautet „Reservierungen nur zu den Öffnungszeiten“.
- *Mietwagen:* Abholung **Sonntag 18:00** und heute 08:00 (Prüfzeit nach 12 Uhr) bekommen eine Buchungsnummer. Nach „Samstag geschlossen“ bleibt Samstag buchbar.
- *Mietpreis:* Montag 08:00 bis Dienstag 18:00 (34 Stunden) kostet **einen** Tag.

**N5. Shop fehlen Pflichtangaben und Auswahl.**
- Auf der Seite und im Warenkorb steht nichts zu Mehrwertsteuer, Versandkosten, Widerruf oder AGB. Der eigene Katalogeintrag nennt sie als Pflicht.
- Der Bestellknopf heißt „Bestellung absenden“. Für kostenpflichtige Bestellungen verlangt § 312j BGB eine eindeutige Beschriftung (rechtlich prüfen lassen).
- „In sechs Farben“, „in Sand und Salbei“, aber keine Farbwahl. „Jede Produktseite hat eine Maßtabelle“, Produktseiten gibt es nicht. „Sichere Zahlung“, obwohl keine Zahlung angebunden ist.
- „Versand“ führt zu „Darum bei uns“ statt zum Versandteil.

**N6. „Neu aus Website“ verliert wichtige Daten und meldet „alles abgedeckt“.** Eigene Testseite „Dachdeckerei Petersen – Flensburg“ mit Telefon, E-Mail, Zeiten, Adresse:
- Firmenname wird „**Flensburg**“, auch in der Kundenliste und im Pfad `/flensburg`.
- Telefon, E-Mail und Öffnungszeiten fehlen im Ergebnis. Meldung trotzdem: „Nichts – alle erkannten Ziele sind abgedeckt.“
- Die passende Vorlage Dachdecker wird nicht genutzt, auch kein Foto.
- Beim danach geladenen Hundesalon bleibt der Pfad `flensburg` im Datensatz stehen. *Vermutung, nicht geprüft:* Mit Server könnte so die Seite eines anderen Kunden überschrieben werden.

**N7. Neue Trennstriche zerreißen kurze Wörter in der Hauptüberschrift** (320 und 360 px).
- „herz-lich serviert“, „ent-spannt behandelt“, „Ge-schichte erzählen“, „ge-nau Ihr Look“: 4 von 8 Templates, erster Eindruck am Handy.
- *Ursache:* `hyphens:auto` für alle Überschriften. *Lösung:* entfernen oder nur bei sehr langen Wörtern trennen.

**N8. Prompt zerstört Daten bei naheliegenden Sätzen.**
- „Ändere die **E-Mail-Adresse** auf info@haarlinie.de“ überschreibt die **Straßenadresse** mit der E-Mail. Die E-Mail in der Fußzeile bleibt alt.
- „Entferne den Preis für Balayage“ löscht den **ganzen** Preisbereich.
- „Ändere die Überschrift auf Willkommen und mach die Farbe blau“ ergibt die Überschrift „Willkommen und mach die Farbe blau“.
- Die Vorschau zeigt das zwar an, warnt aber nicht. Rückgängig ist über den Verlauf vorgesehen.

### Mittel

- **N9. Preise widersprechen sich nach der Änderung.** „Ansatzfarbe 62 €“: Formular 62 €, Liste weiter „Farbe Ansatz ab 58 €“. „Professionelle Zahnreinigung 99 €“: Liste weiter „ab 89 €“. „Probestunde 15 €“: Kurskarte weiter 10 €. „Extras 7 €“: „pro Tag“ verschwindet.
- **N10. Warenkorb-Knopf zu schmal.** Der Text ragt bei 390 px 3 px, bei 360 px 10 px und bei 320 px 20 px über den Knopf hinaus, bei allen acht Artikeln.
- **N11. Auswahl geht verloren.** „Anfragen“ am Citi Mini springt zum Formular, das Fahrzeugfeld bleibt leer.
- **N12. Fotograf ohne ein einziges Beispielbild.** Der Menüpunkt „Galerie“ zeigt nur den internen Platzhalter „Hier erscheinen Ihre Arbeitsproben nach Themen sortiert“. Es gibt keine Adresse, und per Prompt lässt sich keine ergänzen („Baustein nicht vorhanden“).
- **N13. Leistungen fehlen.** Elektriker „Unsere Leistungen“ führt zu „Fotos statt Rätselraten“, keine Leistung wird genannt. Friseur „Leistungen“ führt zu „Im Salon“, Zahnarzt zu drei Selbstzahlerpreisen.
- **N14. Assistent überhört Angaben.** „hell“, Telefon und Zeiten werden bei Katalogvorlagen ignoriert, es bleiben Musterdaten (Kieler Werkstatt mit Nürnberger Adresse). „Yogastudio Atempause ohne Preise“ heißt danach genau so, **mit** Preisen. „Verein für Senioren“ wird zum Sportverein mit Jugendfußball. Autowerkstatt erhält unter dem Schlussband ein zweites Formular.
- **N15. Beispielmarke „DriveNow Rent“** bei „Autovermietung in Hamburg“. Der Name erinnert stark an einen real genutzten Carsharing-Namen. Austauschen.
- **N16. Prompt nennt Artikel nicht:** „Paket Standard“ und „Citi Mini“ werden nicht gefunden, obwohl beide auf der Seite stehen.

### Niedrig

- **N17.** Restaurant bei 320 px: Speisekarte 7 px breiter als der Bildschirm, Preise kleben am Rand.
- **N18.** „Anrufen“ überdeckt bei 320 × 640 px den Hauptknopf (Restaurant, Mietwagen).
- **N19.** Produkt- und Gerichtskarten nur mit Strichsymbolen, Risotto und Zander mit demselben Teller. Herz bei „Saubere Dokumentation“ und „Events“, Uhr bei „Familienfreundlich“. Verlauf Türkis-Orange im Shop wirkt schmutzig.
- **N20.** Mietwagen: „150 km pro / Tag“ zweizeilig in Riesenschrift. „Kaution vor der Buchung sichtbar“, das Formular nennt keine.
- **N21.** Yoga: „18 Kurse pro Woche“, angeboten werden 7 Termine.
- **N22.** Widersprüchliche Meldungen: „Ansatzfarbe“ löst zusätzlich „Farbe nicht erkannt“ aus. „Füge Öffnungszeiten hinzu“ meldet weiter Erfolg und „nicht vorhanden“ zugleich.
- **N23.** Im Export fehlt die Seitenbeschreibung für Suchmaschinen (geprüft beim Friseur).

## Prompt-Änderung in Zahlen

88 Wünsche (71 neue, 17 aus früheren Bewertungen oder nah daran):

| Ergebnis | Anzahl |
|---|---|
| angenommen und richtig | 38 |
| **angenommen, aber falsch, wirkungslos oder widersprüchlich** | **28** |
| angenommen, unvollständig mit ehrlichem Hinweis | 3 |
| nicht verstanden oder abgelehnt (einer davon zu Recht) | 19 |

28 von 69 angenommenen Änderungen (41 %) sind fehlerhaft, in Bewertung 26 waren es 17 von 47 (36 %). Die Auswahl stammt vom Prüfer und ist keine Kundenstatistik. Diesmal wurde stärker auf die sichtbare Seite geachtet.

## Was funktioniert

- Kein JavaScript-Fehler, kein waagerechtes Scrollen der Seite bei 320, 375, 390 und 1280 px.
- Alle acht Fotos geladen und passend. Ohne Foto erscheint eine saubere Zeichnung.
- Terminbuchung im Auslieferungszustand: Sperre belegter Zeiten, Dauer, Samstag, Kursplätze (12 → 11) stimmen.
- Pflichtfelder, E-Mail, Vergangenheit, Datenschutz und Doppelbuchung eines Fahrzeugs werden geprüft.
- Admin: falsche PIN abgelehnt, Termine, Bestellungen und Verlauf übersichtlich, am Handy gut lesbar.
- Preis-Prompt bei Buchungsleistungen und Tariflisten mit gleichem Namen, auch „1.290 €“.
- Kunde „Müller & Söhne“ anlegen und öffnen klappt, Name und Pfad stimmen.

## Empfohlene Reihenfolge

1. **N1:** Sortimentspreis wirklich auf Seite und Warenkorb bringen. Bis dahin keine Erfolgsmeldung.
2. **N2 und N3:** eine gemeinsame Funktion für Tage, die Bereiche aufteilt, für „geschlossen“ und für neue Zeiten. Kürzen von `zeiten` ganz entfernen, Kurse gegen Schließtage prüfen.
3. **N4:** vorhandene Prüfung der Öffnungszeiten auch für Reservierung und Mietwagen nutzen.
4. **N7, N10, N8 aus Bewertung 26:** kleine Eingriffe (Trennung, Knopfbreite, Telefon im Terminformular).
5. **N8 und N6:** E-Mail von Adresse trennen, Import von Name, Telefon und Zeiten.
6. **N5** vor jedem echten Shop, mit Rechtsprüfung.

**Zur Arbeitsweise:** Dreimal in Folge galten Prompt-Mängel als erledigt, weil der genannte Beispielsatz oder der gespeicherte Datensatz stimmte. Tests sollten die Kundenseite neu laden und dort Preis, Zeiten und Buchbarkeit ablesen.

**Einschätzung (Schätzung):** Mit N1 bis N8 behoben halte ich rund 6,8 bis 7,0 für realistisch.

## Nicht geprüft

Echte Geräte, Safari, Firefox, echte KI, Mikrofon, Live-Abfrage bei `rdap.org` (Antworten nachgebildet), ob für jede verbliebene Endung (z. B. .io) ein Registry-Dienst eingetragen ist, E-Mail-Versand, Server und Veröffentlichung, Social Media, Foto-Upload, Wiederherstellen im Verlauf, die jeweils drei anderen Stile. „mm/dd/yyyy“, „Choose File“ und die Ersatz-Serife bei „minimal“ kommen vom Prüfbrowser und wurden nicht gewertet. Testsuiten wurden teilweise gelesen, nicht ausgeführt.
