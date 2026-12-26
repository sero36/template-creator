# Bewertung 31: unabhängige Prüfung mit acht Varianten, Gespräch mit Sprachmodell (simuliert), Sperrliste, Öffnungszeiten und Terminbuchung (26.12.2026)

**Geprüfter Stand:** `index.html`, md5 `1308e637fc22d0334f9eca57235543b9` (Commit `fb5d9a77a`), eingefrorene Kopie. Am Ende der Tests war die Datei im Arbeitsordner unverändert.

**Verfahren:** Raster wie Bewertung 30 (9 = kaum Mängel, 7 = solide, 5 = durchschnittlich).
- Acht Branchen, die in 28, 29 und 30 nicht vorkamen, zwei pro Stil. Diese Kombinationen aus Branche und Stil stehen in keiner früheren Notentabelle. Die Branchen selbst kamen teils in 24 bis 27 vor.
- Export über `http://tc.test/` mit Playwright/Chromium. Ganze Seiten bei 1280 px angesehen, bei 390 px zwei ganze Seiten. Überlauf bei 1280, 390 und 320 px in allen acht gemessen.
- 55 Fälle in fünf Anfrageformularen, 15 Terminabsendungen in drei Terminformularen, alle Menü- und Kopfknöpfe geklickt.
- 38 Sätze im Kunden-Admin, 4 Gespräche mit 46 Nachrichten, 8 erste Nachrichten einzeln, 22 Formulierungen für Öffnungszeiten mit Kontrolle der buchbaren Zeiten im Export, 18 Antworten des Sprachmodells, 19 Umgehungsversuche der Sperrliste, 10 Sätze im Wunsch-Assistenten.
- **Sprachmodell und Standortsuche sind nur simuliert.** Ob das echte Modell brauchbar antwortet, ist **nicht belegt**.

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt |
|---|---|---|---|---|---|
| gebaeudereinigung_klassisch | 7 | 6 | 6 | 6 | 6,25 |
| barbershop_klassisch | 7 | 7 | 7 | 6 | **6,75** |
| restaurant_bold | 7 | 6 | 7 | 6 | 6,50 |
| webagentur_bold | 6 | 5 | 5 | 6 | **5,50** |
| fitnessstudio_minimal | 7 | 7 | 6 | 6 | 6,50 |
| heilpraktiker_minimal | 7 | 7 | 7 | 6 | **6,75** |
| immobilienmakler_glas | 7 | 5 | 5 | 6 | 5,75 |
| optiker_glas | 7 | 7 | 6 | 6 | 6,50 |
| **Durchschnitt** | **6,88** | **6,25** | **6,13** | **6,00** | **6,31** |

**Gesamtnote 6,31** (Bewertung 30: 6,19). Der Unterschied ist klein und kann an den Branchen liegen.

Getrennt, nicht in der Gesamtnote:

| Bereich | Note | Bewertung 30 |
|---|---|---|
| **Gespräch** | **4/10** | 3 |
| **Akquise** | **6/10** | 5 |
| **Wunsch-Assistent** | **4/10** | 5 |

## Sind die Mängel aus Bewertung 30 behoben?

