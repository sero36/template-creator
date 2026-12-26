# Bewertung 28: unabhängige Prüfung mit acht anderen Branchen, Nachprüfung von Bewertung 27, Wunsch-Assistent und Reiter am Handy (26.12.2026)

**Geprüfter Stand:** `index.html`, md5 `6c800636e79b55dd7fa31555be0b4cd3` (Commit `254d5caba`), eingefrorene Kopie unter `/tmp/bew28`. Während der Prüfung wurde `index.html` im Arbeitsordner von anderer Seite geändert (nicht committet). Dieser neuere Stand ist **nicht** bewertet.

**Verfahren:** Raster wie Bewertung 27 (9 = kaum Mängel, 7 = solide, 5 = durchschnittlich).
- Acht Branchen, die in den Bewertungen 25 bis 27 nicht vorkamen, zwei pro Stil. In älteren Bewertungen können sie vorkommen.
- Export über `http://tc.test/` mit Playwright/Chromium, Fotos geladen. Desktop 1280 px als ganze Seite angesehen, bei 390 und 320 px die Kopfbereiche. Überlauf bei allen drei Breiten gemessen.
- 77 Prompt-Wünsche übernommen, danach die Kundenseite neu geladen und die Unterschiede abgelesen.
- Uhrzeit der Prüfung: Samstag, 26.12.2026, etwa 14:10 Uhr (UTC).

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt |
|---|---|---|---|---|---|
| kfz-gutachter_klassisch | 7 | 3 | 6 | 6 | **5,50** |
| schreinerei_klassisch | 7 | 4 | 6 | 6 | 5,75 |
| dachdecker_bold | 7 | 6 | 7 | 7 | **6,75** |
| kosmetikstudio_bold | 7 | 6 | 7 | 6 | 6,50 |
| juwelier_minimal | 6 | 5 | 6 | 6 | 5,75 |
| fahrschule_minimal | 6 | 5 | 6 | 7 | 6,00 |
| bar-cocktail_glas | 7 | 5 | 6 | 6 | 6,00 |
| sportverein_glas | 6 | 5 | 6 | 6 | 5,75 |
| **Durchschnitt** | **6,63** | **4,88** | **6,25** | **6,25** | **6,00** |

**Gesamtnote 6,00** (Bewertung 27: 6,03), also praktisch unverändert, bei anderen Branchen. Mehrere alte Mängel sind behoben. Dagegen stehen zwei kritische Fehler: Das Gutachter-Formular nimmt kein echtes Unfalldatum an (N1), und Preise ab 1.000 € werden falsch angezeigt (N2).

Nicht in der Note: **Domain 6/10** (vorher 6), **Neu aus Website 4/10** (4), **Kundenliste 6/10** (6), **Wunsch-Assistent 5/10** (5), **Hauptreiter am Handy 5/10** (neu).

## Die zwei Rückmeldungen des Inhabers

**„Im Kunden-Admin sind die Reiter weg“: teilweise behoben.**
- Direkt nach dem Antippen sind bei 390 und 360 px alle drei Reiter sichtbar und klickbar, der Rückweg funktioniert.
- **Nach dem Wischen verschwinden sie wieder**, im Kunden-Admin und in „Unser Admin“ (N3). `test_reiter.js` prüft nur den Zustand vor dem Wischen.

**„Ich habe ein Gutachten, ich will das Template rot“: teilweise behoben.**
- Gutachter und Rot werden erkannt und angewendet.
- Gebaut wird aber die alte Kurzvorlage ohne Foto, nicht die fertige Katalogvorlage „Kfz-Gutachter“ (N4). Auch dieses Formular lehnt ein vergangenes Unfalldatum ab (N1).
- Derselbe Satz im Kunden-Admin („Ich will das Template rot haben“) wird nicht verstanden. „Mach die Farbe rot“ klappt.

## Sind die Mängel aus Bewertung 27 behoben (N1 bis N8)?

