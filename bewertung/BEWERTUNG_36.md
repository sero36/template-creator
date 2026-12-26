# Bewertung 36: unabhängige Prüfung mit acht Varianten, Kunden-Admin, Menüs, Gespräch, Akquise, Wunsch-Assistent (26.12.2026)

**Geprüfter Stand:** `index.html`, md5 `fa1d8270e419148f0e5e781322722f97` (eingefrorene Kopie, am Ende unverändert).

**Verfahren:** Raster wie Bewertung 35 (9 = kaum Mängel, 7 = solide, 5 = durchschnittlich).
- Acht Branchen, die in 33 bis 35 nicht in der Notentabelle stehen, jeweils in einem Stil, der laut den Berichten noch nie benotet wurde.
- Export über `TC.exportHtml`, Playwright/Chromium, 1280, 390 und 320 px. Bei 1280 und 390 px ganze Seiten angesehen, bei 320 px nur gemessen (Überlauf, abgeschnittener Text, Wortbruch).
- Kunden-Admin: 92 Alltagssätze, 36 Fallensätze, 43 Nachprüf- und Eingrenzungssätze. Jeder Satz in einem frischen Browser übernommen und auf der Seite verglichen, bei Zeiten zusätzlich die **buchbaren** Zeiten.
- 16 Gespräche ohne Sprachmodell, 8 Gegenproben zur Zeitenfrage, 7 Gespräche mit simuliertem Sprachmodell, 26 Gegenproben zur Akquise-Sperre, 35 Kurzsätze im Wunsch-Assistenten (30 neu, 5 aus Bewertung 35).
- Auffälligkeiten mit Verdacht auf Rückschritt habe ich gegen den Stand von Bewertung 35 gegengetestet.

**Nur simuliert oder gar nicht belegt:** echtes Sprachmodell (feste Antworten eingespielt), echte Spracheingabe (Diktatfehler wurden getippt), Server und Versand („Die Bestätigung folgt per E-Mail“ ist nur ein Text), Video. Im Kunden-Admin war kein Modell verbunden, alle Zahlen dort gelten nur für das Regelwerk.

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt |
|---|---|---|---|---|---|
| psychotherapie_klassisch | 7 | 7 | 6 | 6 | **6,50** |
| physiotherapie_bold | 6 | 7 | 6 | 5 | 6,00 |
| umzug-transport_bold | 7 | 5 | 5 | 6 | **5,75** |
| tierarzt_klassisch | 7 | 6 | 7 | 6 | **6,50** |
| hotel-pension_minimal | 6 | 6 | 6 | 6 | 6,00 |
| rechtsanwalt_minimal | 7 | 6 | 5 | 6 | 6,00 |
| versicherungsmakler_glas (ohne Foto) | 6 | 6 | 6 | 6 | 6,00 |
| baeckerei_glas | 7 | 5 | 7 | 6 | 6,25 |
| **Durchschnitt** | **6,63** | **6,00** | **6,00** | **5,88** | **6,13** |

**Gesamtnote 6,13** (Bewertung 35: 6,19). Andere Branchen, daher kein belegter Rückschritt der Templates, aber auch **kein Fortschritt**. Die Korrekturen seit 35 betreffen Kunden-Admin, Menüziele und Akquise.

Getrennt, nicht in der Gesamtnote:

| Bereich | Note | Bewertung 35 | Begründung |
|---|---|---|---|
| **Gespräch** | **4/10** | 5 | Schwerer Fehler im Hauptweg (N1). Er war im Stand von 35 schon da, wurde dort aber nicht gefunden. |
| **Akquise** | **5/10** | 6 | Weniger Fehlalarme, dafür leichter zu umgehende Sperre (N3) |
| **Wunsch-Assistent** | **5/10** | 6 | 11 von 35 passend. Meine Sätze waren schwerer, kein Rückschritt belegt. |

## Nachprüfung der Fehler aus Bewertung 35

