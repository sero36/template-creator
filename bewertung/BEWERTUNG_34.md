# Bewertung 34: unabhängige Prüfung mit acht Varianten, Kunden-Admin, Gespräch, Akquise und Nachprüfung von N1 bis N8 (26.12.2026)

**Geprüfter Stand:** `index.html`, md5 `01ecc82a22a68bc2bdd29f3365f3c4f1` (Commit `ce31206a4`), eingefrorene Kopie, am Ende unverändert.

**Verfahren:** Raster wie Bewertung 33 (9 = kaum Mängel, 7 = solide, 5 = durchschnittlich).
- Acht Branchen, die in 29 bis 33 in keiner Notentabelle stehen, zwei pro Stil. Nur Nachhilfe und SaaS werden dort auch im Text nie erwähnt. Es gab nur noch zehn ungeprüfte Branchen; Hochzeitsplaner und Kfz-Gutachter sind weiter offen.
- Export über `TC.exportHtml`, Playwright/Chromium, 1280, 390 und 320 px. Alle acht Seiten bei 1280 und 390 px angesehen, bei 320 px nur gemessen (SaaS auch angesehen).
- Kunden-Admin: 92 neue Alltagssätze, 34 Fallensätze, 30 Sätze zur Nachprüfung von Bewertung 33. Jeder Satz wurde in einem frischen Browser übernommen und auf der Seite verglichen. Bei 10 Zeitsätzen zusätzlich die **buchbaren** Zeiten Montag bis Sonntag.
- 35 Kurzsätze im Wunsch-Assistenten, 24 Gegenproben zur Sperrliste, 6 Gespräche ohne Sprachmodell, 11 mit simuliertem Sprachmodell.
- **Das Sprachmodell ist nur simuliert. Wie das echte Modell antwortet, ist nicht belegt.** Im Kunden-Admin war gar keines verbunden. Dort könnte es einen Teil der nicht verstandenen Sätze auffangen, die **falsch angenommenen** aber nicht: Es wird nur gefragt, wenn die Regeln nichts gefunden haben.

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt |
|---|---|---|---|---|---|
| schreinerei_klassisch | 7 | 7 | 7 | 6 | **6,75** |
| fahrschule_klassisch | 6 | 4 | 6 | 6 | **5,50** |
| online-shop-mode_bold | 7 | 5 | 6 | 6 | 6,00 |
| saas-startup_bold | 7 | 6 | 7 | 5 | 6,25 |
| fotograf_minimal | 6 | 6 | 5 | 6 | 5,75 |
| nachhilfe_minimal | 7 | 7 | 7 | 6 | **6,75** |
| friseur_glas | 7 | 7 | 6 | 6 | 6,50 |
| blumenladen_glas | 7 | 6 | 7 | 6 | 6,50 |
| **Durchschnitt** | **6,75** | **6,00** | **6,38** | **5,88** | **6,25** |

**Gesamtnote 6,25** (Bewertung 33: 6,16). Der Unterschied ist klein und kann an den Branchen liegen. Ein Fortschritt ist damit nicht belegt.

Getrennt, nicht in der Gesamtnote:

| Bereich | Note | Bewertung 33 |
|---|---|---|
| **Gespräch** | **5/10** | 5 |
| **Akquise** | **6/10** | 6 |
| **Wunsch-Assistent** | **5/10** | 5 |

## Sind N1 bis N8 aus Bewertung 33 behoben?

