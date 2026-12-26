# Bewertung 29: unabhängige Prüfung mit acht neuen Branchen, Wunsch-Assistent mit Name und Logo, Reiter „Akquise“ (26.12.2026)

**Geprüfter Stand:** `index.html`, md5 `26a0f266070c56f4cb55efe290be4f30` (Commit `e78e11e16`), geprüft als eingefrorene Kopie. Während der Prüfung wurde `index.html` im Arbeitsordner von anderer Seite geändert. Dieser neuere Stand ist **nicht** bewertet.

**Verfahren:** Raster wie Bewertung 28 (9 = kaum Mängel, 7 = solide, 5 = durchschnittlich).
- Acht Branchen, die in den Bewertungen 24 bis 28 nicht vorkamen, zwei pro Stil.
- Export über `http://tc.test/` mit Playwright/Chromium. Ganze Seiten bei 1280 und 390 px angesehen, bei 320 px die Kopfbereiche. Überlauf bei allen drei Breiten gemessen.
- Menü- und Kopfknöpfe geklickt und das Sprungziel abgelesen, alle acht Formulare abgeschickt (50 Anfrage-Fälle, 2 Termine).
- 63 Prompt-Wünsche im Kunden-Admin: übernommen, Kundenseite neu geladen, Unterschiede abgelesen. Dazu 15 Sätze im Wunsch-Assistenten.
- Uhrzeit der Prüfung: Samstag, 26.12.2026, etwa 15:40 bis 15:50 Uhr (UTC).

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt |
|---|---|---|---|---|---|
| maler-lackierer_klassisch | 7 | 6 | 6 | 6 | 6,25 |
| versicherungsmakler_klassisch (ohne Foto) | 6 | 6 | 6 | 7 | 6,25 |
| fahrdienst-taxi_bold (ohne Foto) | 7 | 3 | 5 | 6 | **5,25** |
| it-service_bold | 7 | 5 | 6 | 6 | 6,00 |
| psychotherapie_minimal | 7 | 6 | 5 | 6 | 6,00 |
| ingenieurbuero-vermessung_minimal | 6 | 6 | 5 | 6 | 5,75 |
| nagelstudio_glas | 7 | 7 | 6 | 6 | **6,50** |
| eventagentur_glas | 7 | 6 | 6 | 7 | **6,50** |
| **Durchschnitt** | **6,75** | **5,63** | **5,63** | **6,25** | **6,06** |

**Gesamtnote 6,06** (Bewertung 28: 6,00), also praktisch unverändert, bei anderen Branchen. Die Funktion ist besser (4,88 auf 5,63), weil Preise, Unfalldatum und Öffnungszeiten repariert sind. Die Bedienung ist schlechter (6,25 auf 5,63), vor allem weil Anfragen im Admin am Handy abgeschnitten sind (N2).

Nicht in der Note: **Wunsch-Assistent 4/10** (vorher 5), **Akquise 4/10** (neu), **Hauptreiter am Handy 8/10** (vorher 5). Domain, „Neu aus Website“ und Kundenliste wurden nicht neu geprüft.

## Sind die Mängel aus Bewertung 28 behoben?

Stichprobe an den damaligen Beispielen, dazu die neuen Branchen.

| Nr. | Ergebnis | Beleg |
|---|---|---|
| N1 Unfalldatum | **behoben** | 14.12.2026 angenommen, Zukunft abgelehnt. Die Fehlerart lebt bei Fristen weiter (N9 unten). |
| N2 Preise ab 1.000 € | **behoben** | 2.400 €, 1.089,90 €, 1.250 €, 2.800 € und 12.000 € stehen richtig auf der Seite. |
| N3 Reiter nach Wischen | **behoben** | Drei Wischgesten bei 390 px: Reiter bleiben im Kunden-Admin und in „Unser Admin“ oben sichtbar. |
| N4 Wunsch-Assistent | **teilweise** | Gutachter bekommt die Katalogvorlage, Farbverneinung stimmt. Name aus dem Wunschsatz, alte Kurzvorlage und überhörte Angaben bestehen weiter (N5, N6). |
| N5 widersprüchliche Zeiten | **behoben** in den geprüften Fällen | „Donnerstag 10-20 Uhr“ ergibt „Mo–Mi, Fr“ und „Do 10–20“. |
| N7 Bar nach Mitternacht | **behoben für die Bar** | Freitag 00:30 und Samstag 01:30 angenommen. Beim Taxi besteht dieselbe Sperre weiter (N1). |
| N8 Menüziele | **teilweise** | Sieben falsche Ziele in den neuen Branchen (N8). |
| N9 Preiszusätze | **nicht behoben** | „Business kostet 199 € **pro Monat**“ zeigt nur „199 €“. |
| N10 eine Person löschen | **nicht behoben** | „Lösche Jonas Thielen aus dem Team“ löscht das ganze Team. |
| N12 einfache Sätze | **nicht behoben** | Adresse, Firmenname, „Freitag 8-12 Uhr geöffnet“, „Entferne die Kundenstimme“. |
| N13 Plausibilität | **nicht behoben** | Datum 2062, 0 und 2,5 Gäste, 0 qm werden angenommen. |

