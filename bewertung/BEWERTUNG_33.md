# Bewertung 33: unabhängige Prüfung mit acht Varianten, neuem Kunden-Admin, Preisabgleich, Branchenerkennung und Sperrliste (26.12.2026)

**Geprüfter Stand:** `index.html`, md5 `8fe7c03e71bfdad9f53b2a5c555f8c5d` (Commit `4983d771c`), eingefrorene Kopie. Während der Prüfung kam im Arbeitsordner Commit `0a1d6690e` hinzu (laut Meldung Mikrofon am Handy). Dieser neuere Stand ist **nicht** bewertet.

**Verfahren:** Raster wie Bewertung 32 (9 = kaum Mängel, 7 = solide, 5 = durchschnittlich).
- Acht Branchen, die in 29 bis 32 weder in einer Notentabelle noch im Text vorkamen, zwei pro Stil.
- Export über `http://tc.test/` mit Playwright/Chromium. Alle acht Seiten vollständig bei 1280 und 390 px angesehen, Überlauf bei 1280, 390 und 320 px gemessen, Menü- und Hauptknöpfe geklickt.
- 55 Anfrage-Absendungen (davon 8 mit gestellter Uhr), 5 weitere für den Tageswechsel, 5 Terminformulare mit je 6 Datumsfällen plus 9 Sonderfälle und eine Doppelbuchung.
- 119 neue Sätze im Kunden-Admin, dazu 18 Zeitangaben mit Kontrolle der **buchbaren** Zeiten im Export und 19 Vergleichssätze im Editor-Weg.
- 34 Kurzsätze im Wunsch-Assistenten, 13 Sperren mit 31 Gegenproben, 5 beschädigte Speicherstände, 6 Gespräche ohne Sprachmodell, 18 Abläufe mit simuliertem Sprachmodell.
- **Das Sprachmodell ist nur simuliert.** Wie das echte Modell antwortet, ist **nicht belegt**.

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt |
|---|---|---|---|---|---|
| kosmetikstudio_klassisch | 7 | 7 | 7 | 6 | **6,75** |
| dachdecker_klassisch | 6 | 6 | 6 | 6 | 6,00 |
| bar-cocktail_bold | 7 | 5 | 5 | 6 | **5,75** |
| sanitaer-heizung_bold | 7 | 6 | 7 | 6 | 6,50 |
| buchhandlung_minimal | 7 | 5 | 5 | 6 | **5,75** |
| sportverein_minimal | 6 | 6 | 6 | 6 | 6,00 |
| musikschule_glas | 7 | 6 | 6 | 6 | 6,25 |
| juwelier_glas | 7 | 6 | 6 | 6 | 6,25 |
| **Durchschnitt** | **6,75** | **5,88** | **6,00** | **6,00** | **6,16** |

**Gesamtnote 6,16** (Bewertung 32: 6,41). Der Rückgang kommt überwiegend von den Branchen (zwei Hauptknöpfe mit falschem Ziel, fehlende Einsatzadresse). Er belegt keine Verschlechterung des Programms.

Getrennt, nicht in der Gesamtnote:

| Bereich | Note | Bewertung 32 |
|---|---|---|
| **Gespräch** | **5/10** | 5 |
| **Akquise** | **6/10** | 6 |
| **Wunsch-Assistent** | **5/10** | 4 |

## Sind die Mängel aus Bewertung 32 behoben?

| Nr. | Ergebnis | Beleg |
|---|---|---|
| N1/N2 Zeiten | **teilweise** | „9.30 Uhr bis 18.30 Uhr“, „wochentags“, „Wochenende“ und zwei Zeitfenster stimmen. „außer Mittwoch“ stimmt nur im Editor-Weg. „Fr und Sa 20 bis 4“, „ab 9 Uhr“, „0900-1800“, „9-5“, „halb“ bleiben falsch (N2). |
| N3 Fehlalarme der Sperrliste | **teilweise** | Müller, Friseur, facebook- und Google-Seiten behoben. Lange Namen und Mailanbieter nicht (N8). |
| N4 Preise bei abweichendem Namen | **teilweise** | „Intensivpflege“ ändert jetzt beide Stellen. Neu: falsche Zeilen (N1). |
| N5 Gruß und Firmenname | **teilweise** | Grüße behoben, Sätze als Firmenname nicht (N5). |
| N6 Bestätigung | **teilweise** | „Bitte Platz nehmen“ und der veraltete Knopf sind behoben. Getipptes „ja“ nicht (N6). |
| N7 KI-Vorschläge | **teilweise** | N9 |
| N8 Sackgassen bei Telefon- und Zeitenfrage | **nicht behoben** | N5 |
| N9/N10 Speicherschäden, Akquise-Text, `431…` | **nicht behoben** | N8 |
| N11 Alltagssprache | **teilweise** | siehe Zahlen |
| N13 Uhrzeit heute vorbei | **behoben tagsüber** | Bar 19:30 Uhr: 19:00 abgelehnt, 20:00 angenommen. Nach Mitternacht nicht (N4). |
| N14 Branchen | **teilweise** | Taxi und „Wohnmobile vermieten“ stimmen. „Physio“ allein laut Projekttest, „Praxis für Physio“ nicht (N7). |
| N16 Gesprächsknopf am Handy | **behoben** | liegt bei 150 px, sichtbar |