| Nr. | Ergebnis | Beleg |
|---|---|---|
| N1 Preiszeile | **teilweise** | Bei „Pflege“, „Planung“, „Probestunde“, „Einzelunterricht“, „Zero“ wird jetzt zurückgefragt, „Trauringe“ und „Ring“ ändern nichts Falsches mehr. Es bleiben Teiländerungen (M4). |
| N2 Ruhetage und Zeiten | **teilweise** | „Montag und Mittwoch geschlossen, sonst 10 bis 18“ stimmt, „ist zu viel los“ schließt nichts mehr. Die übrigen Formulierungen sind weiter falsch (M3). |
| N3 Adresse | **überwiegend** | Öffnungsbaustein und Fußzeile sind jetzt gleich. „Am Markt 3a **in** 45131 Essen“ verliert weiter PLZ und Ort, „**bitte** Straße des 17“ und „**bleibt** Rosenstraße 14“ stehen weiter auf der Seite. |
| N3 Name | **teilweise** | Kopf, Fußzeile und Fließtext neu. **Browsertitel, Impressum und Datenschutz zeigen den alten Namen.** „Firma heißt jetzt Petersen Bedachungen und die Telefonnummer ist …“ ergibt weiter „Petersen Bedachungen und die Telefonnumme“, „heißt jetzt anders“ ergibt „anders“. |
| N3 Mail | **nicht behoben** | „E-Mail für Bewerbungen: jobs@…“ ersetzt die Hauptadresse. |
| N4 Mitternacht | **behoben** | 00:30 und 01:30 Uhr: heute richtig, gestern abgelehnt, Unfall von heute angenommen. New York 20:30 Uhr: Voreinstellung nächster Tag. |
| N5 Gespräch, Name | **teilweise** | Telefonnummer und „Unsere E-Mail ist …“ werden abgewiesen. „machs mal pink“ wird weiter Firmenname (M5). |
| N6 Getipptes „ja“ | **überwiegend** | „ja“, „Ja bitte“, „Ja, gerne!“ und „nein“ wirken. „ja mach das“, „jo passt“, „mach mal“, „nein danke“, „Nee, lieber nicht“ rufen das Modell nur erneut auf. |
| N7 Hauptknöpfe | **nicht behoben** | Bar „**Platz sichern**“ → „Was dich erwartet“. Buchhandlung „**Bücher entdecken**“ → Öffnungszeiten. Auch „Über uns“ (Buchhandlung), „Termine“ (Sportverein) und „Beratung“ (Juwelier, Team statt Buchung) unverändert. |
| N7 Vor-Ort-Adresse | **behoben, Prüfung schwach** | Feld bei Dachdecker und Sanitär sichtbar, Pflicht, Einsatzort steht im Admin (bei Dachdecker geprüft). „**morgen 10 Uhr**“ und „0431 abc“ gelten aber als Adresse, der verlangte Ort wird nicht geprüft. Telefon bleibt freiwillig. |
| N7 Bar nach Mitternacht | **nicht behoben** | Sonntag 01:00 Uhr wird als „geschlossen“ abgelehnt, obwohl Samstag bis 3 Uhr offen ist. |
| N8 Fahrradladen | **behoben** | „Fahrradladen mit Reparatur“, „Felgenreparatur“ und „Handyreparatur“ werden nicht mehr Juwelier. „Taxidermie“, „Wohnmobilstellplatz“ und „Metzgerei mit Mittagstisch“ sind weiter falsch. |
| N8 Sperre aufheben und löschen | **behoben** | Status springt auf „Neu“, WhatsApp erscheint, nach „Löschen“ bleibt die Sperrliste leer (1300 und 390 px). |
| N8 Fehlalarme, Umgehung, Speicherschaden | **nicht behoben** | siehe Akquise |

## Die fünf wichtigsten Mängel

### M1. Kritisch: Geburts- und Unfalldatum am Wochenende werden als „geschlossen“ abgelehnt
- *Fahrschule:* alle Pflichtfelder ausfüllen, Geburtsdatum **04.04.2009** (Samstag) → „‚Geburtsdatum‘: **Am gewählten Tag ist geschlossen.**“ Am 06.04.2009 (Montag) geht es. Die Fahrschule hat Montag bis Freitag geöffnet, also trifft es rund **zwei von sieben Kunden**.
- *Kfz-Gutachter (Gegenprobe):* Unfalldatum **Sonntag, 07.02.2027**, abgesendet am 10.02.2027 → „‚Unfalldatum‘: **Am gewählten Tag ist geschlossen.**“ Wer am Sonntag einen Unfall hatte, kann nicht anfragen. Dienstag geht.
- *Ursache:* Die Prüfung der Öffnungstage läuft für jedes Datumsfeld, auch für Felder, die im selben Code schon als „Vergangenheit erlaubt“ erkannt sind.
- *Lösung:* Öffnungstage nur prüfen, wenn dieses Kennzeichen (`rueck`) nicht gesetzt ist. Eine Bedingung.

### M2. Kritisch: Der Kunden-Admin versteht Verneinung als Auftrag

| Satz | Folge nach „übernehmen“ |
|---|---|
| Friseur: „Bitte **nicht** das Team entfernen“ | Team **gelöscht** |
| Friseur: „**Ohne** Termin geht bei uns nichts, schreib das unter die Fragen“ | **FAQ gelöscht** |
| Blumenladen: „Entferne alles **außer** Preise“ | genau die **Preise gelöscht** |
| Friseur: „Mach die Farbe **nicht** rot“ | Farbe **rot** |

