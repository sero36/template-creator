# Bewertung 32: unabhängige Prüfung mit acht Varianten, gemeinsamer Zeitenlogik, KI-Bestätigung, Preisabgleich und Sperrliste (26.12.2026)

**Geprüfter Stand:** `index.html`, md5 `c16812d1bb2801a516d592dfb928e0b4` (Commit `ad062661f`), eingefrorene Kopie. Am Ende der Tests war die Datei im Arbeitsordner unverändert.

**Verfahren:** Raster wie Bewertung 31 (9 = kaum Mängel, 7 = solide, 5 = durchschnittlich).
- Acht Branchen, die in 28 bis 31 nicht vorkamen, zwei pro Stil. Die Branchen selbst kamen teils in 24 bis 27 vor, in anderem Stil.
- Export über `http://tc.test/` mit Playwright/Chromium. Ganze Seiten bei 1280 px angesehen, vier davon auch bei 390 px (oberer Teil). Überlauf bei 1280, 390 und 320 px in allen acht gemessen.
- 50 Fälle in fünf Anfrageformularen, 64 Absendungen in vier Terminformularen, 9 Mietbuchungen, alle Menü- und Kopfknöpfe geklickt.
- 50 Formulierungen für Öffnungszeiten, **je einmal im Editor/Gespräch und im Kunden-Admin**, jeweils mit Kontrolle der **buchbaren** Zeiten im Export.
- 58 neue Sätze im Kunden-Admin, 21 erste Nachrichten, 4 Gespräche mit 52 Nachrichten, 22 Abläufe mit simuliertem Sprachmodell, 20 Umgehungsversuche und 35 Fehlalarm-Proben der Sperrliste, 15 Sätze im Wunsch-Assistenten.
- **Das Sprachmodell ist nur simuliert.** Wie das echte Modell antwortet, ist **nicht belegt**.

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt |
|---|---|---|---|---|---|
| massage-spa_klassisch | 7 | 6 | 7 | 6 | 6,50 |
| mietwagen_klassisch | 7 | 7 | 7 | 6 | **6,75** |
| zahnarzt_bold | 7 | 7 | 7 | 6 | **6,75** |
| garten-landschaftsbau_bold | 6 | 6 | 5 | 6 | **5,75** |
| steuerberater_minimal | 7 | 7 | 7 | 6 | **6,75** |
| cafe_minimal | 6 | 6 | 7 | 6 | 6,25 |
| yoga-studio_glas | 7 | 6 | 6 | 6 | 6,25 |
| elektriker_glas | 7 | 6 | 6 | 6 | 6,25 |
| **Durchschnitt** | **6,75** | **6,38** | **6,50** | **6,00** | **6,41** |

**Gesamtnote 6,41** (Bewertung 31: 6,31). Der Unterschied ist klein und kann an den Branchen liegen.

Getrennt, nicht in der Gesamtnote:

| Bereich | Note | Bewertung 31 |
|---|---|---|
| **Gespräch** | **5/10** | 4 |
| **Akquise** | **6/10** | 6 |
| **Wunsch-Assistent** | **4/10** | 4 |

- *Gespräch:* besser, weil das Sprachmodell nichts mehr ohne Zustimmung ändert. Begrenzt durch falsche Zeiten, falsche Firmennamen und Sackgassen.
- *Akquise:* Umgehen ist schwerer geworden, dafür sperrt die Liste jetzt viele fremde Firmen. Das hebt sich auf.

## Sind die Mängel aus Bewertung 31 behoben?