N6, N11 und N14 bis N19 wurden nicht gezielt nachgeprüft.

## Neue Mängel

### Kritisch

**N1. Taxi: Nachtfahrten sind unmöglich, auch nach „rund um die Uhr“.**
- *Nachstellen:* Fahrdienst → „Fahrt vorbestellen“, 11.01.2027, 05:00 Uhr → „Bitte eine Uhrzeit ab 06:00 Uhr wählen (nachts ist niemand erreichbar)“. 03:15 ebenso, 22:00 und 23:30 „von 6:00 bis 22:00 Uhr geöffnet“.
- Dieselbe Seite wirbt mit „24 Stunden erreichbar nach Absprache“ und „Nachts nach Absprache“. Die frühe Flughafenfahrt ist ein Hauptgeschäft.
- *Verschärft:* Admin → „Öffnungszeiten Mo-So 0-24 Uhr“ → übernommen, die Seite zeigt „0–24 Uhr“. 05:00 und 03:15 werden **weiter abgelehnt**.
- *Ursache:* Die Zeiten der Leitstelle gelten als Fahrzeiten. Dazu die feste 6-Uhr-Grenze in `wireForms`, deren Ausnahme (`nacht`) nur Fenster über Mitternacht erkennt.
- *Lösung:* feste Grenze entfernen, sobald Öffnungszeiten vorliegen. Beim Fahrdienst Fahrzeit und Büroerreichbarkeit trennen.

**N2. Kunden-Admin am Handy: Anfragen sind abgeschnitten.**
- *Nachstellen (390 px):* Fahrt vorbestellen, `#admin`, PIN 1234, „Anfragen“. Sichtbar sind Name, Telefon, E-Mail und der Anfang der Abholadresse. **Ziel, Datum, Uhrzeit, Personen und Wünsche liegen rechts außerhalb** (Tabelle 713 px breit, Fenster 352 px).
- Nur seitliches Wischen in der Karte holt sie hervor, darauf weist nichts hin. Bei 1280 px stimmt alles.
- Betroffen sind Anfragen mit mehreren Feldern in allen Branchen. Die meisten Kunden sehen ihre Anfragen am Handy.
- *Ursache:* Die Angaben stehen im Handy-Layout nebeneinander statt untereinander.
- *Lösung:* Angaben als Block untereinander, Datum im deutschen Format (jetzt „2027-01-11“). Test auf sichtbare Felder ergänzen.

**N3. Akquise: „Webseite prüfen“ liefert falsche Ergebnisse, daraus werden falsche Behauptungen gegenüber Firmen.**

| Fall | Ergebnis im Reiter |
|---|---|
| Seite liefert Fehler 404 | „Seite ok“ |
| Seite liefert Fehler 500 | „Seite ok“ |
| Geparkte Domain „steht zum Verkauf“ | „Seite ok“ |
| Funktionierende `http://`-Seite, Studio läuft über https | „**Seite läuft nicht**“ |
| Funktionierende `https://`-Seite, Studio in Umgebung mit Netzsperre (CSP nachgebildet) | „**Seite läuft nicht**“ |