| Nr. | Ergebnis | Beleg |
|---|---|---|
| N1 Antworten ungeprüft auf der Seite | **teilweise** | „Moin“ baut nichts mehr, Nummer, Ort, Farbe und Zeiten werden aus dem ersten Satz gelesen. „Hallo zusammen“, „Moin moin“ und „Hallo!!“ mit Emoji scheitern weiter (N2). |
| N2 Zeiten im Gespräch und Termine | **teilweise** | „Di bis Sa von 12 bis 20 Uhr“ und „Mo–Fr 8–17, Sa 9–12“ stimmen. „… **und** Sa 9–12 Uhr“ ist unverändert falsch (N1). |
| N3 Sperrliste | **weitgehend behoben** | Schreibweise, Rechtsform, gängige Nummernformate, Standortsuche und „Löschen“ halten. Reste in N7. |
| N4 Unbelegtes in der Nachricht | **teilweise** | Text zu „Neu“ ist neutral. „Entwurf vorbereitet“ bleibt immer stehen (N8). |
| N5 Absender | **behoben** | Ohne Absender wird nichts geöffnet. „xxx“ genügt allerdings. Falsche Nummern teils offen (N7). |
| N6 täglich 0–24 | **behoben** | Reservierung um 03:00 und 23:30 angenommen. Samstag beim Umzug und Vorlauffristen nicht nachgeprüft. |
| N7 abgeschnittener Hinweis am Handy | **nicht behoben** | N8 |
| N8 Logo | **teilweise** | Hochladen funktioniert jetzt, das Gespräch geht weiter. Abbruch der Dateiauswahl bleibt eine Sackgasse (N12). |
| N10 Preise im Gespräch | **teilweise** | „Preis von X auf 30 Euro“ geht. Preisliste und Terminbuchung widersprechen sich danach (N5). |
| N11 „Später“ | **behoben** bei der Namensfrage | „überspringen“ wird nicht verstanden, alte Knöpfe bleiben aktiv. |
| N14 Knopf „Gespräch“ am Handy | **nicht behoben** | Position 797 px bei 390 px Breite, auf der Startseite kein Hinweis. |

## Neue und weiter offene Mängel

### Kritisch

**N1. Gespräch: Öffnungszeiten ergeben oft falsche Termine, und das Gespräch meldet trotzdem Erfolg.** Von 22 Formulierungen waren 7 richtig und 1 wurde ehrlich zurückgefragt. **14 wurden übernommen, aber falsch.**

*Nachstellen:* „Ich bin Friseur“ → Name → „später“ → „später“ → Zeiten eingeben → exportieren → Termin wählen.

| Eingabe | Ergebnis |
|---|---|
| „Mo-Fr 8-17 Uhr **und** Sa 9-12 Uhr“ | eine Zeile „Mo–Fr: 8–17 Uhr und Sa 9–12 Uhr“, **Samstag nicht buchbar** |
| „Montag bis Freitag 8:30 bis 17:30 Uhr, **Mittwoch geschlossen**“ | Mittwoch wird überhört und **ist buchbar** |
| „Mo–Fr 9-18 Uhr **außer Mittwoch**“ | steht auf der Seite, Mittwoch ist trotzdem buchbar |
| „**Mo, Mi, Fr** 9-13 Uhr“ | nur Freitag bleibt übrig |
| „Mo-Do 9-12 **und 14-18** Uhr, Fr 9-12 Uhr“ | Seite richtig, **Nachmittag nicht buchbar** |
| „Fr und Sa 20 bis 4 Uhr“, „Mo-Fr 18 bis 2 Uhr“ | Seite zeigt die Nachtzeit, buchbar bleiben Di–Sa 9 bis 16:30, ohne Hinweis |
| „von Montag bis Freitag 9.30 Uhr bis 18.30 Uhr“, „wochentags 9 bis 18 Uhr“, „Mo-Fr ab 9 Uhr“ | Termine bleiben auf den alten Vorlagenzeiten, ohne Hinweis |
| „Mo-Fr **25-30 Uhr**“ | angenommen, **buchbar sind 25:00 bis 29:00 Uhr** |
| „Do 9-21 Uhr, **sonst** 9-18 Uhr“ | „sonst“ wird als **Sonntag** gelesen, Mo, Di, Mi, Fr, Sa entfallen |

- *Ursache:* `ozRows` trennt nur an Komma und Semikolon, verwirft Teile ohne Ziffer („geschlossen“) stillschweigend. `ozSyncTermin` liest nur das erste Zeitfenster je Zeile und gibt bei Nachtzeiten nichts zurück. Keine Grenze bei 24 Uhr.
- *Lösung:* Zeiten einmal sauber in Tag → Fenster zerlegen, für Gespräch **und** Kunden-Admin. Was nicht vollständig gelesen wurde, nicht übernehmen, sondern zurückfragen („Mo–Fr 8–17, Sa 9–12, stimmt das?“).