| Fehler | Status | Beleg |
|---|---|---|
| „Mailadresse: …“ überschreibt die Anschrift | **behoben** | 8 Schreibweisen geprüft, nur die Mail ändert sich |
| „Öffnungszeiten Mo-Fr **ab 9 Uhr**“ | **behoben** | Hinweis, nichts wird geändert (Tierarzt, Friseur, Kosmetik) |
| „Öffnungszeiten: Montag Ruhetag, Di bis Sa …“ | **behoben** | Montag ist nicht mehr buchbar |
| „Mo-Fr **0900-1800**“, „Di-Sa **10 bis 6**“ | **nicht behoben** | buchbar ab 00:00 bzw. bis 23:30 |
| „Habt ihr samstags geschlossen? Nein.“ | **nicht behoben** | Samstag wird geschlossen |
| „**10 Euro mehr**“, „3 Euro weniger“ | **behoben als Hinweis** | Bitte um neuen Gesamtpreis. „20% mehr“ und „um 10 Euro teurer“: nicht verstanden, nichts geändert |
| „1.690 Euro **im Jahr**“ | **behoben** | „1.690 € pro Jahr“, auch „jährlich“ |
| Menü „**Auftrag**“ (Vermessung) | **behoben** | führt zum Formular, ebenso Bar „Platz sichern“ |
| Menü „**Referenzen**“ (Maler) | **nicht behoben** | „Unsere Arbeit“, eine Leistungsliste |
| Menü „**Galerie**“ (Nagelstudio) | **nicht behoben** | „Im Studio“, kein Bild |
| IT „Wartung“, Buchhandlung „Bücher entdecken“ | **nicht behoben** | Anfrageformular bzw. Öffnungszeiten |
| Gespräch „**Ja & Wort**“ | **behoben** | auch im ersten Satz („… und heiße Ja & Wort“), dort aber noch `kontakt@hallo.de` |
| „lieber alles in dunkelblau“, „Fußleisten kosten 12 Euro“ als Firmenname | **behoben** | der Farbwunsch selbst wird aber nicht verstanden |
| „heißt Medibyte“ | **anders falsch** | Firma heißt jetzt wörtlich „**heißt Medibyte**“ |
| „Der Name ist doch …“, „Rosa Rose“, „Ich habe eine Bar“ | **nicht behoben** | nicht verstanden bzw. Branche unbekannt |
| „Gera, Heinrichstraße 4“ auf die Zeitenfrage | **teilweise** | keine falschen Zeiten mehr, aber „Ich habe sie nicht eingetragen. Wann habt ihr geöffnet? Und wann habt ihr geöffnet?“ |
| Titel, Impressum, Datenschutz beim Umbenennen | **nicht behoben** | siehe N4 |
| Menü nach dem Entfernen eines Bausteins | **nicht behoben** | siehe N4 |

## Die wichtigsten neuen Fehler

### N1. Kritisch: Wer die Zeitenfrage im Gespräch wie vorgeschlagen beantwortet, ist nur noch samstags buchbar
- **Schritte:** Gespräch öffnen → „Ich bin Friseur in Kiel“ → „Testhaus“ → „später“ → „0421 778899“ → **das Beispiel der KI selbst**: „Mo–Fr 9–18 Uhr, Sa 9–14 Uhr“.
- **Ergebnis:** Terminbuchung nur Samstag, **Montag bis Freitag ist nichts buchbar**. Auf der Seite steht als Tag „**Öffnungszeiten Mo–Fr**“ statt „Mo–Fr“.
- Bei **6 von 6** geprüften Branchen mit Terminbuchung (Friseur, Tierarzt, Physiotherapie, Zahnarzt, Autowerkstatt, Kosmetik mit „Di-Fr 9-18, Sa 10-14“).
- Im Friseur-Gespräch „Mo bis Fr 9 bis 17 Uhr, **Mittwoch zu**“: „Mittwoch zu“ fällt weg, und Montag bleibt nicht buchbar.
- Alle 59 Prüfungen in `test_gespraech.js` sind trotzdem grün, sie decken diesen Fall nicht ab.
- *Lösung:* Das vorangestellte Wort „Öffnungszeiten“ vor dem Lesen entfernen. Test ergänzen, der die buchbaren Tage im Export prüft.

### N2. Kritisch und neu seit 35: Die Tippfehlerkorrektur verfälscht Namen und Texte
Der Stand von 35 übernahm die vier ersten Sätze richtig, der neue Stand ändert den Inhalt:

| Satz (Kunden-Admin) | steht danach auf der Seite |
|---|---|
| Maler: „Firma heißt jetzt Malerbetrieb **Preiß**“ | „Malerbetrieb **Preise**“ |
| Maler: „Firma heißt jetzt Maler **Löscher**“ | „Maler **Löschen**“ |
| „Überschrift auf **Montage** vom Fachbetrieb ändern“ | „**Montags** vom Fachbetrieb **ändere**“ (35: „Montage vom Fachbetrieb ändern“) |
| „Überschrift auf **Farne** und Gräser ändern“ | „**Farbe** und Gräser ändere“ |
| Umzug: „**Montage** kostet 70 Euro“ | Preis richtig, Meldung „Preis „**Montags**“ geändert“ |

- Dazu Tierarzt: „Praxis heißt jetzt Tierarztpraxis **Dr. Preiß**“ → Firma „**Tierarztpraxis Dr**“ (am Punkt abgeschnitten).
- Gleichzeitig hilft die Korrektur bei „**Offnungszeiten**“ (O statt Ö) nicht, weil der erste Buchstabe gleich sein muss.
- *Lösung:* Nur das Befehlswort korrigieren, nie den Inhalt nach „heißt“, „auf“, „in“ oder „:“. O/Ö, A/Ä, U/Ü am Wortanfang gleich behandeln.

### N3. Hoch: Akquise-Sperre lässt dieselbe Firma leichter wieder zu (Rückschritt)
| 26 gleiche Gegenproben | Stand 35 | Stand 36 |
|---|---|---|
| fremde Firmen fälschlich gesperrt (12) | 9 | **3** |
| gesperrte Firma kommt wieder durch (14) | 5 | **9** |

- **Neu durchgelassen:** „Bäckerei Brandt“, Würzburg gesperrt → „Bäckerei Brandt.“ mit Ort „**97070 Würzburg**“, „Bäckerei Brandt **und Sohn**“, „Bäckerei Brandt **Filiale Zell**“, „Salon Anna **Inh. A. Krug**“. Ob „und Sohn“ dieselbe Firma ist, ist Ermessenssache, die Postleitzahl nicht.
- Weiter offen: „Neumann Taxi“, „Cafe Sued“, Durchwahl, `shop.`-Adresse, „Tierarztpraxis Vogel“ ohne „Dr.“.
- Weiter fälschlich gesperrt: `mailbox.org`, `kabelmail.de`, „Umzüge Schulze“.
- Der Reiter verspricht „wird nie wieder angeschrieben“. Das hält er so nicht.
- *Lösung:* Postleitzahl aus dem Ort entfernen, Wortreihenfolge egal, Zusätze (Sohn, Filiale, Inh., Dr.) ignorieren, bei Ähnlichkeit nachfragen statt still zulassen.

### N4. Hoch: Umbenennen und Entfernen hinterlassen alte Reste
- **Umbenennen** (Tierarzt, Bäckerei, Rechtsanwalt, Nagelstudio, 4 von 4): Kopf und Fußzeile neu, **Browsertitel, Impressum und Datenschutz zeigen weiter den alten Namen**. Im Gespräch umbenannt stimmt der Titel. Schritt: `#admin` → „Die Praxis heißt jetzt Tierpraxis am Deich“ → übernehmen → Impressum öffnen.
- **Entfernen:** Menüpunkt und Knopf bleiben stehen und springen woanders hin. „Auf nichts“ zeigte in 12 geprüften Seiten keiner.

| Satz | bleibt stehen | führt jetzt zu |
|---|---|---|
| Psychotherapie „Entferne den Ablauf“ | Menü „Ablauf“, Knopf „**So läuft es ab**“ | Was Ihnen wichtig sein kann |
| Physiotherapie „Entferne das Team“ | Menü „Team“ | Therapie, die zu Ihnen passt |
| Umzug, Versicherung, Taxi, Vermessung „Entferne den Ablauf“ | Menü „Ablauf“ | Leistungsübersicht |
| Taxi „Entferne die Preise“ | Menü „Preise“, Knopf „**Preise ansehen**“ | Was Sie von uns bekommen |
| IT „Entferne die Preise“ | Knopf „**Wartungspakete**“ | Unsere Leistungen |