- In den letzten beiden Fällen schreibt WhatsApp: „… dass Ihre Webseite https://… bei mir nicht lädt.“ Das ist **unwahr** und kann abgemahnt werden oder den Ruf schädigen.
- *Ursache:* `fetch` mit `no-cors` sieht keinen Statuscode. Jede Sperre im eigenen Browser gilt als Ausfall der fremden Seite.
- *Lösung:* über den eigenen Server prüfen (Statuscode, Weiterleitung, Park-Seite). Ohne Server „nicht prüfbar, bitte Alte Seite öffnen“ anzeigen und den Status nicht ändern.

### Hoch

**N4. Akquise: Die Sperre „Kein Interesse“ lässt sich ungewollt aufheben.**
- *Nachstellen:* Firma mit Webseite auf „Kein Interesse (nicht mehr kontaktieren)“ → WhatsApp-Knopf weg. Dann „Webseite prüfen“ → Status springt auf „Seite ok“, **WhatsApp-Knopf ist wieder da**.
- Dieselbe Firma mit „kiel“ statt „Kiel“ lässt sich neu eintragen und wieder anschreiben. Ebenso nach „Löschen“ (Code: es bleibt kein Eintrag zurück).
- Zugesagt wird in jeder Nachricht: „dann melde ich mich nicht wieder“. Das ist auch rechtlich heikel (UWG, DSGVO, prüfen lassen).
- *Lösung:* Sperre getrennt vom Status speichern, auf Telefon, E-Mail und Name prüfen, Prüfergebnis nie in den Status schreiben.

**N5. Wunsch-Assistent verliert Name und Logo, das Schnell-Logo ist auf der dunklen Standardseite unlesbar.**
- *Verlust:* Text, Firmenname „Unfallschaden Meier“ und Logo eingeben, dann **Enter im Textfeld oder den grünen Pfeil** drücken. Die Seite heißt „Kfz-Gutachter“, ohne Logo. Nur der Knopf ganz unten übernimmt beides (am Handy bei etwa 1.665 px, also zwei Bildschirme tiefer).
- *Unlesbar:* Der Firmenname im Logo ist schwarz auf fast schwarz, in der Vorschau und auf der fertigen Seite. „Dunkel“ ist voreingestellt. Der Name ersetzt den Text in der Kopfzeile, **die Firma ist dort also nicht lesbar**. *Ursache:* `currentColor` wirkt in einem als Bild eingebundenen SVG nicht.
- *Farbe:* Wunsch „rot“ ergibt trotzdem ein blau-violettes Logo.
- *Veraltet:* Name nach dem Erstellen geändert → Seite „Unfallschaden Müller“, Logo „Unfallschaden Meier“.
- *E-Mail:* In der Fußzeile bleibt `kontakt@kfzgutachter.de`, eine möglicherweise fremde Adresse.
- `test_dialog.js` ist grün, weil er nur den unteren Knopf nutzt und nur prüft, ob ein Bild da ist.
- Das ist genau die Funktion, die sich der Inhaber gewünscht hat.

**N6. Wunsch-Assistent: Verneinung gilt nur für Farben, Namen kommen aus dem Wunschsatz.**

| Satz | Ergebnis |
|---|---|
| „Ich möchte **keinen Online-Shop**, nur zeigen was ich verkaufe: Kerzen und Seifen“ | Seite **mit Online-Shop**, Firma „Ich möchte keinen Online-Shop“ |
| „die Seite soll **nicht hell** sein“ | **helle** Seite |
| „blau, **nicht dunkel**“ | **dunkle** Seite |
| „**keine Bewertungen** bitte“ (Psychotherapie) | Kundenstimme bleibt |
| „Ich will kein Rot und kein Blau, sondern Grün. Ich bin Vermessungsingenieur“ | Grün stimmt, Firma „**Ich will kein Rot**“, `kontakt@ichwillkeinrot.de` |
| „Webseite für meine Gebäudereinigung …“ | Firma „**Webseite**“ |
| „Wir heißen Lichtblick und sind Fensterputzer“ | Firma „Wir heißen Lichtblick“ |
| „Taxiunternehmen in Nürnberg … Farbe gelb“ | Taxi gilt als unbekannt, Überschrift „Taxiunternehmen in Nürnberg und fahren auch nachts, Farbe gelb“ |
| „Malermeister in Kassel …“ | alte Kurzvorlage, Firma „Meisterbetrieb Lang“ |
| „Telefon 0511 778899, geöffnet Mo-Fr 8-16 Uhr“ | beides überhört, ohne Hinweis |