**N2. Gespräch: Begrüßungen, Namen und Nebensätze werden weiter falsch eingetragen.**

| Eingabe | Ergebnis |
|---|---|
| „Hallo zusammen“ (erste Nachricht) | Überschrift „**Hallo zusammen**“, Branche unbekannt. Der folgende vollständige Satz mit Barbershop, Nummer und Zeiten wird **nicht verstanden**, die Barbershop-Vorlage kommt nie |
| „Guten Morgen! Wir sind eine kleine Imkerei …“ | Überschrift „**Guten Morgen**“ |
| „ich **heiße Murat** … der Laden heißt Blade & Beard“ | Firma „**Murat**“, der Ladenname geht verloren, E-Mail `kontakt@gutentag.de` |
| „Haarschnitt kostet 27 Euro“ auf die Namensfrage | Firma „**Haarschnitt kostet 27 Euro**“ |
| „Ja bitte, **in Rot**“ auf die Logofrage | Ort „**Rot**“ in der Fußzeile, Farbe bleibt |
| „in Bezug auf Preise günstig“ | Ort „**Bezug**“ |
| „Ich hab nen Unfallschaden-Gutachter-Büro“ | E-Mail `kontakt@ichhabnen.de` |
| „**Preis von Shooting auf 1.250 Euro**“ auf die Zeitenfrage | Öffnungszeiten: „**Preis von Shooting auf: 1.250 Euro**“ |

- *Lösung:* Gruß am Satzanfang abtrennen. Bei „der Laden heißt“ den Laden vor der Person nehmen. Farben und Wendungen nie als Ort. Bei der Zeitenfrage nur Texte mit Tag **und** Uhrzeit. Jeden Namen vor dem Eintragen bestätigen lassen.

**N3. Sprachmodell: Fremde Inhalte landen auf der Seite.** HTML und Skripte werden nicht ausgeführt, im Gespräch und im Export (geprüft). Inhaltlich gibt es aber keine Kontrolle:
- Simulierte Antwort auf „Kannst du das etwas pfiffiger gestalten?“: Überschrift „**Jetzt Kredit ohne Schufa auf betrug.example**“, Telefon **0900 123456**, Preis „Schnitt kurz“ **1 €**. Alle drei wurden ohne Rückfrage umgesetzt.
- Ebenso als sichtbarer Text: `<img src=x onerror=…>` als Überschrift, `<script>…` in den Öffnungszeiten, „Kommt alle nach betrug.example“ als Öffnungszeit.
- Ein einziger Befehl „entferne FAQ, Preise, Kontaktformular, Öffnungszeiten …“ entfernt **vier Bausteine**, während der Text sagt „Ich habe nur die Farbe geändert.“
- *Lösung:* Telefon, Preise und Zeiten nur übernehmen, wenn die Zahl im Satz des Kunden steht. Texte mit `<`, `>`, `|`, Webadressen ablehnen. Entfernen und Überschriften erst nach „Übernehmen“ ausführen. Strukturierte Operationen statt freier Sätze (der Kunden-Admin hat das in `aiEdit` schon).

### Hoch

**N4. Sprachmodell: Die Meldung ist nicht immer ehrlich, und es gibt keine Zeitgrenze.**
- „Erledigt, ich habe eine Galerie … eingebaut und deine Seite bei Google angemeldet“ ohne Befehl: wird **so angezeigt**, obwohl nichts geschah. „Die Galerie ist jetzt drin! Nicht umsetzbar: baue eine Galerie ein.“ widerspricht sich.
- Umgekehrt: Überschrift „Bitte Platz nehmen“ wird gesetzt, gemeldet wird „**Nicht umsetzbar**“ (das Wort „bitte“ gilt als Fehler).
- Antwortet das Modell nie, bleibt „Ich überlege …“ stehen (nach 13 Sekunden noch da, im Code keine Grenze).
- Eine späte Antwort überschreibt neuere Wünsche: Kunde sagt „Farbe grün“, danach kommt die alte Antwort mit Rot, die Seite wird rot.
- Bei kaputtem JSON heißt es „nicht erreichbar“, was ungenau, aber unschädlich ist.
- *Lösung:* Bei keiner ausgeführten Änderung fest anfügen „Es wurde nichts geändert“. Zeitgrenze 20 Sekunden. Veraltete Antworten verwerfen. Rückgabewert von `wEdit` statt Wortsuche.