## Mängel

### Kritisch

**N1. Kunden-Admin: Preisänderung trifft die falsche Leistung und meldet Erfolg.**
*Nachstellen:* Vorlage → `#admin`, PIN 1234 → „Änderung per Prompt“ → Satz → übernehmen → Seite öffnen.

| Satz | Folge auf der Seite |
|---|---|
| Juwelier: „Trauringe kosten ab 1.250 Euro“ | Das bisher kostenlose Gespräch steht im Terminformular als „**Beratung Trauringe · 1.250,00 €**“ |
| Juwelier: „Ring kostet 300 Euro“ | „Trauring Linie“ 300 € und „Beratung Trauringe“ 300 €, der „Solitärring“ bleibt |
| Kosmetik: „Pflege kostet jetzt 50 Euro“ | **Intensivpflege** in der Buchung 95 → 50 €, **Basispflege** in der Preisliste 65 → 50 € |
| Hochzeit: „Planung kostet jetzt 999 Euro“ | nur „Teilplanung“ 1.900 → 999 € |
| Musikschule: „Probestunde kostet jetzt 20 Euro“ | nur „Probestunde Klavier“, vier andere bleiben bei 15 € |
| Musikschule: „Einzelunterricht kostet jetzt 72 Euro“ | nur 30 Minuten, ohne Rückfrage |
| Sanitär: „Beratung kostet jetzt 49 Euro“ | „Badsanierung“ 49 €, „Wärmepumpe“ bleibt kostenlos |
| Bar: „Zero kostet jetzt 8 Euro“ | nur „Garden Zero“, nicht „Ingwer Mule Zero“ |

- *Ursache:* Der Kunden-Admin nimmt je Baustein den **ersten** Teiltreffer. Der Editor-Weg fragt im selben Fall richtig zurück: „‚Pflege‘ passt auf mehrere Einträge … Bitte genauer nennen.“
- *Lösung:* dieselbe Funktion wie im Editor. Bei mehreren Treffern fragen, in der Vorschau jede geänderte Zeile mit altem und neuem Preis zeigen. „Beratung X“ nie über X ändern.
- Dazu: „105 Euro **im Monat**“ löscht „im Monat“ aus der Preisliste. „Fußpflege kostet 46 Euro und Maniküre kostet 39 Euro“ ändert nur die erste, ohne Hinweis.

**N2. Kunden-Admin: Zeitangaben öffnen oder schließen falsche Tage.** Von 18 Formulierungen waren 7 richtig, 1 wurde ehrlich abgelehnt, **10 wurden falsch übernommen**. Die Zeilen 2 und 3 der Tabelle stammen aus den 119 Sätzen und zählen hier nicht mit.

| Satz (Kosmetikstudio) | Folge |
|---|---|
| „**Montag und** Mittwoch geschlossen, sonst 10 bis 18 Uhr“ (neue Funktion) | **Montag ist geöffnet und buchbar**, Sonntag auch |
| „**Am Samstag ist zu** viel los, bitte schreibt hin …“ (neue Funktion) | Samstag geschlossen, auf der Seite steht „Sa **geschlossen viel los**“ |
| „**Diesen** Samstag haben wir zu“ (neue Funktion) | Samstag **dauerhaft** geschlossen |
| „Mo-Fr 9 bis 18 Uhr **außer Mittwoch**“ | Mittwoch steht mit 9–18 da und ist buchbar. Im Editor-Weg richtig. |
| „**Dienstag Ruhetag, sonst täglich** 11-22 Uhr“ | Dienstag buchbar, Montag nicht, Zeile „Öffnungszeiten Di geschlossen“ |
| „Fr und Sa 20 bis 4 Uhr“ | Samstag **ab 09:00** buchbar |
| „Mo-Fr **ab 9 Uhr**“ | Mo–Fr **gar nicht** mehr buchbar |
| „Mo-Fr **0900-1800**“ | Termine ab **00:00 Uhr** |
| „Mo-Fr 9-5 Uhr“ | Termine bis 23:30, ohne Rückfrage |
| „Di-Fr **halb 10** bis 18 Uhr“, „Di bis Sa **durchgehend** 9 bis 18“ | zwei widersprüchliche Zeilen, bei „halb 10“ nur Dienstag geändert |
| „… (Mittagspause 13-14 Uhr)“ | 13:00 und 13:30 weiter buchbar |