### N5. Hoch: Formulare widersprechen dem Text der eigenen Seite
- **Umzug:** Seite sagt „Sa: Umzüge nach Absprache“, das Formular lehnt jeden Samstag mit „geschlossen“ ab. Für Umzüge der wichtigste Tag.
- **Bäckerei:** Seite sagt „Bis 17 Uhr am Vortag“, eine Bestellung für **heute** 11 Uhr wird angenommen, ebenso der 1. Weihnachtstag.
- **Tierarzt:** Ablauf und FAQ verlangen „Tierart bei der Buchung angeben“, ein Feld dafür gibt es nicht.
- **Versicherung:** „Rückruf gewünscht am“ geht ohne Telefonnummer durch.
- **Hotel:** Abreise am selben Tag wie Anreise wird angenommen.

### N6. Mittel: Menüziele der neuen Branchen
- **Umzug:** „**Angebot**“ → „Unsere Leistungen“, obwohl es das Angebotsformular gibt.
- **Rechtsanwalt:** „**Anwälte**“ → „Rechtsgebiete“. Auf der Seite wird kein Anwalt vorgestellt.
- **Hotel:** „Umgebung“ → „Dein Aufenthalt“. **Versicherung:** „Beratung“ → Ablauf statt Formular.
- `test_ziele.js` meldet alle Ziele als passend, weil es diese Wörter nicht streng prüft.

### N7. Mittel: Neue Zeiten werden gemeldet, aber nicht vollständig buchbar
- Physiotherapie „Mo bis Do 7 bis 19 Uhr“: Meldung „Zeiten 07:00–19:00“, buchbar weiter nur 07:30 bis 17:15.
- Tierarzt „9 bis 12 und 14 bis 17 Uhr“: 11:30, 14:00 und 14:30 fehlen.

## Zahlen Kunden-Admin (nur Regelwerk)

| Ergebnis | Alltag (92) | Fallen (36) | Bewertung 35: Alltag (104) / Fallen (37) |
|---|---|---|---|
| richtig | 34 (37 %) | 3 (8 %) | 36 % / 3 % |
| **angenommen, aber falsch oder unvollständig** | **2 (2 %)** | **10 (28 %)** | 4 % / 22 % |
| ehrlicher Hinweis | 3 (3 %) | 7 (19 %) | 4 % / 14 % |
| nicht verstanden | 53 (58 %) | 16 (44 %) | 57 % / 62 % |

- Andere Sätze als in 35, die Spalten sind nur ein Hinweis. Einzelne Zuordnungen sind Ermessenssache. **Das Alltagsverständnis ist praktisch unverändert.**
- Die Namensfehler aus N2 sind bis auf „Dr. Preiß“ getrennt geprüft und **nicht** in den Zahlen enthalten.
- Tippfehler: „Öffnungszeitn“, „Telefonummer“, „geschlosen“, „Adrese“ verstanden. „Offnungszeiten“, „Mitwoch nachmittag“, „Dinkelvolkornbrot“ nicht.

**Falsch angenommene Fallen:** „Diesen Freitag geschlossen wegen Fortbildung“ (dauerhaft zu), „Haben Sie samstags geschlossen? Das fragen mich ständig Kunden“ (Samstag zu), „Mo bis Fr 9 bis 6 Uhr“ (bis 23:30), „… gilt aber erst ab März“ (sofort), „Bitte nichts ändern, nur testen: Telefonnummer …“ (geändert), „Die Farbe Rot im Logo gefällt mir“ (Seite rot), „Sonntag Ruhetag, sonst täglich 6 bis 18“ („So geschlossen“ und darunter „sonst Mo–So 6–18“), „Landbrot kostet jetzt 520 Euro“ (ohne Rückfrage), „110 Euro pro Woche“ (Karte sagt weiter „pro Nacht“), „Dr. Preiß“. Außerdem kehrt der Hinweis zu „Entferne nicht das Zitat, sondern die Kennzahlen“ den Wunsch um: „Kennzahlen bleibt“.