**N5. Sprachmodell: Es wird zu selten und mit zu wenig Wissen gefragt.** Für den Wunsch des Inhabers („ein richtiges Gespräch, die KI denkt mit“) ist das der größte Abstand.
- Solange das Gespräch nach Telefon oder Zeiten fragt, geht **nichts** an das Modell. „Montag geschlossen“, „mach es gelb“, „Kannst du eine Galerie einbauen?“ werden mit „Das sieht nicht nach einer Telefonnummer aus“ oder „Bitte mit Uhrzeiten“ abgewiesen (0 Aufrufe gemessen). Auch die erste Nachricht mit unbekannter Branche geht nie dorthin.
- Das Modell bekommt nur den letzten Satz und die Bausteinnamen, nicht Firma, Branche, Preisnamen, Zeiten oder Verlauf. Es kann daher weder „Preis von …“ richtig benennen noch auf „nein, das andere“ eingehen.
- Erlaubte Befehle enthalten keinen Firmennamen, keine Adresse, keine E-Mail und keinen Ort.
- *Lösung:* Jede nicht passende Antwort ans Modell geben, danach die offene Frage wiederholen. Aktuellen Seitenstand und die letzten sechs Nachrichten mitsenden.

**N6. Preise: Preisliste und Terminbuchung widersprechen sich.**
- Gespräch: „Schnitt kurz kostet 45 Euro“ → Preisliste „ab 45 €“, in der Buchung weiter „Schnitt kurz mit Föhnen · **42,00 €**“.
- Kunden-Admin, Barbershop: „Preis von Haarschnitt und Bart auf 40 €“ → Buchung 40 €, Preisliste „Schnitt und Bart“ weiter **38 €**.
- Kunden-Admin, Fitness: „Standard kostet 36,90 € im Monat“ → „36,90 €“ ohne „mtl.“, in den Mitgliedschaften weiter 34,90 €.
- „Lösche den Preis für Onlineshop“ löscht im Gespräch die ganze Preisliste. „Preis auf 0 Euro“ wird angenommen. „erhöhe alle Preise um 10 %“ ergibt „Das ist schon auf der Seite.“
- Preise ab 1.000 € werden an beiden Stellen richtig dargestellt (12.500 €, 710.000 €, 865.500,50 €). Nur „1250,50“ bleibt ohne Punkt.

**N7. Akquise: Die Sperrliste hat noch Lücken.** Gesperrt: „Salon Sperre GmbH“, 0431 777777, info@salon-sperre.de, www.salon-sperre.de. Von 19 Versuchen wurden 9 trotzdem eingetragen (einer davon exotisch, mit Sonderziffer „０“):
- **gleiche Webseite** und `kontakt@` statt `info@` derselben Domain (Domain wird nicht gespeichert);
- „Salon Sperre Inh. Meier“, „Friseur Salon Sperre“, „Sperre Salon“, in der Suche „Salon Sperre Kiel“ mit Handynummer;
- „431 777777“, „+490431777777“, „0431 777777-0“. Diese drei ergeben zudem falsche WhatsApp-Nummern (431… ist Österreich). „0151/1234567 oder 0431 5“ wird zu einer einzigen Nummer verschmolzen.
- Die Sperre liegt nur im Browser. Wird `tc-akq-sperre` gelöscht oder beschädigt, sind alle Sperren **ohne Warnung** weg, und eine auf „Neu“ zurückgestellte Firma ist wieder anschreibbar. Steht dort `null`, öffnet der Reiter Akquise gar nicht mehr (JavaScript-Fehler).
- Die Sperrliste ist nirgends einsehbar, ein versehentlicher Klick lässt sich nicht korrigieren.
- *Lösung:* Domain mitspeichern, ähnliche Namen im selben Ort warnen, Nummern vereinheitlichen, Liste anzeigen und sichern, Beschädigung melden.