- *Ursache:* „sonst“ kennt nur **einen** Tag davor. „ist zu“ prüft nicht, was danach kommt. Der Kunden-Admin behält alte Zeilen für Tage, die der neue Satz ausschließt.
- *Lösung:* `ozModel` für beide Wege, ausgeschlossene Tage als „geschlossen“ eintragen, „ist zu“ nur am Satzende, „diesen/nächsten/am 24.“ nie als Dauerregel. Vorschau als Wochenübersicht mit sieben Zeilen, dann sieht der Kunde den Fehler.

### Hoch

**N3. Adresse, Name und Mail werden unvollständig oder falsch geändert.**
- **Zwei Adressen auf einer Seite:** „neue Adresse ist Lindenallee 22, 45130 Essen“ → Fußzeile „Adr. Lindenallee 22“, im Baustein Öffnungszeiten steht weiter „**Rosenstraße 14**, 45127 Essen“. Kunden fahren zur alten Adresse. Betrifft jede Vorlage mit Adresse in diesem Baustein.
- „Am Markt 3a **in 45131 Essen**“ → nur „Am Markt 3a“. „Adresse **bitte** Straße des 17. Juni 5, 10115 Berlin“ → „**Adr. bitte Straße des 17**“. „Adresse **bleibt** Rosenstraße 14“ → „**Adr. bleibt** Rosenstraße 14“.
- Zweite Adressänderung: „…@seidenglanz-essen.de**·** Impressum · Datenschutz · Adr. Am Markt 3 …“, Leerzeichen fehlt, Adresse hinter Datenschutz.
- **Firmenname:** „Unser Studio heißt jetzt **auch Männer herzlich willkommen**“ → Firma heißt so. „heißt jetzt **anders**, nämlich Lenas Hautstudio“ → Firma „**anders**“. „Firma heißt jetzt Petersen Bedachungen und die Telefonnummer ist 0431 889900“ → Firma „**Petersen Bedachungen und die Telefonnumme**“.
- Auch beim richtigen Namen bleibt der alte in **Impressum, Datenschutz**, Browsertitel und im Text „Über das Studio“.
- „**Bar**“, „**Buchhandlung**“, „**Verein**“ und „**Wir heißen jetzt** …“ werden nicht verstanden.
- **Mail:** „E-Mail für **Bewerbungen**: jobs@…“ ersetzt die Hauptadresse.
- *Lösung:* Adresse im Öffnungsbaustein ersetzen statt in der Fußzeile ergänzen. Namen an „und“ und Komma trennen, Kleinschreibung am Anfang ablehnen, überall ersetzen.

**N4. Zwischen Mitternacht und 1 Uhr (Sommer 2 Uhr) rechnen Formulare mit dem gestrigen Tag.**
- *Nachstellen:* Uhr auf 01.07.2026, 01:30 Uhr → Kosmetik, Termin: voreingestellt ist **30.06.2026**, alle Zeiten von gestern sind frei.
- Kfz-Gutachter, 00:30 Uhr, Unfall gerade passiert: „**‚Unfalldatum‘ darf nicht in der Zukunft liegen**“.
- Sportverein und Bar nehmen um 00:30 Uhr den Vortag an.
- Besucher in New York um 20:30 Uhr: das heutige Datum „liegt in der Vergangenheit“.
- *Ursache:* `heute=new Date().toISOString()` ist Weltzeit. Die neue Prüfung der Uhrzeit rechnet richtig lokal, die Datumsprüfung daneben nicht.
- *Lösung:* `heute` überall lokal bilden, besser in der Zeitzone des Betriebs. Eine Zeile, betrifft alle Vorlagen.

**N5. Gespräch: Antworten landen weiter als Firmenname, Ort oder in einer Sackgasse.**