- Das Gespräch macht aus „die Farbe bitte nicht rot“ ebenfalls Rot, dort **ohne** Vorschau.
- Die Vorschau im Kunden-Admin nennt die Änderung richtig, ein aufmerksamer Kunde kann abbrechen.
- *Lösung:* bei „nicht“, „kein“, „außer“, „ohne … geht“ nie löschen oder färben, sondern zurückfragen. Der Wunsch-Assistent beherrscht das bei Farben laut Projekttest schon.

### M3. Kritisch: Zeitangaben schließen oder öffnen weiter falsche Tage

| Satz | Folge |
|---|---|
| Friseur: „Mittwoch ist geschlossen **ab 14 Uhr**“ | **ganzer Mittwoch** zu, nicht buchbar |
| Friseur: „Freitag zu, sonst **Di bis Sa** 9 bis 18 Uhr“ | **Freitag und Sonntag buchbar**, auf der Seite steht „Fr zu, sonst Di–Sa 9–18 Uhr“ |
| Friseur: „**Diesen** Donnerstag geschlossen“ | Donnerstag **dauerhaft** zu |
| Kosmetik: „Mo-Fr **ab 9 Uhr**“ | Montag bis Freitag **nichts** mehr buchbar |
| Friseur: „Öffnungszeiten Di-Fr **9 bis 6**“ | Zeiten bis 23:30 Uhr |
| Kosmetik: „Fr und Sa 20 bis 4 Uhr“ | Freitag und Samstag ab **09:00** buchbar |
| Kosmetik: „Dienstag Ruhetag, sonst **täglich** 11-22 Uhr“ | Montag nicht buchbar, Mittwoch bis Samstag ab 09:00 |
| Kosmetik: „… (Mittagspause 13-14 Uhr)“ | 13:00 buchbar |
| Blumenladen: „Mo-Sa **außer Mittwoch** 9-18 Uhr“ | Zeilen „Di–Fr 9–18“ und „Mo–Sa außer Mi 9–18“ nebeneinander |

- „Montag und Mittwoch geschlossen, sonst …“ stimmt dem Wortlaut nach, öffnet aber ohne Rückfrage den bisher geschlossenen **Sonntag**.
- *Lösung:* Vorschau als Woche mit sieben Zeilen (schon in 33 empfohlen). Bleibt nach dem Lesen ein Wort übrig („ab“, „diesen“, „sonst“, „außer“), nicht übernehmen, sondern fragen.

### M4. Hoch: Preisänderungen gehen teilweise oder verlieren den Zusatz

| Satz | Folge |
|---|---|
| Nachhilfe: „Gruppe 4 Personen kostet 20 Euro **pro Stunde**“ | „18 € pro Stunde“ → „**20 €**“ |
| SaaS: „Team kostet jetzt 15 Euro“ | „12 € pro Nutzer/Monat“ → „**15 €**“ |
| Friseur: „Der Preis für Ansatzfarbe ist jetzt 62 Euro“ | Buchung 62 €, Preisliste weiter „Farbe Ansatz **ab 58 €**“, dazu „Farbe nicht erkannt …“ |
| Friseur: „Balayage kostet 180 Euro **und** Ansatzfarbe kostet 65 Euro“ | zweite Änderung fehlt, stattdessen „Farbe nicht erkannt“ |
| Fahrschule: „Fahrstunde kostet 62 Euro, Sonderfahrt 75 Euro“ | zweite fehlt **ohne Hinweis** |
| Blumenladen: „Strauß kostet jetzt 30 Euro“ | „**Wochenstrauß Abo**“ 22 → 30 €, gleichzeitig „passt auf mehrere Einträge“ |

- *Lösung:* nur die Zahl ersetzen, den Rest der Zeile behalten. Bei Mehrdeutigkeit in einem Baustein nirgends ändern. Nach der ersten Preisangabe weitersuchen. „farbe“ nur als ganzes Wort und nicht in Preissätzen.

### M5. Hoch: Gespräch macht Antworten zum Firmennamen und kann ihn dann nicht mehr ändern

| Eingabe auf „Wie heißt dein Unternehmen?“ | Firmenname danach |
|---|---|
| „machs mal pink“ | **machs mal pink** |
| „dienstag bis samstag 9 bis 18“ | **dienstag bis samstag 9 bis 18** |
| „Fußleisten kosten 12 Euro“ | **Fußleisten kosten 12 Euro** |

