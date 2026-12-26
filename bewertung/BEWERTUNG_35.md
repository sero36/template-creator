# Bewertung 35: unabhängige Prüfung mit acht Varianten, Kunden-Admin, Gespräch, Akquise, Wunsch-Assistent und Nachprüfung von Bewertung 34 (26.12.2026)

**Geprüfter Stand:** `index.html`, md5 `4fa2cd98c18222746b3b877521baad7d` (eingefrorene Kopie, am Ende unverändert). Der Arbeitsstand wurde während der Prüfung weiter geändert und ist hier **nicht** bewertet.

**Verfahren:** Raster wie Bewertung 34 (9 = kaum Mängel, 7 = solide, 5 = durchschnittlich).
- **Abweichung vom Auftrag:** Acht Branchen, die in 29 bis 34 in keiner Notentabelle stehen, gibt es nicht mehr. Es waren nur noch zwei: Hochzeitsplaner und Kfz-Gutachter. Die anderen sechs stammen aus Bewertung 29 (am längsten her), jeweils in einem Stil, der **noch nie** benotet wurde. Ein Vergleich mit den dortigen Noten ist deshalb nur eingeschränkt möglich.
- Export über `TC.exportHtml`, Playwright/Chromium, 1280, 390 und 320 px. Bei 1280 px ganze Seiten angesehen, bei 390 px die oberen rund 3.200 Bildpunkte, bei 320 px nur gemessen.
- Kunden-Admin: 104 neue Alltagssätze, 37 neue Fallensätze, dazu 64 Fallen- und Nachprüfsätze aus 34 und 30 Zusatzsätze zur Eingrenzung. Jeder Satz in einem frischen Browser übernommen und auf der Seite verglichen, bei Zeiten zusätzlich die **buchbaren** Zeiten Montag bis Sonntag.
- 30 neue Kurzsätze im Wunsch-Assistenten, 23 Gegenproben zur Sperrliste (15 fremde Firmen, 8 Umgehungen), 10 Gespräche ohne und 7 mit simuliertem Sprachmodell.
- **Das Sprachmodell ist nur simuliert. Wie das echte Modell antwortet, ist nicht belegt.** Im Kunden-Admin war keines verbunden.

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt |
|---|---|---|---|---|---|
| hochzeitsplaner_klassisch | 7 | 6 | 6 | 6 | 6,25 |
| eventagentur_klassisch | 7 | 6 | 6 | 5 | 6,00 |
| nagelstudio_bold | 7 | 7 | 6 | 6 | 6,50 |
| ingenieurbuero-vermessung_bold | 6 | 6 | 5 | 6 | **5,75** |
| fahrdienst-taxi_minimal (ohne Foto) | 6 | 6 | 7 | 6 | 6,25 |
| maler-lackierer_minimal | 6 | 6 | 5 | 6 | **5,75** |
| kfz-gutachter_glas | 7 | 7 | 7 | 6 | **6,75** |
| it-service_glas | 7 | 6 | 6 | 6 | 6,25 |
| **Durchschnitt** | **6,63** | **6,25** | **6,00** | **5,88** | **6,19** |

**Gesamtnote 6,19** (Bewertung 34: 6,25). Der Unterschied liegt im Rahmen der Branchenauswahl. **Weder Fortschritt noch Rückschritt ist damit belegt.** Die Korrekturen seit 34 betreffen vor allem den Kunden-Admin, der nicht in die Template-Noten eingeht.

Getrennt, nicht in der Gesamtnote:

| Bereich | Note | Bewertung 34 | Begründung |
|---|---|---|---|
| **Gespräch** | **5/10** | 5 | Verneinung und einfache Farbwünsche verbessert, Firmenname weiter nicht korrigierbar |
| **Akquise** | **6/10** | 6 | 6 von 15 fremden Firmen fälschlich gesperrt, 4 von 8 Umgehungen gelingen, Speicherschaden offen |
| **Wunsch-Assistent** | **6/10** | 5 | 13 von 30 passend, 1 falsch. Meine Sätze enthielten mehr Branchen mit Vorlage als in 34 |