| Nr. | Ergebnis | Beleg |
|---|---|---|
| N1 Sortimentspreis | **teilweise, mit neuem Fehler** | „Straight Jeans kostet 89,90 €“: Seite zeigt 89,90 €. Negroni, Perlenkette, Klasse B ebenso. Ab 1.000 € mit Tausenderpunkt falsch (N2 unten). |
| N2 Öffnungszeiten ganze Woche | **nicht behoben** | Zahnarzt „Mo-Do 8-18, Fr 8-14“: Montag bis Donnerstag weiter nur 08:00–11:00 (7 statt 12 Zeiten). Friseur Di–Fr 4 statt 10. Neu ist nur ein Hinweistext, der das ankündigt. Doppelte Zeilen bleiben (N5 unten). |
| N3 Tag geschlossen | **teilweise** | Yoga „Mittwoch geschlossen“: Hatha Yoga am Mittwoch nicht mehr buchbar, behoben. „Dienstag und Mittwoch geschlossen“ schließt weiter nur Mittwoch, ohne Hinweis. Wieder öffnen macht den Tag nicht buchbar. |
| N4 Reservierung, Mietwagen | **weitgehend behoben** | Restaurant: Montag, Di 23:30, Di 16:00, heute 06:00 abgelehnt. Mietwagen: Sonntag 18:00, heute 08:00 (vor Öffnung) und Samstag nach „Samstag geschlossen“ abgelehnt. Offen: Restaurant nimmt heute 12:00 um 14 Uhr noch an. Mo 08:00 bis Di 18:00 rechnet weiter **einen** Tag. |
| N5 Shop | **teilweise** | Hinweis zu MwSt., Versandkosten und Widerruf ist da. Offen: Knopf „Bestellung absenden“, im Warenkorb keine Versandkosten (obwohl versprochen), „in sechs Farben“ ohne Farbwahl, „Sichere Zahlung“ ohne Zahlung. |
| N6 Neu aus Website | **teilweise** | Telefon und E-Mail bleiben in der Fußzeile, Zeiten und Adresse kommen an, wenn sie im Kurzformat stehen. Firmenname und ausgeschriebene Zeiten weiter falsch (N6 unten). |
| N7 Trennstriche | **behoben** | `hyphens: manual`, bei 320 und 360 px keine zerrissenen Überschriften. |
| N8 Prompt zerstört Daten | **teilweise** | E-Mail ändert nur noch die E-Mail. „Entferne den Preis für Balayage“ löscht weiter den ganzen Preisbereich. „Überschrift auf Willkommen und mach die Farbe blau“ ergibt weiter die Überschrift „Willkommen und mach die Farbe blau“. |

**Bilanz: 1 behoben (N7), 1 weitgehend (N4), 5 teilweise (N1, N3, N5, N6, N8), 1 nicht behoben (N2).** Die Commit-Texte nennen alle als bearbeitet.

Auch offen aus Bewertung 27: Warenkorb-Knopf 3 px zu schmal bei 390 px (alle acht Artikel). Terminformular nimmt Telefon „abc“ an (Dachdecker, Kosmetik, Juwelier; im Admin steht „e@t.de · abc“). Karfreitag 2027 buchbar, Ostermontag beim Dachdecker. `müller-optik.de` wird abgelehnt. Die Seitenbeschreibung für Suchmaschinen fehlt in allen acht Exporten.

## Neue Mängel

### Kritisch

**N1. Gutachter-Formular lehnt jedes vergangene Unfalldatum ab.**
- *Nachstellen:* Kfz-Gutachter, Pflichtfeld „Unfalldatum“ 14.12.2026 → „‚Unfalldatum‘ liegt in der Vergangenheit. Bitte ein Datum ab heute wählen.“ Unfall heute (Samstag): „Am gewählten Tag ist geschlossen.“ Ein **zukünftiger** Montag wird angenommen.
- Damit kann praktisch kein Geschädigter ein echtes Datum absenden. Das ist der Hauptzweck der Seite.
- Gleiche Ursache in der Fahrschule: „Geburtsdatum“ 05.05.2008 wird abgelehnt (dort freiwillig).
- *Ursache:* `wireForms` behandelt jedes Datumsfeld als Wunschtermin. Die Prüfung auf Öffnungstage (Bewertung 27 N4) kam hinzu.
- *Lösung:* Feldart unterscheiden: Unfall-, Schaden- und Geburtsdatum nur bis heute, ohne Öffnungstage. *Folgerung aus dem Code, nicht bedient:* Auch „Umzugsdatum“, „Gewünschte Frist“ und „Wunschstart“ sollten nicht an Öffnungstagen hängen.