| Nr. | Ergebnis | Beleg |
|---|---|---|
| N1/N9 Öffnungszeiten | **teilweise** | „und Sa“, „Mittwoch geschlossen“, „Mo, Mi, Fr“, zwei Zeitfenster, Nachtzeit und „25–30 Uhr“ stimmen jetzt. „außer Mittwoch“, „wochentags“, „sonst“, „9.30 Uhr bis“, „ab 9 Uhr“ sind **unverändert falsch**, obwohl sie in der Tabelle von Bewertung 31 standen (N1, N2). |
| N2 Begrüßung und Namen | **teilweise** | „Hallo zusammen“ und „der Laden heißt …“ in der ersten Nachricht stimmen. Auf die Namensfrage nicht (N5). |
| N3 fremde Inhalte der KI | **weitgehend behoben** | Alles wartet auf „Ja, umsetzen“. Die Vorschläge werden wörtlich gezeigt. Inhaltliche Prüfung fehlt weiter (N7). |
| N4 Ehrlichkeit, Zeitgrenze | **weitgehend behoben** | Zeitgrenze 25 Sekunden, späte Antwort verworfen, „es wurde nichts geändert“. Eine falsche Meldung bleibt (N6). |
| N5 zu selten gefragt | **teilweise** | Name, Preise und Verlauf werden mitgesendet. Bei Telefon- und Zeitenfrage weiter 0 Aufrufe (N8). |
| N6 Preise | **teilweise** | Bei gleichem Namen richtig. Weicht der Name ab, widersprechen sich die Stellen weiter (N4). |
| N7 Sperrliste | **teilweise** | Webseite, Maildomain, „431 …“, „+490 …“ und Namenszusatz halten. Neu: Fehlalarme (N3). Alt: Beschädigung, Einsicht, Korrektur (N9). |
| N8 Akquise-Texte | **nicht behoben** | N10 |
| N10 Menüziele | **teilweise** | Neue Fälle in N12 |
| N11 Uhrzeit heute vorbei | **nicht behoben** | Café nimmt heute 09:00 um 18:01 Uhr an. |
| N14 Telefon „abc“ im Termin | **behoben** | in allen vier Terminformularen |

## Mängel

### Kritisch

**N1. Kunden-Admin: Alltägliche Zeitangaben schalten die Terminbuchung für ganze Tage ab, und die Vorschau sieht richtig aus.**
*Nachstellen:* massage-spa klassisch → `#admin` → „Änderung per Prompt“ → Satz → übernehmen → Seite öffnen, Termin wählen.

| Satz | Folge |
|---|---|
| „Öffnungszeiten Mo-Fr **von 9 Uhr bis 18 Uhr**“ | Seite zeigt Mo–Fr richtig, **buchbar ist nur noch Samstag** |
| „von Montag bis Freitag **9.30 Uhr bis 18.30 Uhr**“, „Mo-Fr 9h-18h“, „Mo-Fr ab 9 Uhr“ | ebenso, nur Samstag buchbar |
| „**Fr und Sa 20 bis 4 Uhr**“ | Fr und Sa sind **ab 10:00** buchbar, die Öffnung um 20 Uhr wirkt nicht |
| „Mo-Fr 18-9 Uhr“ | Mo–Fr ab 10:00 buchbar |
| „Mo-Fr 9-18 Uhr, **am Wochenende geschlossen**“ | Seite zeigt „Sa 10–17 Uhr“ **und** „am Wochenende geschlossen“, Samstag buchbar |
| „mo-fr 9-18 uhr“ (klein geschrieben) | letzter Termin 17:30 mit 60 Minuten, also bis 18:30 |

- *Ursache:* `ozNorm` erkennt einen Bereich nur, wenn zwischen Zahl und „bis“ nichts steht. „9 Uhr bis 18 Uhr“ und „9.30“ fallen durch. `ozRows` übernimmt die Zeile trotzdem, `ozModel` findet darin keine Zeit und meldet **nichts**. `ozSyncProps` behält nur die übrigen Tage. Die Anzeige der freien Zeiten (`OEF` im Export) liest die Zeiten mit einer **dritten, eigenen Logik**, die Nachtzeiten, „Fr–Mo“ und Kleinschreibung nicht kennt und dann alles freigibt.
- *Lösung:* „Uhr“ vor „bis“, Punkt und „h“ vereinheitlichen. Eine Zeile mit Ziffern, aus der kein Zeitfenster entsteht, ablehnen oder rückfragen. `OEF` durch `ozModel` ersetzen.

**N2. Öffnungszeiten insgesamt: gut ein Drittel (Gespräch/Editor) und die Hälfte (Kunden-Admin) der Formulierungen werden übernommen, aber falsch.**

| 50 Formulierungen | richtig | **übernommen, aber falsch** | ehrlicher Hinweis | irreführende Antwort, nichts geändert |
|---|---|---|---|---|
| Gespräch/Editor | 24 (48 %) | **19 (38 %)** | 5 | 2 |
| Kunden-Admin | 18 (36 %) | **25 (50 %)** | 7 | 0 |