## Status der Mängel aus Bewertung 34

| Mangel | Status | Beleg |
|---|---|---|
| M1 Geburts-/Unfalldatum am Wochenende | **behoben** | Geburtsdatum Sa 04.04.2009 und So 05.04.2009, Unfall Sa 06.02. und So 07.02.2027 angenommen. Zukunft weiter abgelehnt, Wunschstart am Sonntag weiter gesperrt. |
| M2 Verneinung | **weitgehend behoben** | „Bitte nicht das Team entfernen“, „alles außer Preise“, „Farbe nicht rot“ ändern nichts und antworten verständlich. **Offen:** „Ohne Termin geht bei uns nichts, schreib das unter die Fragen“ löscht weiter die **FAQ**. Neu: „Bitte nicht die FAQ entfernen, sondern das Team“ und „Team ist nicht mehr nötig, entfernen“ lassen das Team stehen und melden „bleibt“. |
| M3 halbe Zeitangaben | **teilweise** | „Mo-Fr ab 9 Uhr“, „Samstag ab 10 Uhr“, „Mittwoch ist geschlossen ab 14 Uhr“ fragen zurück. Mit dem Wort „Öffnungszeiten“ davor greift die Sperre **nicht** (N1). |
| M3 „sonst“-Spanne | **teilweise** | „Freitag zu, sonst Di bis Sa 9 bis 18“ und „Sonntag geschlossen, sonst Mo bis Sa“ stimmen. „Dienstag Ruhetag, sonst **täglich** 11-22 Uhr“ ist weiter falsch (Montag zu, Mi–Sa ab 09:00). „sonst“ ohne Tage öffnet weiter ohne Rückfrage den Sonntag. |
| M3 übrige Zeiten | **nicht behoben** | „Diesen Donnerstag geschlossen“ dauerhaft, „9 bis 6“ bis 23:30 Uhr, „Fr und Sa 20 bis 4“ ab 09:00, Mittagspause 13–14 buchbar, „Mo-Sa außer Mittwoch“ mit doppelten Zeilen. |
| M4 Preiszusätze | **behoben** | „/ Monat“ und „ab“ bleiben bei Basis, Business, Rundum, Stadtfahrt, Wandanstrich. Dafür neuer Folgefehler bei „im Jahr“ (N3). |
| M4 mehrere Preise | **behoben als Hinweis** | Der erste wird geändert, der Rest ausdrücklich gemeldet. Bei Ansatzfarbe steht zusätzlich weiter „Farbe nicht erkannt“. |
| M4 mehrdeutiger Preis | **teilweise** | „Planung“, „Probestunde“, „Zero“ fragen nach. „Gel kostet 40 Euro“, „Strauß 30 Euro“, „Schnitt 50 Euro“ ändern trotzdem **eine** Stelle und melden gleichzeitig „passt auf mehrere“. |
| M5 Gespräch, Name | **teilweise** | „machs mal pink“ und „dienstag bis samstag 9 bis 18“ werden richtig verstanden. „**Fußleisten kosten 12 Euro**“ wird weiter Firmenname. Nachträglich ändern geht weiter nicht (N4). |
| N3 Titel, Impressum, Datenschutz beim Umbenennen | **nicht behoben** | „Das Studio heißt jetzt Nagelatelier Süd“: alle drei zeigen „Nagelwerk Pastell“. |
| N3 Name mit Telefon | **teilweise** | Beim Friseur Rückfrage, beim Dachdecker weiter „Petersen Bedachungen und die Telefonnumme“. „heißt jetzt anders“ ergibt weiter „anders“. |
| N3 Adresse, Bewerbungs-Mail | **nicht behoben** | „in 45131 Essen“ verliert den Ort, „bitte Straße des 17“, „bleibt Rosenstraße 14“, `jobs@…` und „Notfalltelefon“ ersetzen den Hauptkontakt. |
| N6 getipptes „ja“ | **nicht behoben** | „ja mach das“, „jo passt“, „mach mal“, „nein danke“, „Nee, lieber nicht“ rufen das (simulierte) Modell nur erneut auf. |
| N7 Hauptknöpfe | **nicht behoben** (dritte Bewertung in Folge) | Bar „Platz sichern“ → „Was dich erwartet“, Buchhandlung „Bücher entdecken“ → Öffnungszeiten. |
| N7 Einsatzadresse | **unverändert** | Feld ist Pflicht, nimmt aber „morgen 10 Uhr“, „0431 abc“ und „Haus 3“ an. |
| N7 Bar nach Mitternacht | **nicht behoben** | Sonntag 01:00 Uhr „geschlossen“. |
| N9 Vorschläge des Modells | **nicht behoben** (simuliert) | Überschrift „Ruf an: 0900 123456“, drei Bausteine löschen, Balayage 1 € werden nach „ja“ umgesetzt. |
| Akquise: Speicherschaden, `431…`, „Entwurf vorbereitet“ | **nicht behoben** | siehe unten |