- Danach wird „Fade Factory“ als Korrektur nicht verstanden, ebenso „Wir heißen jetzt Radhaus“ in einem anderen Gespräch.
- „nee kein Logo“ ist weiter eine Sackgasse: Danach wurde auch die Telefonnummer nicht angenommen.
- „kannst du die preise raus**nehmen**“ → „**Hinzugefügt:** Pakete und Preise vergleichen“, also das Gegenteil.
- „Bitte nicht das Team entfernen“ auf der Logofrage → „**Logo erstellt**“.
- „der soll Haarscharf heißen“ und „Schreinerei Huber aus Rosenheim“ werden überhört.
- Erfundene Mailadressen bleiben: `kontakt@heyichbraucheneseite.de`, `kontakt@gruessgott.de`, `kontakt@barbershopauf.de`.
- *Simuliertes Modell:* Eine Überschrift „Ruf an: 0900 123456“, „entferne FAQ, Preise, Öffnungszeiten“ und „Balayage auf 1 Euro“ werden nach „ja“ alle umgesetzt (N9 aus 33, offen).

## Weitere Mängel

**Seiten**
- **Online-Shop:** Eine Bestellung über 84,80 € geht mit der Lieferadresse „**x**“ durch. Versandkosten fehlen im Warenkorb, obwohl der Text sie „vor Abschluss“ verspricht. Die Seite nennt Rechnung, Lastschrift und Kreditkarte, wählen kann man nichts. Menü „Versand“ → „Darum bei uns“. „In den Warenkorb“ ragt bei 390 px 3 px über den Knopfrand.
- **SaaS, 320 px:** „ab 24 € pro Nutzer/Mo…“ wird rechts abgeschnitten. Kein Scrollbalken, daher meldet eine reine Breitenmessung nichts. Teamgröße 0, 2,5 und 99.999.999 werden angenommen.
- **Fotograf:** Menü „Galerie“ führt zu „**Galerie-Hinweis: Hier erscheinen Ihre Arbeitsproben**“. Eine Fotografenseite ohne ein einziges Arbeitsfoto, der Platzhalter ist für Besucher sichtbar. Wunschtermin 2099 und Neujahr gehen durch.
- **Fahrschule:** zwei Preisblöcke mit denselben Preisen, „Beispielwert“ steht auf der Seite, Zeichnung statt Foto, Geburtsjahr 1800 möglich.
- **Friseur:** **Karfreitag** ist buchbar, bewegliche Feiertage fehlen in der Liste. Menü „Leistungen“ führt zu „Im Salon“ statt zu Preisen oder Leistungen. „Öffnungszeiten Di, Do, Fr 10-19 Uhr“ meldet „Zeiten 09:00–19:00“, letzter buchbarer Termin bleibt 16:30.
- **Blumenladen:** Lieferadresse „x“, Karfreitag und Ostermontag werden angenommen, ebenso eine Lieferung für morgen um 19:30 Uhr. In den Branchenregeln steht „Folgetag bis 16 Uhr“.
- **Schreinerei:** „25 Jahre Werkstatt“ und „60 Projekte pro Jahr“ sind erfunden und nicht gekennzeichnet.
- Alle: „Anrufen“ verdeckt am Handy Text. Impressum mit Platzhaltern (gekennzeichnet).

**Wunsch-Assistent, 35 Kurzsätze:** 4 mit passender Vorlage, 4 falsch („Metzgerei mit Mittagstisch“, „Taxidermie“, „Wohnmobilstellplatz“, „App für Handwerker“ → Handwerk), 6 nur Allgemeinseite trotz nahe liegender Vorlage („Hochzeitsfotografin“, „Blumen und Deko“, „Küchenbauer“, „Kleiderladen“, „Haare schneiden zu Hause“, „Zahnspangen“), 21 ehrlich unbekannt. Unbekannte Branchen erhalten nur vier Bausteine, bei „Podologin“ begründet mit „eigenes Konto/geschützter Bereich“.