**N2. Preise ab 1.000 € erscheinen auf der Kundenseite um Faktor 1000 zu klein.**

| Wunsch | Meldung | Kundenseite |
|---|---|---|
| Einbauschrank unter Dachschräge kostet 2.400 € | geändert auf 2.400 € | **2,40 €** |
| Massivholz-Esstisch kostet jetzt 1.290 Euro | geändert auf 1.290 € | **1,29 €** |
| Reihenhaus mit Garten kostet 675.000 € | geändert auf 675.000 € | **675,00 €** |
| Straight Jeans kostet 1.089,90 € | geändert auf 1.089,90 € | **1,09 €** |

- *Ursache:* Der neue Abgleich in `apply()` liest den Text mit `parseFloat`, der Tausenderpunkt gilt als Komma. Der Fehler entstand mit der Reparatur von Bewertung 27 N1.
- *Lösung:* im Katalog eine reine Zahl speichern. Test auf den sichtbaren Preis mit Tausenderpunkt ergänzen.

### Hoch

**N3. Hauptreiter verschwinden am Handy nach dem Wischen.**
- *Nachstellen (390 px, nachgebildete Wischgeste):* Gutachter laden → Kunden-Admin → nach oben wischen. Die Reiter liegen danach 512 px, nach drei Wischern 1.441 px über dem Bildrand. „Unser Admin → Domain“: 1.414 px. Oben schaut die dahinterliegende Kundenseite heraus.
- Zurückwischen holt die Reiter wieder, das ist aber nicht erkennbar.
- *Ursache:* Die Bereiche sind fest positioniert, die Kopfzeile nicht. Gescrollt wird die verdeckte Seite dahinter.
- *Lösung:* Kopfzeile `position: sticky` und Seite sperren, solange ein Admin-Bereich offen ist.

**N4. Wunsch-Assistent: Farbe ja, Rest nur teilweise.** 17 Sätze geprüft.
- *Falsche Vorlage:* Gutachter, Dachdecker und Zahnarztpraxis bekommen die alte Kurzvorlage ohne Foto, obwohl fertige Katalogvorlagen existieren. „Ich habe eine Bar“, „Schreiner“ und „Imbiss“ gelten als unbekannt. Bar und Schreinerei stehen im Katalog.
- *Verneinung:* „Ich will nicht rot, lieber blau. Ich bin Schreiner“ ergibt eine **rote** Seite mit dem Firmennamen „**Ich will nicht rot**“.
- *Erste Farbe gewinnt:* „roten Oldtimer … Auftritt in blau“ wird rot.
- *Wunsch wird Werbetext:* Überschriften „Ich will eine rote Seite“, „Bar in Köln, lila, dunkel, Gäste sollen reservieren“.
- *Überhört:* Telefon 0431 556677, „geöffnet Mo-Fr 10-19“, „ohne Preise“ (Preise trotzdem da), „Klasse B kostet 450 €“, „Glas-Stil“, „dunkelblau“, Ort (Bonn bekommt eine Essener Adresse). Es gibt keinen Hinweis darauf.
- *Name:* Aus „Wir sind der SV Grünwald“ wird „Der SV Grünwald“, mit `kontakt@dersvgruenwald.de`.
- *Kontrast:* Das Rot #e5484d bis #f2994a hat mit weißer Knopfschrift nur 3,91:1 bis 2,23:1. Der Prompt im Admin lehnt Farben unter 4,5:1 ab, der Assistent nicht.

**N5. Öffnungszeiten widersprechen sich nach der Änderung.**
- Gutachter „Mo-Do 8-18, Fr 8-14“: Seite zeigt **Mo–Fr 8–17**, Mo-Do 8–18 und Fr 8–14 untereinander. Dachdecker ebenso.
- Bar „Do-Sa 19-4 Uhr“: „Di–Do 18–1“ und „Fr–Sa 18–3“ bleiben stehen.
- Kosmetik „Freitag 9-14 Uhr“: „Di–Fr 9–18“ bleibt, Freitag bleibt bis 17:00 buchbar (mit Hinweis).
- Sportverein „Montag geschlossen“: „Tischtennis Mo 19–21 Uhr“ bleibt stehen.
- *Ursache:* Verglichen wird die Tagesbezeichnung als Text. Die Aufteilung von Bereichen gibt es, aber nur für „geschlossen“.