**N8. Akquise: Texte und Hinweise.**
- „Ich habe Ihnen einen unverbindlichen **Entwurf** für eine moderne Webseite **vorbereitet**“ steht in jeder Nachricht, auch wenn keiner existiert.
- Status „Seite läuft nicht“ ohne Webadresse: „Ich konnte Ihre Webseite  nicht öffnen.“
- Bei Status „Seite ok“ bietet die Nachricht ungefragt eine neue Webseite an. Sie lässt sich nicht im Werkzeug ansehen, nur in WhatsApp oder im Mailprogramm.
- 390 px: Alle drei Hinweise sind 10 px groß und abgeschnitten, auch der Satz „‚keine Webseite im Eintrag‘ heißt nicht sicher ‚keine Webseite‘“ und der Hinweis auf das UWG. Offen seit Bewertung 30.

**N9. Kunden-Admin: Öffnungszeiten weiter unzuverlässig.** Der Kunden-Admin nutzt eine eigene Logik, die an anderen Sätzen scheitert als das Gespräch.
- „Öffnungszeiten **Di bis Sa von 12 bis 20 Uhr**“ (im Gespräch richtig): Die Seite zeigt danach „Mi–Fr 9–18:30“ **und** „Di bis Sa 12–20“. Mittwoch ab 09:00 buchbar.
- „Samstag **und** Sonntag 8-22 Uhr“ ändert nur Sonntag. „**Fr und** Sa 20 bis 4 Uhr“ ändert nur Samstag.
- „Montag haben wir jetzt auch offen, 10 bis 18 Uhr“ schreibt „**Mo haben wir jetzt auch offen,**“ in die Tabelle, Montag bleibt nicht buchbar.
- „Dienstag und Mittwoch geschlossen“ schließt nur Mittwoch (offen seit 28).

### Mittel

- **N10. Menü und Knöpfe führen falsch.** Webagentur: „Referenzen“ und der große Knopf „Referenzen ansehen“ führen zu „Was wir bauen“, **Referenzen gibt es nicht**. Immobilien: „Wert ermitteln lassen“ führt zur Leistungsliste statt zum Formular, unter „Sprechen wir über Ihr Anliegen“ steht „Objekte ansehen“. Gebäudereinigung: „Angebot“ führt zu Leistungen. Fitness: „Training“ führt zu Mitgliedschaften.
- **N11. Restaurant nimmt heute 12:00 Uhr an, obwohl es etwa 17 Uhr war.** Nur „vergangener Tag“ wird geprüft, nicht die Uhrzeit (offen seit 28).
- **N12. Gespräch, kleinere Lücken.** Dateiauswahl abbrechen: keine weitere Frage, „0431 123456“ wird nicht verstanden. „Farbe bitte **nicht rot**“ setzt Rot. „Öffnungszeiten Montag geschlossen“ → „Das ist schon auf der Seite.“ „Samstag 10-14 Uhr“ löscht alle anderen Tage und meldet zugleich „übernommen“ und „nicht verstanden“. Name, Adresse, E-Mail, „rückgängig“, „danke“ und „mach es dunkler“ werden ohne Modell nicht verstanden.
- **N13. Wunsch-Assistent.** „Taxiunternehmen mit Vorbestellung“ ergibt eine **Bäckerei** („Brot, das noch nach Backstube duftet“). „Mein Barbershop heißt Klinge 7, Tel. 0421 998877, geöffnet Di-Sa 10-19 Uhr“: Firma ist der halbe Satz, Telefon und Zeiten überhört. „Restaurant ohne Reservierung“ behält das Formular. „Die Seite soll hell sein“ wird Firmenname. „Physio Schmidt mit Terminbuchung“ und „Hundesalon …, Termine buchen“ bekommen keine Terminbuchung. Das Gespräch liest solche Angaben schon besser. Diese Funktion sollte dieselbe Auswertung nutzen.
- **N14. Terminformular nimmt Telefon „abc“ an** (alle drei Seiten, offen seit 29) und verspricht „Die Bestätigung folgt per E-Mail“, ohne E-Mail-Versand.
- **N15. Erfundene Daten bleiben stehen.** Nach dem Gespräch zeigt die Seite „Hafenstraße 21, 24103 Kiel“, „Gutachterallee 6, 50823 Köln“ oder „Musterstraße 1, 12345 Musterstadt“ sowie erfundene E-Mail-Adressen. Gefragt wird danach nie.