## Die fünf wichtigsten neuen Mängel

### N1. Kritisch: Mit dem Wort „Öffnungszeiten“ werden falsche Zeiten gesetzt, während die Meldung das Gegenteil behauptet

| Satz | Folge |
|---|---|
| Kosmetik: „**Öffnungszeiten** Mo-Fr ab 9 Uhr“ | Meldung „… **setze ich nicht um**, damit nichts Falsches gebucht werden kann“. Umgesetzt wird es trotzdem: Seite zeigt „Mo–Fr 9 Uhr“, **Dienstag bis Freitag ist nichts mehr buchbar**. Ohne das Wort „Öffnungszeiten“ stimmt das Verhalten. |
| Friseur: „Öffnungszeiten Di-Sa ab 10 Uhr“ | dieselbe Meldung, Seite „10 Uhr“, buchbar ab **09:00** |
| Kosmetik: „Öffnungszeiten Mo-Fr 0900-1800“ | buchbar ab **00:00** |
| Nagelstudio: „Öffnungszeiten Di-Sa 10 bis 6“ | buchbar 09:30 bis **23:30** |
| Nagelstudio: „Öffnungszeiten: Montag **Ruhetag**, Dienstag bis Samstag 9 bis 17 Uhr“ | Zeile „**Öffnungszeiten Mo**: geschlossen“, **Montag bleibt buchbar** (mit „geschlossen“ statt „Ruhetag“ richtig) |
| Nagelstudio: „Schreib unter Fragen: Habt ihr samstags geschlossen? **Nein.**“ | **Samstag geschlossen** und nicht mehr buchbar |

- *Lösung:* Die neue Sperre vor **jeden** Weg setzen, der Zeiten schreibt, und das Wort „Öffnungszeiten“ vorher abschneiden. Bei Warnung nie „übernehmen“ anbieten. Fragesätze nicht als Ruhetag lesen.

### N2. Kritisch: „Mailadresse: …“ überschreibt die Postanschrift
- „**Mailadresse:** termine@nagelstube-marie.de“ → Mail richtig, aber im Block „Adresse“ steht statt „Pastellgasse 4, 70173 Stuttgart“ die Mailadresse. Ebenso bei Kfz-Gutachter, Buchhandlung und Friseur („Neue Mailadresse: …“).
- „**Mail-Adresse:** info@studio.de“ → **nur** die Postanschrift wird ersetzt, die Mail bleibt alt.
- „E-Mail-Adresse: …“ und „Mailadresse **ist** …“ funktionieren.
- *Lösung:* Eine Anschrift mit „@“ nie übernehmen und „Adresse“ nicht als Wortende von „Mailadresse“ lesen.

### N3. Kritisch: Preisaufschläge werden als neuer Preis gesetzt

| Satz | Folge |
|---|---|
| Friseur: „Balayage kostet 10 Euro **mehr**“ | 165 € → **10 €**, in Preisliste und Buchung |
| Nagelstudio: „Neumodellage kostet jetzt 5 Euro mehr“ | 58 € → **5 €** |
| Nagelstudio: „Gel-Lack Hände kostet jetzt 3 Euro **weniger**“ | 38 € → **3 €** |
| IT: „Basis kostet 10 Euro mehr“ | 79 → **10 € / Monat** |
| IT: „Business kostet 1.690 Euro **im Jahr**“ | „**1.690 € / Monat**“ |