**Häufige Alltagssätze ohne Verständnis:** „samstags haben wir jetzt geschlossen“, „Samstags von 8 bis 14 Uhr geöffnet“, „ab sofort montags zu“, „Butter-Croissant 2 Euro“, „Kleinumzug 420 Euro“, „Preis Allgemeine Sprechstunde 48 Euro“, „Lösche das Sauerteig-Baguette“, „neues produkt Zimtschnecke 2,40 Euro“, „ändere den Firmennamen in …“, „Wir heißen ab jetzt …“, „Titel ändern: …“, „Überschrift soll sein …“, „mach die seite blau“, „Zeig die Preise nicht mehr an“, „Wir haben vom 3. bis 14. August Urlaub“. „nimm die FAQ raus“ ergibt „FAQ gibt es schon“.

## Gespräch, Akquise, Wunsch-Assistent

**Gespräch (16 Verläufe):**
- „Schwarz Umzüge“ wird als Name abgelehnt (Farbwort), danach wird die Ortsantwort „**Leipzig**“ zum Firmennamen. „Schwarz Friseure“ nahm der Stand von 35 noch an, das ist neu.
- Sackgasse Logofrage: „mach ein grünes Logo“, danach werden Telefonnummer, Zeiten und Ort nicht verstanden.
- „Mo-Do 7:30 bis 18 Uhr, Fr bis 14 Uhr“ ergibt die Zeile „**Fr bis** · 14 Uhr“. „rund um die Uhr“ wird abgelehnt.
- „Name falsch, richtig ist Kfz-Meister Yilmaz“ und „neue Adresse …“ nicht verstanden, „Telefon stimmt nicht, 0201 334456“ richtig.
- In der Fußzeile steht der genannte Ort, im Adressblock weiter die Beispieladresse (Kanzlei Kiel: „Börsenstraße 21, Frankfurt am Main“).
- **Simuliert:** „ja“ setzt um. „ja mach das“, „jo passt“, „mach mal“, **„nein danke“** und „Nee, lieber nicht“ rufen das Modell nur erneut auf. „Ruf an: 0900 123456“, drei gelöschte Bausteine und Balayage 1 € werden nach „ja“ ausgeführt.

**Akquise, sonst:** `null` oder `[null]` in einem Speicher und `{}` in der Sperrliste: Formular öffnet weiter nicht. `431 123456` geht an `wa.me/431123456`. „Entwurf … vorbereitet“ steht in jeder Nachricht, „xxx“ genügt als Absender.

**Wunsch-Assistent (35):** 11 passend (z. B. Konditorei, Krankengymnastik, Kieferorthopäde, Entrümpelung), 1 falsch (Kleingartenverein → Sportverein), 2 allgemeine „Praxis“ (Logopädie, Paartherapie), 21 „kenne ich nicht“ mit vier bis fünf Bausteinen, darunter Möbelspedition, Eisdiele, Sushi-Bar, Finanzberater, „Nägel machen“, Gitarrenlehrer trotz naher Vorlage. „Goldschmiede“ färbt weiter gelb. „Ich möchte online Kerzen verkaufen“ → Firmenname „Ich möchte online Kerzen“.

## Weitere Mängel der Seiten

- **Physiotherapie, 390 px:** Knopf „BEHANDLUNGSARTEN“ ragt über seinen Rahmen (auch 320 px), Überschrift bricht mitten im Wort: „BEHANDLUNGSTERMI / N WÄHLEN“. Karfreitag buchbar.
- **Psychotherapie:** „Ihr Termin ist nur ein paar Klicks entfernt“ passt nicht zu einer Anfrage mit Wartezeit. Der wichtige Hinweis „keine Einzelheiten schildern“ steht erst **unter** dem Formular. Zweimal dasselbe Kartensymbol.
- **Umzug:** Adresse „x“, Auszug = Einzug, Menge „-3“ werden angenommen.
- **Hotel:** Zimmerkacheln ohne Bilder, fünfmal dasselbe Bettsymbol, Preise doppelt. Kein Auswahlfeld für das Zimmer.
- **Rechtsanwalt, Versicherung:** Rechtsgebiet und Versicherungsart sind Freitext („xyz“ geht durch).
- **Versicherung:** Zeichnung statt Foto, Name am Handy abgeschnitten („Schutzgarten Versicherungs…“).
- **Bäckerei:** Brot auf grünen Kacheln, Laugenbrezel mit Tortensymbol.
- **Bar:** Sonntag 01:00 Uhr weiter „geschlossen“. **Alle:** „Anrufen“ verdeckt am Handy Text.