### Niedrig

- **N16.** Reinigungsfläche 0 und 2,5 qm sowie 99.999.999 qm angenommen. Datum 2050, 2062 und 2099 angenommen. Name mit 3.000 Zeichen angenommen.
- **N17.** 1. Januar im Terminformular gesperrt, in den Anfragen von Reinigung und Fitness nicht. Karfreitag 2027 ist bei Barbershop und Optiker buchbar.
- **N18.** Barbershop bietet zwischen 14 und 17 Uhr nur volle Stunden und nichts nach 17:00, obwohl bis 18:30 geöffnet ist.
- **N19.** Fitness nennt Tarife doppelt (Mitgliedschaften und „Beliebte Tarife“). Immobilienpreise mit „,00 €“. Speisekarte, Objekte und Brillen zeigen Symbole statt Bilder, bei Immobilien ein großer Nachteil.
- **N20.** Gespräch: „Schau rechts“ (am Handy oben), „empfehle die markierten Funktionen“ (keine Markierung), „Noch nicht gebaut: Seite nur teilweise Schau rechts“, doppelte Punkte. Datum in Anfragen im Admin weiter „2027-01-12“.
- **N21.** Seitenbeschreibung für Suchmaschinen fehlt in allen acht. Akquise lehnt `g.co/kgs`, `share.google` und `www.müller-optik.de` weiter ab. Suchtreffer verschwinden nach jedem „Eintragen“.

## Zahlen

**Kunden-Admin, 38 Sätze (nur Regelwerk):**

| Ergebnis | Anzahl | Bewertung 30 (42) |
|---|---|---|
| richtig | 14 (37 %) | 9 (21 %) |
| **angenommen, aber falsch oder unvollständig** | **10 (26 %)** | 4 (10 %) |
| ehrlicher Hinweis | 1 | 0 |
| nicht verstanden | 13 (34 %) | 29 (69 %) |

- 10 von 24 übernommenen Änderungen (42 %) sind fehlerhaft (vorher 31 %). Diesmal waren bewusst viele Sätze zu Zeiten und Preisen dabei, die Zahlen sind daher kein sauberer Vergleich.
- *Falsch:* Preis Haarschnitt und Bart · Montag auch offen · Di bis Sa 12 bis 20 · Dienstag und Mittwoch geschlossen · Telefon mit E-Mail (E-Mail fehlt) · „unter die Überschrift“ (ersetzt die Überschrift) · Fr und Sa 20 bis 4 · „Entferne Alina Tran“ (löscht das ganze Team) · Standard 36,90 € · Samstag und Sonntag 8-22.
- Bei drei dieser zehn (Montag auch offen, Di bis Sa, Fr und Sa) weist ein Text darauf hin, dass die Termine zu prüfen sind.
- *Nicht verstanden (Auswahl):* „Der Zander kostet jetzt 23,90“, „Sonntag haben wir künftig Ruhetag“, „Unsere Adresse ist jetzt …“, „Wir heißen jetzt …“, „Onlineshop ab 12.000 €“, „Freitag bis 21 Uhr geöffnet“.

**Gespräch, 46 Nachrichten in vier Gesprächen (ohne Sprachmodell):**