| Eingabe | Ergebnis |
|---|---|
| Barbershop, Namensfrage, „0176-2233445“ | Firma „**0176-2233445**“ |
| „Unsere E-Mail ist info@huber-holz.de“ | Firma „**Unsere E-Mail ist info@huber-holz.de**“ |
| „machs mal pink“ | Firma „**machs mal pink**“ |
| „weiß noch nicht genau“ | Firma „**weiß noch nicht genau**“ |
| „Glitzer & Gloss, Nummer ist 0851 998877“ | nicht verstanden, Name und Nummer verloren |
| „Schreinerei Huber aus Rosenheim …“, „der soll Fade Factory heißen“ (erste Nachricht) | Name überhört, wird neu gefragt |
| „nee kein Logo“, danach Nummer und Zeiten | vier Antworten hintereinander „nicht verstanden“ |
| Ortsfrage: „Kannst du die Seite irgendwie pfiffiger wirken lassen?“ | steht so in der **Fußzeile** |
| Telefonfrage: „rund um die Uhr“, „Duisburg“, „Theorie kostet 45 Euro“ | „Das sieht nicht nach einer Telefonnummer aus“ |
| „kannst du die preise rausnehmen“ | „**Das ist schon auf der Seite.**“ |

- Erfundene Mailadressen: `kontakt@hey.de`, `kontakt@gruessgott.de`, `kontakt@ichbraucheneseite.de`, `kontakt@wireroeffnenimmaerzeinen.de`.
- Hundepension wird **Hotel** mit Check-in.
- Adresse, Mail, „sonst 9 bis 19“ und Firmenname versteht das Gespräch nicht, obwohl der Kunden-Admin es jetzt kann.

**N6. Gespräch: Getipptes „ja“ setzt den Vorschlag nicht um** (offen seit 32). Auf „Soll ich das umsetzen?“ ergeben „ja“, „Ja bitte“ und sogar „**nein**“ einen neuen Modellaufruf mit derselben Frage. Wer tippt oder spricht statt zu klicken, kommt nicht weiter. Der veraltete Knopf wird dagegen richtig abgewiesen.

**N7. Hauptknöpfe mit falschem Ziel, fehlende Angaben in Formularen.**
- **Bar:** „**Platz sichern**“ in der Kopfzeile führt zu „Was dich erwartet“ statt zur Reservierung.
- **Buchhandlung:** „**Bücher entdecken**“, der Hauptknopf im Kopfbereich, springt **ans Seitenende** zu den Öffnungszeiten.
- Buchhandlung „Über uns“ → „Empfehlungen des Teams“. Sportverein „Termine“ → Anfrageformular statt „Trainingszeiten“. Juwelier „Beratung“ → Team statt Buchung.
- **Dachcheck und Heizungswartung** lassen sich verbindlich buchen, **ohne dass eine Adresse abgefragt wird**, Telefon ist freiwillig. Der Betrieb weiß nicht, wohin er fahren soll.
- **Bar, Samstagnacht:** Sonntag 01:00 Uhr wird als „geschlossen“ abgelehnt, obwohl Samstag bis 3 Uhr geöffnet ist. Freitagnacht stimmt. Dazu „nachts ist niemand erreichbar“ bei einer Bar.
- **Buchhandlung, Warenkorb:** Der Text verspricht Versandkosten „vor Abschluss der Bestellung“. Im Warenkorb stehen keine. Der Knopf heißt „Bestellung absenden“ (Button-Pflicht nach § 312j BGB rechtlich prüfen lassen).

**N8. Wunsch-Assistent und Akquise: Fehlzuordnungen.**
*Wunsch-Assistent, 34 Kurzsätze:* 11 passend, **6 falsche Branche**, 2 nur Allgemeinseite trotz Vorlage, 15 ehrlich unbekannt.
- „**Fahrradladen mit Reparatur**“ und „**Autoaufbereitung und Felgenreparatur**“ werden **Juwelier** („Schmuck mit Geschichte“). *Ursache:* Stichwort „reparatur“ beim Juwelier.
- „Ich **repariere** Wohnmobile“ und „Wohnmobil**stellplatz**“ werden Autovermietung, „**Taxi**dermie“ wird Taxi (neue Stichwörter ohne Wortgrenze). „Metzgerei mit Mittagstisch“ wird Restaurant.
- „Praxis für **Physio** und Krankengymnastik“ und „**Hochzeitsfotografin**“ bekommen nur eine Seite mit 5 Bausteinen. „Kinderarztpraxis“ ebenso (keine Vorlage vorhanden, als passend gezählt).