- *Lösung:* bei „mehr“, „weniger“, „teurer“, „günstiger“ rechnen oder nachfragen. Weicht der genannte Zeitraum vom vorhandenen Zusatz ab, nachfragen. Zusätzlich warnen, wenn sich ein Preis um mehr als etwa die Hälfte ändert.

### N4. Hoch: Gespräch nimmt falsche Namen an, lehnt richtige ab und lässt sie nicht korrigieren

| Eingabe | Ergebnis |
|---|---|
| „lieber alles in dunkelblau“ auf die Namensfrage | Firmenname „**lieber alles in dunkelblau**“ |
| danach „heißt Medibyte“ | nicht verstanden, ebenso „Der Name ist doch Glanzwerk“ und „Wir heißen jetzt Radhaus“ |
| „Ja & Wort“ (Hochzeitsplaner) | „klingt nicht nach einem Firmennamen“ |
| „Rosa Rose“ (Blumenladen) | nicht verstanden, Name bleibt „Blumenladen“ |
| „Hallo, ich plane Hochzeiten in Freiburg …“ | Kopfzeile „**Hallo**“, Fußzeile „© 2026 Hallo · kontakt@hallo.de“ |
| Zeitenfrage: „Gera, Heinrichstraße 4“ | „**Öffnungszeiten geändert: Gera, Heinrichstraße 4**“ |
| „Mo bis Fr 9 bis 17 Uhr, **Mittwoch zu**“ | Mittwoch bleibt offen und buchbar, Zeile „Öffnungszeiten Mo–Fr“ |
| „Ich habe eine Bar“ | „Diese Branche kenne ich noch nicht“, obwohl es die Vorlage gibt |

- „kannst du die preise rausnehmen“ ergibt jetzt „Das ist schon auf der Seite“, die Preise bleiben.
- *Lösung:* „heißt …“, „Name ist …“ jederzeit als Umbenennung verstehen, Sätze mit Verb oder Preis nicht als Namen übernehmen, bei Zweifel „Soll dein Unternehmen wirklich … heißen?“ fragen.

### N5. Hoch: Menüpunkte und Vor-Ort-Termine führen ins Leere
- **Vermessung:** Menü „**Auftrag**“ → „Vom Auftrag zum Plan“ (Ablauf) statt zum Auftragsformular.
- **Maler:** „**Referenzen**“ → „Unsere Arbeit“, eine Leistungsliste. Referenzen gibt es nicht. **Nagelstudio:** „**Galerie**“ → „Im Studio“, ohne ein Bild. **IT:** „Wartung“ → Anfrageformular statt „Wartungspakete“.
- **Nach dem Entfernen eines Bausteins bleibt der Verweis stehen:** Taxi „Entferne die Preise“ → Hauptknopf „**Preise ansehen**“ führt zu „Was Sie von uns bekommen“. Vermessung „Ablauf löschen“ → „Ablauf“ und „Auftrag“ springen zu den Leistungen.
- **Hochzeitsplaner:** Die „**Locationbesichtigung**“ (90 Minuten) wird gebucht, **ohne nach dem Ort zu fragen**. Beim „Kennenlernen im Büro“ steht auf der ganzen Seite keine Büroadresse.
- *Lösung:* Menüziele je Branche fest hinterlegen, beim Entfernen Menü und Hauptknopf mitziehen, „Besichtigung“ als Vor-Ort-Termin werten.

## Weitere Mängel