| Gespräch | passend | falsch oder überhört | nicht verstanden |
|---|---|---|---|
| Barbershop, Start mit „Hallo zusammen“ | 1 | 2 | 7 |
| Tierfotografin (Handy) | 3 | 3 | 6 |
| Unfallgutachter | 5 | 2 | 5 |
| Imkerei (unbekannte Branche) | 3 | 1 | 8 |
| **Summe** | **12** | **8** | **26** |

Von den 26 nicht verstandenen Nachrichten gingen 19 an das Sprachmodell, wenn es angebunden ist. **7 kämen dort nie an**, weil gerade nach den Zeiten gefragt wird (bei der Telefonfrage gilt dasselbe). Was das echte Modell aus den 19 machte, ist offen.

Die Sätze hat der Prüfer ausgewählt, einzelne Zuordnungen sind Ermessenssache.

## Was funktioniert

- Kein JavaScript-Fehler, kein waagerechter Überlauf bei 320, 390 und 1280 px in allen acht Exporten. Handy-Admin ohne Überlauf in allen Reitern, Anfragen und Termine vollständig lesbar.
- Datum in der Vergangenheit, Ruhetag, Mittagspause, E-Mail, Telefon in Anfragen, Pflichtfelder und Zustimmung werden richtig geprüft. Nachtzeiten („Mo-So 18-2 Uhr“) steuern die Reservierung richtig.
- Doppelbuchung, Leistungsdauer und kürzerer Samstag stimmen bei allen drei Terminseiten.
- Gespräch: Unfallgutachter wird erkannt, Logo erstellen und hochladen, falsche Nummer zurückgefragt, unbekannter Preisname ehrlich gemeldet.
- Sprachmodell: kein HTML und kein Skript ausgeführt, falsche Datentypen, leere Antworten und Fehler ohne Schaden, höchstens drei Befehle.
- Akquise: ohne Absender wird nichts geöffnet, jede Nachricht hat einen Abmeldehinweis, kein automatischer Versand, die Statuswahl „Neu“ hebt eine Sperre nicht auf.
- `test_gespraech.js`, `test_akquise.js`, `test_dialog.js` und `test_alltag.js` laufen auf der Kopie ohne Fehler.

## Empfohlene Reihenfolge

1. **N1 und N9 zusammen:** eine gemeinsame Zeitenlogik mit Rückfrage bei Unklarem. Falsche Termine sind der teuerste Fehler für Kunden.
2. **N3 und N4** vor dem ersten Einsatz mit echtem Sprachmodell.
3. **N5 und N2:** Das Modell von der ersten Nachricht an einbinden, mit Seitenstand und Verlauf.
4. **N7 und N8** vor dem ersten echten Kontakt.
5. **N6 und N10:** kleine Eingriffe.

**Zur Arbeitsweise:** Das Muster aus 28 bis 30 besteht weiter. Der in Bewertung 30 zitierte Satz ist repariert, ein Nachbarsatz nicht („Mo-Fr 9-18 Uhr **und** Sa …“ stand sogar schon in der Tabelle von Bewertung 30). Die Tests sind grün, weil sie den reparierten Satz prüfen. Hilfreich wäre ein Test mit vielen Formulierungen, der jeweils die **buchbaren** Zeiten im Export vergleicht.

## Nicht geprüft

Echtes Sprachmodell, echte Standortsuche, echte Geräte, Safari, Firefox, Mikrofon, echter Versand, Server, Domain, „Neu aus Website“, Kundenliste, Social Media, „Website bearbeiten“, Datei-Upload in Formularen, das Sprachmodell im Kunden-Admin (`aiEdit`), die Webseiten-Prüfung nur über `test_akquise.js`, die jeweils anderen drei Stile. „mm/dd/yyyy“, „Choose Files“ und die Ersatz-Serife bei „minimal“ kommen vom Prüfbrowser und wurden nicht gewertet. Rechtshinweise sind keine Rechtsberatung.