**N6. „Neu aus Website“ erfindet Angaben und nimmt den falschen Namen.** Zwei selbstgebaute Seiten:
- *„Goldschmiede Kronberg | Trauringe in Mainz“:* Firmenname wird „**Trauringe in Mainz**“. Meldung: „Nichts – alle erkannten Ziele sind abgedeckt“. Die Katalogvorlage Juwelier wird nicht benutzt.
- *„Startseite - Fahrschule Blinker, Leipzig“:* „Büro: Montag bis Donnerstag 15 bis 19 Uhr“ und die echte Adresse fehlen. Stattdessen stehen **erfundene** Zeiten (Mo–Fr 8–18, Sa 9–13) und „Musterstraße 1, 12345 Musterstadt“ auf der Seite. Beide Preise fehlen. Der Hinweis „nicht richtig verstanden“ erscheint, nennt die erfundenen Zeiten aber nicht.

**N7. Bar: Reservierung nach Mitternacht unmöglich.** Geöffnet Freitag und Samstag bis 3 Uhr. 00:30 und 01:30 werden abgelehnt: „nachts ist niemand erreichbar“. Die feste 6-Uhr-Grenze greift vor den Öffnungszeiten.

### Mittel

- **N8. Knöpfe mit falschem Ziel.** Bar „Platz sichern“ (Hauptknopf im Menü) springt zu „Was dich erwartet“ statt zum Formular, das noch 1.500 px tiefer liegt. Schreinerei „Projekte“ führt zum Formular statt zu „Referenz-Projekte“. „Kontakt“ führt bei Schreinerei, Fahrschule und Sportverein zum Formular, obwohl Adresse und Zeiten vorhanden sind. Sportverein „Termine“ führt zum Formular statt zu „Trainingszeiten“.
- **N9. Preiszusätze und Zweitpreise.** Sportverein „Kinder und Jugend kostet 9 € pro Monat“ zeigt danach nur „9 €“, ebenso „Familie“. Fahrschule: „Fahrstunde 45 Minuten 62 €“, Preisliste weiter „Fahrstunde 58 €“.
- **N10. „Lösche Paul Hartwig aus dem Team“ löscht das ganze Team.** Gleiche Art wie „Entferne den Preis für …“. Die Vorschau nennt es, warnt aber nicht.
- **N11. Juwelier „Buchen“ an Schmuckstücken.** Man bucht keinen Ring. Der Knopf springt zur Terminbuchung, dort steht „Beratung Trauringe“, auch nach Klick auf „Solitärring“. Das Stück geht verloren.
- **N12. Einfache Sätze scheitern.** „Unsere Adresse ist jetzt …“, „Ändere den Namen in …“, „Samstag 9-13 Uhr geöffnet“, „Der Jasmin Sour ist jetzt 12 €“, „Entferne die Kundenstimme“, „Entferne die Terminbuchung“.
- **N13. Plausibilität.** Sportverein: Alter 900 wird angenommen. Fahrschule: Klasse „XYZ“. Kennzeichen „???“. Termin am 07.01.2031 buchbar.

### Niedrig

- **N14.** Bei 320 px ragt „Behandlungen ansehen“ über den Knopfrand (Kosmetik). „Anrufen“ berührt den Hauptknopf (Gutachter, Bar).
- **N15.** Bei 320 px ist der Reiter „Kundenwebseite“ in „Unser Admin“ links um 17 px abgeschnitten. Das Reiterfeld ist nur 28 px hoch, für den Daumen zu klein (Richtwert 44).
- **N16.** Alle Kollektionskarten beim Juwelier zeigen denselben Ring, auch Ketten und Ohrringe. Alle Cocktails zeigen dasselbe Glas, alle Fahrschulkarten dasselbe Auto. Die Verläufe Braun-Grün wirken trüb.
- **N17.** Gutachter-Foto zeigt eine Werkstatt, keine Begutachtung. Sportverein zeigt einen leeren Platz ohne Menschen.
- **N18.** Sportverein „14 € pro / Monat“ zweizeilig in Riesenschrift, nur die erste Karte einzeilig.
- **N19.** Kundenliste: Zweimal „Gutachterbüro Yilmaz“ ohne Hinweis auf die Doppelung. Der Pfad wird richtig unterschieden (`-2`).