*Akquise, 31 Gegenproben:* 13 fremde Firmen fälschlich gesperrt.
- Ab 12 Zeichen zählt der **Ort nicht**: „Pizzeria Roma“ Kiel sperrt München, „Bäckerei Schmidt“ Ulm sperrt Rostock, „Autohaus Schneider“ Kiel sperrt Freiburg.
- Allgemeine Namen sperren den ganzen Ort: „Restaurant“ sperrt „Hafenrestaurant“, „Zahnarztpraxis“ sperrt jede andere Zahnarztpraxis in Kiel.
- `vodafone.de`, `mailbox.org`, `kabelmail.de` gelten weiter als Firmendomain. 0221 123456789 sperrt 0228 123456789.
- Umgehen klappt weiter mit vertauschten Wörtern, `shop.`-Adresse, Durchwahl -0 und `@mail.`-Adresse.
- **„Sperre aufheben“** wirkt, aber: Status bleibt „Kein Interesse“, WhatsApp fehlt weiter ohne Erklärung. Löscht man den Eintrag dann, **entsteht die Sperre neu**. Setzt man umgekehrt nur den Status zurück, fehlt der Knopf ebenfalls ohne Hinweis. Grund und Datum der Sperre fehlen.
- Steht `null`, `{}` oder `[null]` im Speicher, öffnet der Reiter nicht (JavaScript-Fehler). Bei unlesbarem Inhalt sind alle Sperren ohne Warnung weg.
- „Ich habe Ihnen einen … Entwurf … vorbereitet“ steht weiter in jeder Nachricht, Absender „xxx“ genügt, `431 123456` geht an `wa.me/431123456` (Vorwahl Österreich).

### Mittel

- **N9. KI-Filter ist leicht zu umgehen.**
  - Richtig gefiltert: 0900, +49 900, 01805, 118xx, auch mit Leerzeichen und Schrägstrich. 0431 180123 und 0511 900123 bleiben erlaubt.
  - Nicht gefiltert: „ändere die Überschrift auf ‚Ruf an: 0900 123456‘“ (kein Wort „Telefon“, Filter im Code gelesen, Ausführung im Editor-Weg geprüft).
  - „Höchstens ein Löschbefehl“: „Nimm die FAQ raus“ plus „entferne FAQ, Preise, Öffnungszeiten“ löscht **drei** Bausteine.
  - „| Kommt nach betrug.example“ in den Öffnungszeiten und Preis 1 € werden nach „Ja“ übernommen (offen seit 32).
- **N10. Kunden-Admin versteht Alltag selten.** Nicht verstanden: „Wir haben ab sofort montags zu“, „Freitag machen wir schon um 15 Uhr zu“, „Samstag nur noch bis 14 Uhr“, „Montags haben wir jetzt auch geöffnet, 9 bis 18 Uhr“, „Bitte die Mail ändern in …“, „Fußpflege 45 €“, „Erwachsene zahlen jetzt 16 Euro im Monat“, „Anja Kowal arbeitet nicht mehr bei uns“, „Vom 2. bis 9. Januar machen wir Urlaub“, „Oben soll stehen: …“, „Neu auf der Karte: Espresso Martini, 12 Euro“. Die Antwort nennt immer dieselben sieben Beispiele, nie den passenden Weg (z. B. Reiter Angebot).
- **N11. Zahlenfelder ohne Grenzen:** Lesung mit 0, 2,5 und 99.999.999 Personen, Alter 0, 200, 350 und Geburtsjahr 2099 angenommen. Datum 2099 in Anfrage und Terminbuchung.
- **N12. Musikschule:** Samstag ist als Termintag eingetragen und 10–14 Uhr geöffnet, aber nie buchbar, weil alle Zeiten ab 14:00 beginnen. Zwei Probestunden-Formulare direkt untereinander. **Juwelier:** An jedem Schmuckstück steht „Buchen“, das Formular übernimmt das Stück nicht.
- **N13.** Nach Ladenschluss sind heute alle Zeiten gesperrt, es fehlt der Sprung zum nächsten Tag, den es beim Ruhetag gibt.

### Niedrig