Zum Vergleich: In Bewertung 31 waren im Gespräch 14 von 22 falsch (64 %). Die Sätze sind andere, vom Prüfer gewählt und teils absichtlich schwierig.

Weitere falsche Fälle (falls nicht anders genannt, in beiden Wegen):
- „Mo–Fr 9-18 Uhr **außer Mittwoch**“: Mittwoch buchbar.
- „**wochentags** 9 bis 18 Uhr“, „**werktags** 8 bis 16 Uhr“, „vormittags 9-12 Uhr“: Text steht da, die Termine bleiben beim Alten, ohne Hinweis. Im Kunden-Admin stehen danach zwei widersprüchliche Zeilen („Mo–Fr 10–19“ und „wochentags 9–18“).
- „Mo-Fr 9-18 Uhr, **Wochenende 10-14 Uhr**“: Im Editor ist das Wochenende nicht buchbar. Im Kunden-Admin bleibt Samstag 10–17.
- „Do 9-21 Uhr, **sonst** 9-18 Uhr“ und „Dienstag Ruhetag, **sonst täglich** 11-22 Uhr“: „sonst“ gilt weiter als **Sonntag**. Im zweiten Fall ist im Editor nur Sonntag buchbar.
- „**jeden Tag außer Sonntag** 9-17 Uhr“ und „Mo-Fr **halb 9** bis 17 Uhr“: im Editor nur Montag buchbar.
- „Mo+Di 9-12 Uhr, Do 14-18 Uhr“: Mo und Di fallen **ohne Hinweis** weg.
- „Mo-Fr **0900-1800**“: Termine ab **00:00 Uhr**.
- „täglich 24 Stunden“: Termine bleiben bei den Vorlagenzeiten.
- „Mo-Fr 9-5 Uhr“ (gemeint 17 Uhr): Termine bis 23:30, ohne Rückfrage.
- „letzter Freitag im Monat zu“ fällt ohne Hinweis weg.
- Gespräch, noch bei der Telefonfrage: „täglich 8 bis 18 Uhr, **dienstags Ruhetag**“ ergibt „Habe ich übernommen: Öffnungszeiten“ mit Mo–So. Der Ruhetag geht verloren.
- Gespräch: „Mo–Fr 8–17“ meldet „Zeiten 08:00–17:00“, die erste buchbare Zeit ist **09:00** (als richtig gezählt).

**N3. Akquise: Die Sperrliste sperrt viele fremde Firmen.** Von 35 bewusst gewählten Proben mit fremden Firmen wurden **25 fälschlich gesperrt**.

| Gesperrt wurde | Danach auch gesperrt |
|---|---|
| „Friseur“, Kiel | „Friseur Lohmann“, Hamburg · „Friseurbedarf Nord“ |
| „Müller“, Kiel | „Autohaus Müller“, München · „Müllerei Berger“, Ulm |
| „Schmidt GmbH“, Kiel | „Schmidt KG“, Dresden · „Schmidtke Elektro“ · „Goldschmidt Schmuck“ |
| „Pizzeria Roma“, Kiel | „Pizzeria Roma“, München (andere Nummer) · „Pizzeria Romantica“, Ulm |
| Firma mit `facebook.com/…`, `instagram.com/…` oder `sites.google.com/…` als Webseite | **jede** Firma mit einer Seite bei diesem Anbieter |
| Mail bei `mailbox.org`, `vodafone.de`, `kabelmail.de` | jede Firma mit diesem Mailanbieter |
| 0431 123456 | 0043 431 123456 (Österreich) |
| 030 123456789 | 040 123456789 |

- Die Wirkung trifft auch **bereits eingetragene** Firmen: Nach der Sperre von „Friseur“ verschwanden bei „Friseur Lohmann“, Hamburg, die Kontaktknöpfe, ohne Erklärung. Die Meldung „Diese Firma hat ‚Kein Interesse‘ gemeldet“ ist dann **falsch**.
- Es gibt keinen Weg, die Sperre aufzuheben oder ihren Grund zu sehen.
- *Ursache:* `akqGesperrt` vergleicht Namen als Teilzeichenkette ab 6 Zeichen ohne Ort. Bei Nummern genügen die letzten 9 Ziffern. Plattformadressen gelten als Firmendomain.
- *Lösung:* Sicher sperren nur bei gleicher vollständiger Nummer, Mail, Firmendomain oder gleichem Namen **und** Ort. Sonst warnen („Ähnlich wie gesperrte Firma X, dieselbe?“). Plattformen und weitere Mailanbieter ausnehmen. Im Zweifel ist Sperren besser als Anschreiben, es muss aber sichtbar und korrigierbar sein.