- „Umzugsfirma“ gilt ebenfalls als unbekannt, obwohl die Vorlage existiert.
- Bei unbekannten Branchen liest der Kunde: „Noch nicht gebaut: Seite nur teilweise gelesen (kein Menü gefunden, … nur 75 Zeichen Text gelesen)“. Diese Meldung gehört zum Website-Import.

**N7. Akquise: Nachrichtentext passt oft nicht.**
- *Zweite Nachricht:* Nach WhatsApp steht der Status auf „Kontaktiert“. Dann „E-Mail öffnen“ bei einer Firma **ohne** Webseite: „Ich habe mir Ihre Webseite  angesehen und hätte einen konkreten Vorschlag.“
- *Ohne Absender* geht „mein Name ist **[Ihr Name]**“ hinaus, keine Sperre, keine Warnung.
- *Falsche Nummern:* „+49 (0)431 123456“ wird `490431123456`, „431 123456“ wird `431123456` (Ländervorwahl Österreich). Beides ohne Hinweis. Festnetznummern werden nicht als solche gekennzeichnet.
- Nach jedem Klick gilt die Firma als „Kontaktiert“, auch wenn nichts gesendet wurde.
- Es steht immer „Ich habe Ihnen einen Entwurf vorbereitet“, auch wenn keiner existiert.

### Mittel

- **N8. Menüpunkte führen zum falschen Ziel** (1280 px geklickt):
  - Nagelstudio „Leistungen“, „Leistungen ansehen“ und „Galerie“ → „Im Studio“ (Hygiene, Farbberatung) statt zu den Preisen. Eine Galerie gibt es nicht.
  - Maler „Referenzen“ → „Unsere Arbeit“, keine Referenzen vorhanden.
  - IT „Wartung“ → Anfrageformular statt „Wartungspakete“.
  - Versicherung „Beratung“ und Vermessung „Auftrag“ → Ablauf statt Formular.
  - „Kontakt“ → Formular bei Taxi, IT, Psychotherapie und Vermessung, obwohl dort Adresse und Zeiten stehen.
- **N9. Fristen und Zeiträume hängen an Öffnungstagen.** Vermessung „Gewünschte Frist“ Sonntag, 17.01.2027 und Maler „Wunschzeitraum“ Samstag, 16.01.2027: „Am gewählten Tag ist geschlossen.“ In Bewertung 28 bei N1 schon vorhergesagt. Umgekehrt nimmt die Versicherung einen Rückruf am Neujahrstag an.
- **N10. Prompt übernimmt nur einen Teil, ohne es zu sagen.**
  - „Montag und Dienstag geschlossen“ schließt nur Dienstag. Montag bleibt buchbar.
  - „Öffnungszeiten Sa geschlossen, Mo-Fr 9-18 Uhr“: Samstag bleibt offen und buchbar.
  - „Telefonnummer ist … und die Mail ist hallo@bytekern.de“: E-Mail fehlt.
  - „Überschrift auf Schöne Nägel und mach die Farbe blau“: Überschrift lautet „Schöne Nägel und mach die Farbe blau“ (offen seit Bewertung 27).