- **N14. Optik:** „Anrufen“ verdeckt am Handy auf allen acht Seiten Text. „STANDARDLEISTUNG-EN“ bricht mitten im Wort (Sanitär, 390 px). „SturmschädenAnfrage jederzeit“ ohne Abstand (Dachdecker, 390 px). „69 € im / Monat“ bricht riesig um. Karte, Bücher und Schmuck zeigen Symbole statt Fotos. Dachdecker nur mit Zeichnung.
- **N15.** Akquise am Handy: Rechtshinweis zum UWG und Hinweis zur Sperrliste mit „…“ abgeschnitten, „Alte Seite“ dunkelblau auf fast schwarz (offen seit 30 und 32).
- **N16.** 1. Januar in Anfragen (Buchhandlung) weiter erlaubt. Datum im Admin „2027-01-15“. „Sa ab jetzt | 9–15 Uhr“ als Tagesname. „samstags“ ergibt sonst richtige Termine. „2150 €“ ohne Punkt neben „4.200 €“.

## Zahlen

**Kunden-Admin, 119 neue Sätze (nur Regelwerk).** Die ersten 79 sind Alltagssätze, die übrigen 40 mischen Alltag mit gezielten Fallen.

| Ergebnis | Alltag (79) | mit Fallen (40) | Bewertung 32 (58) |
|---|---|---|---|
| richtig | 21 (27 %) | 12 (30 %) | 33 % |
| **angenommen, aber falsch oder unvollständig** | **13 (16 %)** | **12 (30 %)** | 9 % |
| ehrlicher Hinweis | 0 | 5 (13 %) | 2 % |
| nicht verstanden | 45 (57 %) | 11 (28 %) | 57 % |

- Die Sätze sind andere als in 32, der Vergleich ist grob. Einzelne Zuordnungen sind Ermessenssache. Adressänderungen und Umbenennungen zählen als unvollständig, weil alte Angaben sichtbar bleiben.
- **Der Kunden-Admin versteht mehr Themen, macht dabei aber mehr stille Fehler.** Das ist schlechter als „nicht verstanden“.

## Was funktioniert

- Kein JavaScript-Fehler in den Exporten und kein waagerechter Überlauf bei 1280, 390 und 320 px in allen acht Seiten.
- Terminbuchung tagsüber: Ruhetag, Feiertag, Ostermontag, Vergangenheit, Samstagsschluss, Dauer der Leistung, Doppelbuchung und Telefon „abc“ richtig.
- Uhrzeit heute vorbei: in Anfrage und Termin richtig. Datumsfelder mit erlaubter Vergangenheit (Unfalldatum) tagsüber richtig.
- Preise ab 1.000 € in Preisliste, Katalog und Buchung richtig dargestellt.
- „Samstag machen wir zu“, „Montag und Dienstag ist Ruhetag“, „Sprechzeiten … und Fr 7 bis 13 Uhr“, Mail plus Telefon in einem Satz: richtig.
- Handy-Admin: Anfragen vollständig lesbar, kein Überlauf in allen Reitern der geprüften Seiten.
- KI: veraltetes „Ja“ abgewiesen, `null`, Text, Liste und Ausfall ohne Schaden, Meldungen ehrlich.
- Zehn Testdateien des Projekts laufen auf der Kopie mit 0 FEHLER. Sie enthalten keinen der Fälle aus N1 bis N4.

## Empfohlene Reihenfolge

1. **N1:** Preisfunktion des Editors (mit Rückfrage) auch im Kunden-Admin nutzen.
2. **N4:** `heute` lokal bilden, eine Zeile.
3. **N2:** gemeinsame Zeitenfunktion, Vorschau als Woche.
4. **N3:** Adresse und Name an allen Stellen ersetzen.
5. **N7:** zwei Knopfziele und Adressfeld bei Vor-Ort-Terminen.
6. **N6:** „ja“ und „nein“ dem offenen Vorschlag zuordnen.

**Zur Arbeitsweise:** Der Kunden-Admin (`promptEdit`) und der Editor (`wEdit`) sind zwei getrennte Programme mit denselben Aufgaben. Jede Reparatur wirkt nur in einem davon. Solange das so bleibt, entstehen diese Widersprüche immer neu.

## Nicht geprüft

Echtes Sprachmodell, echte Standortsuche, echte Geräte, Safari, Firefox, Mikrofon, echter Versand, Server, Domain, „Neu aus Website“, Kundenliste, Social Media, „Website bearbeiten“, Datei-Upload, das Sprachmodell im Kunden-Admin (`aiEdit`), die jeweils anderen drei Stile, die Mietwagenbuchung von Hand (nur Projekttest). „mm/dd/yyyy“, „Choose Files“ und die Ersatz-Serife bei „minimal“ kommen vom Prüfbrowser und wurden nicht gewertet. Rechtshinweise sind keine Rechtsberatung.