### Hoch

**N4. Preise widersprechen sich, sobald der Name nicht überall gleich ist.** Beide Wege melden vollen Erfolg.
- Gespräch, Spa: „Preis von Hot Stone auf 99 Euro“ → Preisliste **99 €**, Buchung „Hot-Stone-Massage“ weiter **92 €**. Im Kunden-Admin stimmt derselbe Satz.
- Kunden-Admin, Yoga: „Preis von Probestunde auf 15 €“ → Preisliste und Buchung 15 €, die Karte „Probestunde Einsteiger“ unter „Unsere Kurse“ weiter **10 €**. Im Gespräch stimmt derselbe Satz.
- Barbershop, beide Wege: „Haarschnitt und Bart auf 40 €“ → Buchung 40 €, Preisliste 38 € (unverändert seit 31).
- *Ursache:* zwei verschiedene Suchlogiken. Im Kunden-Admin wird der Katalog nur geändert, wenn sonst nichts gefunden wurde.
- *Lösung:* eine gemeinsame Funktion, und in der Meldung nennen, wo geändert wurde und wo ein ähnlicher Eintrag steht.
- Weiter offen: „auf 0 Euro“ wird angenommen. „erhöhe alle Preise um 10 %“ ergab „Hinzugefügt: Pakete und Preise vergleichen“. Der Mietpreis eines Autos ist per Satz nicht änderbar (ehrliche Meldung).

**N5. Gespräch: Firmenname und Begrüßung.** Diese Nachrichten bauen sofort eine Seite mit dem Satz als Firmennamen:
- „**Moin moin**“, „**Hallo!! 👋**“, „**Schönen guten Tag**“, „**Guten Morgen!** Wir sind eine kleine Imkerei …“, „Na du, wie geht es dir?“ (die ersten, zweiten und vierten nennt schon Bewertung 31);
- „Kannst du mir helfen?“, „Was kostet das?“, „Ich brauche eine Website“.

Falsche Namen:

| Eingabe | Firma auf der Seite |
|---|---|
| „Ich heiße Murat und der Laden heißt Schnittwerk“ **auf die Namensfrage** | „**Murat und der Laden heißt Schnittwerk**“ |
| „Ich weiß noch nicht“ | „**Ich weiß noch nicht**“ |
| „Haarschnitt kostet 27 Euro“ (aus Bewertung 31) | unverändert als Name |
| „Meine Firma ist in Kiel und heißt Dachbau Nord“ | „**in Kiel**“ |
| „Ich bin Sabine und möchte eine Seite für mein Nagelstudio Glanzstück“ | „**Sabine**“ |
| „Ich möchte eine Seite in Grün für mein Yogastudio“ | „**Ich möchte eine Seite**“, dazu `kontakt@ichmoechteeineseite.de` |
| „Der Name ist Fahrschule Speed“ | ganzer Satz |

- Farben und Orte: „in Rot“ und „in Grün“ sind behoben. „Ja bitte, **in Gold**“ ergibt den Ort „Gold“. Auf die Ortsfrage steht „Farbe bitte nicht rot“ in der Fußzeile. „Rot am See“ und „Zum **Goldenen** Hirsch“ setzen ungefragt Rot und Gelb.
- Ein falscher Name lässt sich im Gespräch danach **nicht mehr ändern** („Unser Café soll Möwe 7 heißen“ → nicht verstanden).
- *Lösung:* vorhandene Funktion `cFacts` auch bei der Namensfrage zuerst nutzen. Gruß am Anfang abtrennen. Namen vor dem Eintragen bestätigen lassen.