- **N11. Prompt löscht zu viel.** „Entferne den Preis für Kleinbus“ löscht alle Preise, „Lösche Jonas Thielen aus dem Team“ das ganze Team. Offen seit Bewertung 27 und 28.
- **N12. Preiszusätze gehen verloren.** „Basis kostet jetzt 89 €“: aus „79 € / Monat“ wird „89 €“. „Grenzvermessung kostet **ab** 2.800 €“ wird „2.800,00 €“, also ein Festpreis. „Gel-Lack Hände kostet 42 €“: Buchung 42 €, Preisliste weiter „ab 38 €“.
- **N13. Psychotherapie: Krisenhinweis steht zu spät.** 116 117 und 112 kommen erst **unter** dem Formular, am Handy gut zwei Bildschirme tief. Die eigene Regel lautet „Krisenhinweis bleibt immer sichtbar“. Der Schlusssatz „Ihr Termin ist nur ein paar Klicks entfernt“ verspricht zudem einen Termin, obwohl nur angefragt wird und Wartezeiten genannt sind.
- **N14. Vergangene Uhrzeit heute.** Taxi 26.12.2026, 06:30 Uhr wurde um 15:44 Uhr angenommen. Beim Mietwagen ist das seit Bewertung 27 gelöst.
- **N15. Akquise am Handy: Rechtshinweis abgeschnitten.** Der Hinweis auf UWG §7 endet nach „mit klarem Absen…“, der Einleitungstext ebenso. Sichtbar ist etwa ein Viertel.
- **N16. Akquise deckt den Auftrag nur zum Teil ab.** Das Google-Profil ist ein Häkchen, das Angebot kommt in keiner Nachricht vor. Ein Vergleich „alte gegen neue Seite“ fehlt, ebenso eine Suche nach Firmen ohne Seite. Kurzlinks `g.co/kgs` und `share.google` sowie `www.müller-optik.de` werden abgelehnt.
- **N17. Terminformular nimmt Telefon „abc“ an.** Nagelstudio, im Admin steht „e@t.de · abc“. Offen seit Bewertung 26. Die Anfrageformulare lehnen es ab.

### Niedrig

- **N18.** IT-Service: „WARTUNGSPAKETE“ ragt bei 320 px über beide Knopfränder, bei 390 px berührt es sie.
- **N19.** Beim Absenden mit leerem Pflichtfeld springt die Seite nicht zum Feld. Bei der Eventagentur liegt der Formularanfang 521 px über dem Bildrand (offen seit Bewertung 26).
- **N20.** Unplausible Werte werden angenommen: 0 Gäste (die eigene Regel verlangt eine positive Zahl), 2,5 Gäste, 0 qm, 9.999.999 qm, Datum 2062, Ziel gleich Abholadresse, Event für heute.
- **N21.** Karfreitag und Ostermontag 2027 im Nagelstudio buchbar (offen seit Bewertung 26).
- **N22.** Vermessung zeigt „Leistungen im Überblick“ und „Leistungsübersicht“ mit fast gleichem Inhalt, alle fünf Karten mit demselben Symbol. Beim Versicherungsmakler und Taxi gibt es nur eine Zeichnung statt eines Fotos.
- **N23.** „Beispiel-Eckdaten“ steht als sichtbare Überschrift auf der Kundenseite (drei Branchen). Bei Maler und Taxi sind erfundene Zahlen („350 Räume pro Jahr“) gar nicht gekennzeichnet. Vor Auslieferung muss das abgefragt werden.
- **N24.** Die Seitenbeschreibung für Suchmaschinen fehlt weiter in allen acht Exporten.
- **N25.** Der Knopf „Anrufen“ verdeckt am Handy den Beginn von Überschriften und Listen (alle acht).

## Prompt-Änderung in Zahlen

**Kunden-Admin, 63 Wünsche, acht Branchen (ohne KI, nur Regelwerk):**

| Ergebnis | Anzahl |
|---|---|
| richtig | 24 |
| **angenommen, aber falsch, unvollständig oder widersprüchlich** | **11** |
| ehrlicher Hinweis (Ablehnung mit Grund oder angekündigte Lücke) | 5 |
| nicht verstanden | 23 |

11 von 35 ohne Hinweis angenommenen Änderungen (31 %) sind fehlerhaft (Bewertung 28: 36 %). Gut ein Drittel wird nicht verstanden.

**Fehlerhaft:** Montag und Dienstag geschlossen · Gel-Lack Hände 42 € · Jonas Thielen löschen · Business 199 € pro Monat · Basis 89 € · Telefon und Mail · 0-24 Uhr (Taxi) · Preis Kleinbus entfernen · Grenzvermessung ab 2.800 € · Überschrift und Farbe · Sa geschlossen und Mo-Fr 9-18.

**Nicht verstandene Alltagssätze (Auswahl):** „Mo-Mi 10-18 Uhr, Do und Fr 10-20 Uhr, Sa 9-13 Uhr geöffnet“, „Praxiszeiten Mo-Do 8-18 Uhr“, „Bürozeiten Mo-Fr 8-16 Uhr“ (so heißen die Bausteine auf der eigenen Seite), „Wir heißen jetzt Nordbyte GmbH“, „Ändere den Firmennamen auf Nordbyte GmbH“, „Unsere neue Adresse ist …“, „Alle Preise um 5 Euro erhöhen“, „Bitte keine FAQ mehr“, „kein Pink mehr, lieber dunkelblau“, „Füge die Leistung Pediküre für 35 € hinzu“, Urlaub.