**Akquise, 24 Gegenproben:**
- **8 von 14** fremden Firmen fälschlich gesperrt: „Pizzeria Roma“ Kiel sperrt München, „Fahrschule Hoffmann“ Ulm sperrt Rostock, „Restaurant“ sperrt „Hafenrestaurant“, „Blumenladen“ sperrt „Blumenladen Sonnhild“, „Zahnarztpraxis“ sperrt „Zahnarztpraxis Dr. Behn“, `mailbox.org`, `vodafone.de`, 0221 sperrt 0228.
- **6 von 10** Umgehungen gelingen: „Roma Pizzeria“, „Hoffmann Fahrschule“, `shop.`-Adresse, `@mail.`-Adresse, Durchwahl, „Café Schön“ → „Cafe Schoen“.
- `null` oder `[null]` in einem der beiden Speicher oder `{}` in der Sperrliste: Reiter öffnet nicht. `431 123456` geht weiter an `wa.me/431123456`. „Ich habe Ihnen einen … Entwurf … vorbereitet“ steht weiter in jeder Nachricht.
- Wird nur der Status zurückgesetzt, fehlt WhatsApp weiter ohne Erklärung.

## Zahlen Kunden-Admin (nur Regelwerk)

| Ergebnis | Alltag (92) | Fallen (34) | Bewertung 33, Alltag (79) |
|---|---|---|---|
| richtig | 45 (49 %) | 5 (15 %) | 27 % |
| **angenommen, aber falsch oder unvollständig** | **11 (12 %)** | **19 (56 %)** | 16 % |
| ehrlicher Hinweis | 2 (2 %) | 2 (6 %) | 0 % |
| nicht verstanden | 34 (37 %) | 8 (24 %) | 57 % |

- Die Sätze sind andere und kommen teils den bekannten Mustern näher. Der Anstieg von 27 auf 49 % ist deshalb nur ein Hinweis. Einzelne Zuordnungen sind Ermessenssache.
- Umbenennungen (5 Alltagssätze) zählen wie in 33 als unvollständig, weil Titel, Impressum und Datenschutz den alten Namen zeigen.
- Bei zwei Fallensätzen war „nicht verstanden“ das bestmögliche Ergebnis („Adresse bitte noch nicht ändern …“, „Die Praxis nebenan heißt …“).
- Nicht verstandene Alltagssätze, die häufig vorkommen dürften: „**Telefonnummer ändern auf** 0711 334455“, „Unsere neue Nummer ist …“, „**Wir heißen jetzt** Kopfsache“, „Die Fahrschule heißt jetzt …“, „Wir sind umgezogen in die …“, „Schnitt kurz 45 Euro“, „Samstag bis 16 Uhr“, „**Lösch bitte das Team**“, „Mach die Seite heller“, „Sonntag und Montag haben wir geschlossen“.

## Was funktioniert

- Kein JavaScript-Fehler in den acht Exporten, kein waagerechter Seitenüberlauf bei 1280, 390 und 320 px. Alle Hauptknöpfe im Kopfbereich der acht Seiten führen zum richtigen Abschnitt.
- Terminbuchung Friseur: Ruhetag, Samstagsschluss, Vergangenheit, Uhrzeit heute vorbei, Dauer der Balayage richtig.
- Pflichtfelder, Mail, Telefon „abc“, fehlende Einwilligung und Klasse 1 bis 13 richtig geprüft. Preise in Katalog und Buchung richtig dargestellt.
- Shop: Warenkorb, Größen, Summe und Bestellnummer.
- Gespräch mit unbekannter Branche (Imker) lief ohne Sackgasse durch.
- Fünf Testdateien des Projekts (Tage, Prompt, Gespräch, Akquise, Termin) laufen mit 0 FEHLER. **Keine davon hat M1 bis M5 gemeldet.**

## Empfohlene Reihenfolge

1. **M1:** eine Bedingung, betrifft echte Anfragen.
2. **M2:** Verneinung erkennen, in Kunden-Admin und Gespräch.
3. **N7:** Ziele von „Platz sichern“ und „Bücher entdecken“ (seit 33 offen).
4. **M3:** Restwörter nicht übernehmen, Wochenvorschau.
5. **M4:** nur die Zahl ersetzen.
6. **M5:** Name erst nach Prüfung auf Farbe, Preis, Wochentag übernehmen und jederzeit änderbar machen.
7. Browsertitel, Impressum und Datenschutz beim Umbenennen mitziehen.

## Nicht geprüft

Echtes Sprachmodell, echte Standortsuche, echte Geräte, Safari, Firefox, Mikrofon, echter Versand, Server, Domain, „Neu aus Website“, Kundenliste, Social Media, „Website bearbeiten“, Datei-Upload, Admin am Handy, die jeweils anderen drei Stile. „mm/dd/yyyy“, „Choose Files“ und die Ersatz-Serife bei „minimal“ kommen vom Prüfbrowser und wurden nicht gewertet. Rechtliches ist keine Rechtsberatung.