**Seiten**
- **Eventagentur, 320 px:** In der Preiskarte ragen „nach Angebot“ und „Planung und Durchführung bis zum Abbau“ bis 347 px und sind abgeschnitten. Kennzahl „**20** / bis 800 Gäste planbar“ liest sich falsch. Gästezahl 0 und 3 Millionen sowie heutiges Datum gehen durch.
- **Vermessung, 390 px:** Überschriften brechen mitten im Wort: „VERMESSUNGSAUFTR / AG ANFRAGEN“, „LEISTUNGSÜBERSICH / T“. Leistungen stehen doppelt auf der Seite, fünf Karten mit demselben Kartensymbol. „Leistung“ ist Freitext statt Auswahl, Grundstück „x“ wird angenommen. Eine Frist am Samstag wird als „geschlossen“ abgelehnt, obwohl eine Frist kein Besuchstermin ist.
- **Taxi:** Abholadresse „x“ und Abholadresse = Zieladresse werden angenommen. Die Seite verspricht „Nachts nach Absprache“, das Formular sagt um 03:15 „nachts ist niemand erreichbar“. Zeichnung statt Foto.
- **Maler:** „Wunschzeitraum“ ist ein einzelnes Datum. 0 und 9.000.000 qm gehen durch.
- **Kfz-Gutachter:** Kennzeichen „???“ und Unfalldatum 1950 gehen durch. „14 Jahre Praxis“ ist nicht als Beispiel gekennzeichnet.
- **IT:** „Dringlichkeit“ ist Freitext.
- **Hochzeitsplaner:** zwei fast gleich lautende Formulare direkt untereinander („Kennenlerngespräch anfragen“ und „… buchen“). Gästezahl 0 und 2,5 möglich.
- **Nagelstudio:** Karfreitag und Himmelfahrt sind buchbar.
- **Alle:** „Anrufen“ verdeckt am Handy Überschriften oder Text. Impressum mit Platzhaltern (gekennzeichnet).
- „Preise hinzufügen“ ergibt beim Vermessungsbüro die Tarife „Basic 9 €, Pro 29 €, Team 79 €“ (in der Vorschau als Beispieltext benannt, für Besucher sichtbar).

**Wunsch-Assistent, 30 Kurzsätze:** 13 passend, 1 falsch („Kleingartenverein“ → Sportverein), 1 allgemeine „Praxis“ (Ergotherapie), 6 nur Allgemeinseite trotz nahe liegender Vorlage („Nägel machen“, „Firmenfeiern organisieren“, „Vermesser“, „Gitarrenlehrer“, „Sushi-Bar“, „Fensterputzer“), 9 ehrlich unbekannt. „**Gold**schmiede“ wird als Farbwunsch Gelb gelesen. Unbekannte Branchen erhalten vier Bausteine.

**Akquise, 23 Gegenproben:**
- **6 von 15 fremden Firmen fälschlich gesperrt:** „Malerbetrieb“ sperrt „Malerbetrieb Yilmaz“, „Salon Anna“ sperrt „Salon Annabell“, „Autohaus Berger“ sperrt „Autohaus Bergermann“, `mailbox.org`, `kabelmail.de`, „Gasthof zur Post“ Ulm sperrt Lindau.
- **4 von 8 Umgehungen gelingen:** „Neumann Taxi“, „Café Süd“ → „Cafe Sued“, Durchwahl, `shop.`-Adresse.
- `null` oder `[null]` in einem Speicher und `{}` in der Sperrliste: Reiter öffnet weiter nicht. `431 123456` geht an `wa.me/431123456`. „Ich habe Ihnen einen … Entwurf … vorbereitet“ steht in jeder Nachricht, „xxx“ genügt als Absender.
- Wird nur der Status zurückgesetzt, fehlt WhatsApp weiter ohne Erklärung.

## Zahlen Kunden-Admin (nur Regelwerk)

| Ergebnis | Alltag (104) | Fallen (37) | Bewertung 34: Alltag (92) / Fallen (34) |
|---|---|---|---|
| richtig | 37 (36 %) | 1 (3 %) | 49 % / 15 % |
| **angenommen, aber falsch oder unvollständig** | **4 (4 %)** | **8 (22 %)** | 12 % / 56 % |
| ehrlicher Hinweis | 4 (4 %) | 5 (14 %) | 2 % / 6 % |
| nicht verstanden | 59 (57 %) | 23 (62 %) | 37 % / 24 % |