**Wunsch-Assistent, 15 Sätze:**

| Ergebnis | Anzahl |
|---|---|
| alle genannten Wünsche erfüllt | 1 |
| gebaut, aber mindestens ein genannter Wunsch falsch oder überhört, ohne Hinweis | 8 |
| ebenso, mit Hinweis „Branche kenne ich noch nicht“ | 6 |
| nicht verstanden (keine Seite) | 0 |

Farbe wurde in allen sechs Sätzen mit Farbname richtig gewählt, auch bei Verneinung. „Warme Farben“ und „schlicht“ wurden überhört. Hier gilt der strenge Maßstab: Ein überhörter Ort oder eine überhörte Nummer zählt als Fehler.

Die Sätze hat der Prüfer ausgewählt, bewusst auch schwierige. Einzelne Zuordnungen sind Ermessenssache. Es ist keine Kundenstatistik.

## Was funktioniert

- Kein JavaScript-Fehler, kein waagerechtes Scrollen der Seite bei 320, 390 und 1280 px in allen acht Exporten.
- Preise bis 12.000 €, mit Tausenderpunkt, Cent und „ab“ in der Preistabelle.
- Terminbuchung im Nagelstudio: Sonntag, Neujahr und Weihnachten gesperrt, Samstag kürzer, Dauer der Leistung wird berücksichtigt (90 Minuten blockieren 09:30 und 10:30). Neue Öffnungszeiten erzeugen passende Terminzeiten je Tag.
- Pflichtfelder, E-Mail, Telefon in Anfrageformularen, vergangenes Datum, falsche PIN.
- Farbe, Stil, hell/dunkel und einzelne geschlossene Tage per Prompt, mit Eintrag im Verlauf.
- Akquise: nichts wird automatisch versendet, Abmeldehinweis im Text, Eingaben mit HTML oder `javascript:` richten nichts an, kein Überlauf bei 390 px.

## Empfohlene Reihenfolge

1. **N3 und N4 vor dem ersten echten Einsatz der Akquise.** Bis dahin „Webseite prüfen“ nicht als Grundlage für Nachrichten nutzen.
2. **N2:** kleiner Eingriff, großer Nutzen für jeden Kunden.
3. **N1:** feste 6-Uhr-Grenze entfernen.
4. **N5:** ein gemeinsamer Weg für Enter, Pfeil und Knopf. Logo-Schrift passend zum Hintergrund, Farbe aus dem Wunsch.
5. **N6:** eine Verneinungsprüfung für alle Wünsche, Name nur aus „heißt/heißen“ oder dem Namensfeld, sonst nachfragen.
6. **N7, N10, N11, N12.**

**Zur Arbeitsweise:** Das Muster aus Bewertung 28 besteht weiter: Repariert wird der genannte Fall, nicht die Fehlerart. Nachtzeiten gehen in der Bar, nicht beim Taxi. Verneinung geht bei Farben, nicht bei Shop oder hell/dunkel. Unfalldatum geht, Frist nicht.

**Einschätzung (Schätzung):** Mit N1 bis N7 behoben halte ich rund 6,6 bis 6,8 für realistisch.

## Nicht geprüft

Echte Geräte, Safari, Firefox, echte KI, Mikrofon, echter WhatsApp- und E-Mail-Versand, echte fremde Webseiten (Antworten und Netzsperre sind nachgebildet), Server, Veröffentlichung, Domain, „Neu aus Website“, Kundenliste, Social Media, Datei-Upload in Formularen, Logo-Upload, „Website bearbeiten“, Wiederherstellen, die jeweils anderen drei Stile. „mm/dd/yyyy“, „Choose Files“ und die Ersatz-Serife bei „minimal“ kommen vom Prüfbrowser und wurden nicht gewertet. Die Rechtshinweise sind keine Rechtsberatung. Testsuiten wurden teilweise gelesen, nicht ausgeführt.