## Was funktioniert

- Kein JavaScript-Fehler in den acht Exporten, kein waagerechter Seitenüberlauf bei 1280, 390 und 320 px. Alle Hauptknöpfe im Kopf führen zum passenden Abschnitt.
- Buchung Tierarzt und Physiotherapie: Ruhetage, frühes Ende Freitag/Samstag, Vergangenheit, Uhrzeit heute vorbei, belegte Uhrzeit, falsche Mail/Telefon, fehlende Einwilligung richtig. Weihnachten beim Tierarzt gesperrt.
- Admin aller acht Seiten: falsche PIN abgewiesen, 1234 öffnet, gesendete Anfragen und Termine erscheinen, alle Reiter öffnen, bei vier Seiten auch mit 390 px ohne Überlauf.
- Acht Projekttests, gegen eine **Kopie des geprüften Stands** ausgeführt, meldeten 0 Fehler. N1, N2 und N3 finden sie nicht.

## Empfohlene Reihenfolge

1. **N1:** Zeiten im Gespräch, betrifft den Hauptweg jeder neuen Seite mit Terminen.
2. **N2:** Korrektur auf Befehlswörter begrenzen.
3. **N3:** Postleitzahl und Namenszusätze in der Sperre.
4. **N4:** Titel, Impressum, Datenschutz, Menü und Knöpfe mitziehen (seit 34 bzw. 35 offen).
5. **N5:** Samstag beim Umzug, Vorbestellfrist, Tierart, Telefon beim Rückruf.
6. Fragesätze, „diesen“, „9 bis 6“, „0900“ nicht still übernehmen.
7. Alltagssätze: mehr als die Hälfte wird weiter nicht verstanden.

## Zusammenfassung

1. Gesamtnote **6,13** (35: 6,19). Kein belegter Fortschritt bei den Templates.
2. Beste: Psychotherapie und Tierarzt (6,50). Schwächste: Umzug (5,75).
3. **Kritisch:** Im Gespräch macht die von der KI vorgeschlagene Zeitenangabe nur den Samstag buchbar (6 von 6 Branchen). Älterer Fehler, erst jetzt gefunden.
4. **Kritisch, neu:** Die Tippfehlerkorrektur macht aus „Preiß“ „Preise“ und aus „Löscher“ „Löschen“.
5. Behoben: Mailadresse, „ab 9 Uhr“, „10 Euro mehr“ (als Hinweis), „im Jahr“, Menü „Auftrag“, „Ja & Wort“. Offen: „Referenzen“ und „Galerie“.
6. Kunden-Admin: 37 % richtig, 58 % nicht verstanden, 2 % falsch; bei Fallen 28 % falsch.
7. Alter Firmenname bleibt in Titel, Impressum und Datenschutz (4 von 4), Menüpunkte bleiben nach dem Entfernen stehen.
8. Akquise: Fehlalarme 9 → 3, aber Umgehungen 5 → 9 bei gleichen Gegenproben.
9. Gespräch 4/10, Akquise 5/10, Wunsch-Assistent 5/10.
10. Echtes Sprachmodell, Spracheingabe, Server, Versand und Video sind **nicht belegt**.

## Nicht geprüft

Echte Geräte, Safari, Firefox, Mikrofon, echte Standortsuche, Domain, „Neu aus Website“, Kundenliste, Social Media und „Website bearbeiten“ (nur geöffnet), Datei-Upload, die jeweils anderen drei Stile. „mm/dd/yyyy“, „Choose Files“ und die Ersatz-Serife bei „minimal“ kommen vom Prüfbrowser und wurden nicht gewertet. Rechtliches ist keine Rechtsberatung.