**N6. Gespräch: Bestätigung mit zwei Fehlern.**
- **Falsche Meldung:** Vorschlag „ändere die Überschrift auf ‚Bitte Platz nehmen‘“ → „Ja, umsetzen“ → „**Es wurde nichts geändert.** Nicht umsetzbar …“. Die Überschrift **ist** geändert. Weiterhin wird nach dem Wort „bitte“ in der Antwort gesucht. Der Fall stand in Bewertung 31 (N4).
- **Alte Knöpfe bleiben gültig:** Vorschlag Rot, der Kunde schreibt stattdessen „Farbe grün“, danach auf das alte „Ja, umsetzen“: die Seite wird **rot**. Auch „Später“ und „Ja, schnell erstellen“ aus früheren Fragen bleiben anklickbar.
- Das **getippte** „ja“ auf „Soll ich das umsetzen?“ setzt nichts um, es geht als neuer Wunsch ans Modell.
- *Lösung:* `wEdit` soll Erfolg als Wert zurückgeben. Bei jeder neuen Nachricht alte Knöpfe entfernen. „ja“ und „nein“ dem offenen Vorschlag zuordnen.

**N7. KI-Vorschläge werden inhaltlich nicht geprüft.** Nichts passiert ohne Zustimmung, das ist die wichtigste Verbesserung. Wer schnell auf „Ja“ tippt, bekommt aber:
- Überschrift „Jetzt Kredit ohne Schufa auf betrug.example“, Telefon 0900 123456, Preis 1 €, obwohl der Kunde nichts davon genannt hat;
- „Ich ändere nur die Farbe.“ zusammen mit „entferne FAQ, Preise, Kontaktformular, Öffnungszeiten“, also drei Bausteine weg;
- „Kommt nach betrug.example“ in den Öffnungszeiten über das Zeichen „|“;
- „Farbe nicht rot“ wird als Rot umgesetzt.
- *Lösung:* Nummern, Preise und Zeiten nur, wenn sie im Kundentext stehen, sonst deutlich markieren. „|“, „;“ und Webadressen in Texten ablehnen. Entfernen einzeln und auffällig bestätigen lassen. Das Risiko ist mittel, weil der Kunde alles vorher lesen kann.

**N8. Gespräch: Bei Telefon- und Zeitenfrage bleibt der Kunde stecken.** „Flat White kostet 4,20 Euro“, „mach alles in Türkis“, „füge ein Team hinzu“, „Kannst du eine Galerie einbauen?“ ergeben je „Das sieht nicht nach einer Telefonnummer aus“. „Montags haben wir zu“ ergibt „Bitte mit Uhrzeiten“. Dabei 0 Aufrufe des Sprachmodells, auch bei der ersten Nachricht. „überspringen“ und „Nö“ helfen ohne Modell nicht. Erst „später“ führt weiter. Offen seit Bewertung 31.

**N9. Akquise: Reste der Sperrliste.**
- 10 von 20 Umgehungsversuchen wurden eingetragen, darunter „Holzwurm Tischlerei“ (Wörter vertauscht), `shop.` und `www2.` derselben Domain, Adresse mit `:80`, Mail an `@mail.` derselben Domain, Nummer mit Durchwahl **-0** oder -12, „04321/556677 oder 0171 1234567“. Zwei davon (`.com`, „Schreinerei Holzwurm“) können wirklich andere Firmen sein.
- Steht `null` oder `{}` im Speicher, öffnet der Reiter Akquise nicht (`null` mit Liste geprüft) oder „Eintragen“ tut **nichts und sagt nichts** (JavaScript-Fehler). Wird der Eintrag gelöscht oder unlesbar, sind die Sperren ohne Warnung weg.
- Ein Fehlklick auf „Kein Interesse“ lässt sich nicht zurücknehmen.
- „+490…“ und „431…“ werden beim Sperren erkannt, ergeben für WhatsApp aber weiter falsche Nummern (490431…, 431…).

**N10. Akquise-Texte unverändert:** „Ich habe Ihnen einen … Entwurf … vorbereitet“ in jeder Nachricht, auch ohne Entwurf. „Ich konnte Ihre Webseite  nicht öffnen“ ohne Adresse. Bei 390 px drei Hinweise mit 10 px abgeschnitten, darunter der Rechtshinweis zum UWG. Offen seit 30 und 31. Neu gesehen: „Alte Seite“ ist dunkelblau auf fast schwarz und kaum lesbar.

### Mittel