- **Die Sätze sind andere als in 34**, die Spalten sind nur ein Hinweis. Meine Alltagssätze sind freier formuliert, daher mehr „nicht verstanden“. Einzelne Zuordnungen sind Ermessenssache.
- **Gleiche Sätze:** Von den 34 Fallensätzen aus Bewertung 34 sind nach meiner Zählung noch 13 falsch oder widersprüchlich angenommen (dort 19). Das ist ein belegter, aber begrenzter Fortschritt.
- Bei etwa sieben Fallensätzen war „nicht verstanden“ das bestmögliche Ergebnis. „Öffnungszeiten hinzufügen“ zählt als Hinweis, obwohl er unpassend ist („dieser Baustein ist auf der Seite nicht vorhanden“).
- Falsch angenommene Fallen außer N1 bis N3: „Kann man die Farbe auf grün ändern oder ist das zu viel?“ färbt grün, „Die Telefonnummer 0711 112233 ist falsch, bitte löschen“ **trägt sie ein**, „Adresse vom Kunden ist Hauptstraße 5“ landet als „vom Kunden ist Hauptstraße 5“ auf der Seite.
- Häufige Alltagssätze ohne Verständnis: „Samstags sind wir von 10 bis 14 Uhr da“, „Komplettplanung **ab** 4.200 Euro“, „Flughafentransfer 49 Euro“, „**Adresse ändern:** Königstraße 12 …“, „Neue Nummer 0911 445566“, „Telefon **ändern in** 0221 667788“, „**Überschrift ändern:** …“, „Überschrift soll heißen: …“, „Kennzahlen raus“, „Wir haben uns umbenannt in …“, „**Der Betrieb** heißt jetzt …“, „**Unser Büro** heißt jetzt …“, „Farbe dunkelgrün“, „Tim Albrecht ist nicht mehr dabei“, „Mach es blau“.

## Was funktioniert

- Kein JavaScript-Fehler in den acht Exporten, kein waagerechter Seitenüberlauf bei 1280, 390 und 320 px (abgeschnittener Text siehe Eventagentur). Alle Hauptknöpfe im Kopfbereich der acht Vorlagen führen zum passenden Abschnitt.
- Nagelstudio-Buchung: Sonntag, Samstagsschluss, Vergangenheit, Uhrzeit heute vorbei, Dauer 90 Minuten, Weihnachten, belegte Uhrzeit, Telefon „abc“, fehlende Einwilligung richtig.
- Taxi: Uhrzeit heute vorbei, Ende 22 Uhr und Vergangenheit richtig. Gegenüber Bewertung 29 deutlich besser.
- Neue Zeiten mit zwei Fenstern, einzelne Tage und Bereiche wurden in Anzeige **und** Buchung richtig übernommen.
- Verneinungen erhalten verständliche Antworten.
- Fünf Projekttests (Tage, Prompt, Gespräch, Akquise, Termin) meldeten keine Fehler. Sie liefen gegen den **Arbeitsstand**, nicht gegen die geprüfte Kopie, und sagen daher über diese nichts aus.

## Empfohlene Reihenfolge

1. **N2:** Anschrift mit „@“ nie übernehmen. Eine Bedingung.
2. **N3:** „mehr/weniger“ und abweichender Zeitraum: nachfragen.
3. **N1:** Sperre vor jeden Zeitweg, bei Warnung nichts schreiben.
4. **N5 und N7 aus 34:** Menüziele fest hinterlegen, „Platz sichern“ und „Bücher entdecken“ (seit 33 offen).
5. **N4:** Name jederzeit änderbar.
6. Titel, Impressum und Datenschutz beim Umbenennen mitziehen.
7. Häufige Alltagssätze aus der Liste oben ergänzen.

## Nicht geprüft

Echtes Sprachmodell, echte Standortsuche, echte Geräte, Safari, Firefox, Mikrofon, echter Versand, Server, Domain, „Neu aus Website“, Kundenliste, Social Media, „Website bearbeiten“, Datei-Upload, Admin am Handy, die jeweils anderen drei Stile. „mm/dd/yyyy“, „Choose Files“ und die Ersatz-Serife bei „minimal“ kommen vom Prüfbrowser und wurden nicht gewertet. Rechtliches ist keine Rechtsberatung.