## Prompt-Änderung in Zahlen (77 Wünsche, acht Branchen)

| Ergebnis | Anzahl |
|---|---|
| angenommen und richtig | 27 |
| **angenommen, aber falsch, unvollständig oder widersprüchlich** | **17** |
| angenommen, unvollständig mit ehrlichem Hinweis | 3 |
| nicht verstanden oder abgelehnt | 30 |

17 von 47 angenommenen Änderungen (36 %) sind fehlerhaft (Bewertung 27: 41 %). Die Sätze hat der Prüfer ausgewählt, einzelne Zuordnungen sind Ermessenssache. Es ist keine Kundenstatistik. Die Wünsche der Nachprüfung von Bewertung 27 und die Immobilien-Beispiele sind nicht mitgezählt.

## Was funktioniert

- Kein JavaScript-Fehler, kein waagerechtes Scrollen bei 320, 390 und 1280 px in allen acht Seiten.
- Aufgeräumte, lesbare Seiten mit klarem ersten Eindruck. Dachdecker und Fahrschule sehen auch ohne Foto fertig aus.
- Terminbuchung im Auslieferungszustand: Ruhetage, kürzerer Samstag, belegte Zeiten und feste Feiertage stimmen, mit Vorschlag für den nächsten freien Tag.
- Öffnungszeiten in Reservierung und Mietwagen greifen jetzt, auch bei zwei Zeitfenstern.
- Pflichtfelder, E-Mail, Datenschutz und Telefon in Anfrageformularen werden geprüft. Falsche PIN wird abgelehnt.
- Telefon und E-Mail per Prompt, auch beide in einem Satz, dazu „Seite dunkel“ und einzelne geschlossene Tage.
- Domain-Check: belegt, frei und „nicht prüfbar“ sauber getrennt, Umlaute in Firmennamen werden umgesetzt.

## Empfohlene Reihenfolge

1. **N1 und N2 sofort.** Beide sind klein im Eingriff und groß im Schaden.
2. **N3:** Kopfzeile fest, Test mit echter Wischgeste.
3. **N4:** Katalogvorlage immer vor der Kurzvorlage, Verneinung beachten, Wunschsatz nie als Name oder Überschrift.
4. **N5 mit Bewertung 27 N2:** eine Funktion, die Tagesbereiche für alle Wünsche aufteilt, dazu Terminzeiten je Tag statt eines gemeinsamen Fensters.
5. **N6:** ohne gefundene Zeiten und Adresse den Baustein weglassen, nichts erfinden.
6. **N7, N8, N10.**

**Zur Arbeitsweise:** Wieder wurde der genannte Beispielsatz repariert, nicht die Fehlerart. Der Preis-Test nutzt 9,90 €, der Reiter-Test wischt nicht, der Test „Freitag 9–14“ nutzt eine Branche, in der Freitag schon eine eigene Zeile hat.

**Einschätzung (Schätzung):** Mit N1 bis N7 behoben halte ich rund 6,7 bis 6,9 für realistisch.

## Nicht geprüft

Echte Geräte (die Wischgeste ist in Chromium nachgebildet), Safari, Firefox, echte KI, Mikrofon, Live-Abfrage bei `rdap.org` (Antworten nachgebildet), Server und Veröffentlichung, E-Mail-Versand, Social Media, Foto-Upload, Verlauf und Wiederherstellen, „Website bearbeiten“ im Kunden-Admin, die drei jeweils anderen Stile, der untere Teil der Seiten am Handy (nur gemessen, nicht angesehen). „mm/dd/yyyy“, „Choose Files“ und die Ersatz-Serife bei „minimal“ kommen vom Prüfbrowser und wurden nicht gewertet. Testsuiten wurden teilweise gelesen, nicht ausgeführt.