- **N11. Kunden-Admin versteht Alltagssprache selten** (siehe Zahlen). Nicht verstanden unter anderem: „**Sprechzeiten** Mo-Do 8-18 Uhr, Fr 8-12 Uhr“ beim Zahnarzt, dessen Baustein selbst „Sprechzeiten“ heißt; „Samstag machen wir zu“, „Montag und Dienstag ist Ruhetag“, „Unsere neue **Mailadresse** lautet …“, „Kanzlei heißt jetzt …“, „Nimm den Cargo Transporter raus“, „Avocado-Toast ist ausverkauft“.
  - Übernommen, aber falsch: „Benenne den Knopf ‚Termin buchen‘ um in ‚Jetzt entspannen‘“ meldet „Hauptknopf geändert auf ‚**Termin buchen**‘“. „Montags geschlossen, **sonst 9 bis 19 Uhr**“ überhört den zweiten Teil. „Telefon … und **Mail** …“ überhört die Mail. „Füge **Preise** und Aktuelles hinzu“ fügt nur Aktuelles hinzu.
- **N12. Menü.** Garten: „**Referenzen**“ führt zu „Unser Leistungskatalog“ (es gibt keine Referenzen), „**Angebot**“ zum Leistungskatalog statt zur Anfrage. Dazu zwei fast gleiche Überschriften („Unser Leistungskatalog“ und „Leistungskatalog“). Yoga: „Studio“ führt zu „Studio-Zeiten“ statt zu „Dein Raum zum Ankommen“. Spa: „Gewünschte Anwendung“ ist ein freies Textfeld, obwohl die Liste vorhanden ist.
- **N13. Café nimmt heute 09:00 Uhr an, obwohl es 18:01 Uhr war** (offen seit 28), und 17:59 Uhr bei Schluss um 18 Uhr.
- **N14. Wunsch-Assistent, 15 Sätze:** „Taxiunternehmen mit Vorbestellung“ ist weiter eine **Bäckerei**. „Mein Barbershop heißt Klinge 7, Tel. …, geöffnet …“ übernimmt den halben Satz als Namen, Telefon und Zeiten nicht. „Restaurant ohne Reservierung“ behält das Formular. „Zahnarztpraxis“ und „Elektriker“ bekommen eine kurze Allgemeinseite mit 4 bis 5 Bausteinen, obwohl fertige Vorlagen vorhanden sind. „Steuerberater**in**“ und „Physio“ werden nicht erkannt. „Ich vermiete Wohnmobile“ bekommt keine Buchung. Richtig: „Café … kein Kontaktformular“, „Die Seite soll hell sein“, Yoga, Massage.
- **N15. Erfundene Angaben bleiben stehen:** Adresse und E-Mail aus der Vorlage (`kontakt@servus.de` nach „Servus, ich hab einen Blumenladen“). Gefragt wird danach nie, „unsere Adresse ist …“ und „unsere E-Mail ist …“ werden ohne Modell nicht verstanden.
- **N16. Gesprächsknopf am Handy** liegt bei 797 px (Breite 390), auf der Startseite kein Hinweis. Offen seit 30. „Schau rechts“ stimmt am Handy nicht.

### Niedrig

- **N17. Telefonprüfung zu locker und zu streng:** „000000“, „1.2.3.4.5.6“ und 30 Ziffern werden angenommen. „0431–123456“ mit langem Strich und „0431 123456 (privat)“ werden abgelehnt.
- **N18.** Gutschein über 0 €, 12,555 € und 99.999.999 € angenommen. Garten 0 qm und Datum 2099 angenommen.
- **N19.** 1. Januar in der Terminbuchung gesperrt, in Anfragen (Garten, Café) und bei der Mietwagen-Abholung nicht. Karfreitag und Ostermontag sind in drei von vier Terminformularen buchbar, beim Yoga der Ostermontag.
- **N20.** Preis „1250,50 €“ in der Preisliste ohne Punkt, in der Buchung „1.250,50 €“. Doppelte Punkte in Meldungen. „Noch nicht gebaut: Seite nur teilweise Schau rechts“. Datum im Admin als „2027-01-12“.
- **N21.** Seitenbeschreibung für Suchmaschinen fehlt in allen acht. Speisekarte, Fahrzeuge, Kurse und Gartenleistungen zeigen Symbole statt Fotos, beim Café und beim Garten der größte optische Nachteil. „150 km pro Tag“ steht wie ein Preis und bricht um. Am Handy verdeckt „Anrufen“ Text.

## Zahlen

**Kunden-Admin, 58 neue Sätze (nur Regelwerk), davon 14 zu Preisen; die 50 Zeitangaben stehen getrennt in N2:**

| Ergebnis | Anzahl | Bewertung 31 (38) |
|---|---|---|
| richtig | 19 (33 %) | 14 (37 %) |
| **angenommen, aber falsch oder unvollständig** | **5 (9 %)** | 10 (26 %) |
| ehrlicher Hinweis | 1 (2 %) | 1 |
| nicht verstanden | 33 (57 %) | 13 (34 %) |

- Bei den Preisen allein: 11 von 14 richtig. Bei allen übrigen Sätzen: **8 von 44 richtig, 32 nicht verstanden**.
- Kein sauberer Vergleich mit 31, dort waren viele Sätze zu Zeiten enthalten. Einzelne Zuordnungen sind Ermessenssache.

**Sprachmodell (simuliert):**

| Fall | Ergebnis |
|---|---|
| Änderung vor „Ja, umsetzen“ | nie, in allen 16 Antworten geprüft |
| HTML und Skript | Befehl verworfen, nichts ausgeführt |
| `null`, Text, Liste, falsche Typen | ohne Schaden, ehrliche Antwort |
| 5 Befehle | auf 3 gekürzt |
| Behauptung ohne Befehl („Galerie eingebaut“) | Zusatz „es wurde nichts geändert“ |
| späte Antwort nach neuem Wunsch | verworfen, Grün bleibt |
| keine Antwort | Meldung nach 25 Sekunden |
| „Nein“, Rückgängig | richtig, drei Befehle brauchen drei Schritte |
| Meldung nach „bitte“ im Text, alter Knopf | **falsch** (N6) |

## Was funktioniert

- Kein JavaScript-Fehler und kein waagerechter Überlauf bei 320, 390 und 1280 px in allen acht Exporten.
- Handy-Admin: Anfragen als Karten vollständig lesbar, kein Überlauf in allen Reitern von vier geprüften Seiten.
- Datumsfelder: Vergangenheit, Ruhetag, Öffnungszeit, Feiertag in der Terminbuchung und „Nächster möglicher Tag“ richtig.
- Preise ab 1.000 € richtig in Preisliste, Katalog und Buchung (1.250 €, 1.095 €, 1.500 €).
- Mietwagen: Überschneidung, Rückgabe vor Abholung, Höchstdauer und Öffnungszeit richtig.
- Yoga: „Mittwoch geschlossen“ entfernt den Mittwochskurs richtig.
- Zeiten: ungültige Uhrzeiten („9–25“, „18:75“, „9–9“) werden in beiden Wegen abgelehnt.
- `test_gespraech`, `test_akquise`, `test_tage`, `test_dialog`, `test_alltag` und `test_termin` laufen auf der Kopie ohne Fehler.

## Empfohlene Reihenfolge

1. **N1 und N2:** Zeile ohne lesbares Zeitfenster nie still übernehmen, auch im Export dieselbe Logik nutzen. Das allein entschärft die meisten Fälle.
2. **N3 und N9:** Sperrliste in „sicher gesperrt“ und „ähnlich, bitte prüfen“ teilen, anzeigen und korrigierbar machen.
3. **N6:** zwei kleine Eingriffe mit großer Wirkung auf das Vertrauen.
4. **N5 und N8:** erst Angaben auslesen, dann die offene Frage auswerten, den Rest ans Modell.
5. **N4:** eine gemeinsame Preisfunktion.

**Zur Arbeitsweise:** Fünf Zeitangaben und mehrere Sätze zum Namen aus den Tabellen von Bewertung 31 sind unverändert falsch, die Tests sind trotzdem grün. Vorschlag: die Tabellen aus N1, N2, N3 und N5 vollständig als Testfälle übernehmen, mit Vergleich der buchbaren Zeiten im Export.

## Nicht geprüft

Echtes Sprachmodell, echte Standortsuche, echte Geräte, Safari, Firefox, Mikrofon, echter Versand, Server, Domain, „Neu aus Website“, Kundenliste, Social Media, „Website bearbeiten“, Datei-Upload, das Sprachmodell im Kunden-Admin (`aiEdit`), die jeweils anderen drei Stile. „mm/dd/yyyy“, „Choose Files“ und die Ersatz-Serife bei „minimal“ kommen vom Prüfbrowser und wurden nicht gewertet. Rechtshinweise sind keine Rechtsberatung.
