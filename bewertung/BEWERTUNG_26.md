# Bewertung 26: unabhängige Prüfung mit acht neuen Branchen, Nachprüfung von Bewertung 25, Domain-Check und Wunsch-Assistent (26.12.2026)

**Geprüfter Stand:** `index.html`, md5 `1d78f7ee3f11e7ac80fd7c8bf847a961`, Commit `c4beaa4b4`, während der Prüfung unverändert.

**Verfahren:** Raster und Skala wie Bewertung 25 (9 = kaum Mängel, 7 = solide, 5 = durchschnittlich).
- Acht Branchen, die in keiner der Bewertungen 1 bis 25 vorkommen, je zwei pro Stil. Export über `http://tc.test/` mit Playwright/Chromium, Fotos geladen.
- Alle 8 Seiten vollständig bei 1280 und 390 px angesehen, bei 320 px die Kopfbereiche; Textüberläufe bei 320 und 360 px gemessen.
- Bedient: alle Menü- und Kopfknöpfe, alle 6 Anfrageformulare (Gutschein nur mit einer Eingabe), 4 der 5 Terminformulare, Admin, Studio, Wunsch-Assistent. 62 Prompt-Wünsche wurden, soweit angenommen, bis zum gespeicherten Seitenstand verfolgt, bei Öffnungszeiten bis zu den buchbaren Zeiten.
- Zusätzlich 12 Wünsche (überwiegend die Originalsätze) und weitere Fälle aus Bewertung 25 nachgestellt.

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt |
|---|---|---|---|---|---|
| autowerkstatt_klassisch | 7 | 5 | 7 | 6 | 6,25 |
| nachhilfe_klassisch | 6 | 6 | 6 | 6 | 6,00 |
| fitnessstudio_bold | 7 | 6 | 6 | 6 | 6,25 |
| sanitaer-heizung_bold | 7 | 6 | 5 | 6 | 6,00 |
| optiker_minimal | 7 | 5 | 6 | 6 | 6,00 |
| hochzeitsplaner_minimal | 7 | 6 | 6 | 6 | 6,25 |
| massage-spa_glas | 7 | 6 | 7 | 6 | **6,50** |
| catering_glas | 7 | 6 | 6 | 6 | 6,25 |
| **Durchschnitt** | **6,88** | **5,75** | **6,13** | **6,00** | **6,19** |

**Gesamtnote 6,19** (Bewertung 25: 6,06). Der Unterschied von 0,13 ist klein, die Branchen sind andere. Einen belegten Qualitätssprung gibt es nicht.
- **Design besser** (6,25 → 6,88): Alle acht Fotos passen zur Branche, der Dekostreifen ist weg.
- **Funktion kaum besser** (5,50 → 5,75): Öffnungszeiten per Prompt sind weiter defekt.
- **Bedienung etwas schlechter** (6,50 → 6,13): falsche Menüziele, doppelte Formulare.

**Nicht in der Note enthalten**, weil das Raster nur Kundenseiten bewertet:
- Studio-Reiter **„Domain“: 3/10**
- **Wunsch-Assistent** (lokale Regeln): **3/10**

## Sind die Mängel aus Bewertung 25 behoben?

| Nr. | Ergebnis | Beleg |
|---|---|---|
| N1 Öffnungszeiten | **nicht behoben** | Andere Tage werden nicht mehr gelöscht. Der Originalsatz erzeugt aber weiter falsche Daten, dazu ein neuer Folgefehler (siehe N1 unten). |
| N2 Preise | **teilweise** | Beide Originalfälle stimmen: „Haarschnitt und Bart“ 42 €, „Folgetermin“ 70 €, Liste und Formular gleich. Gleiche Fehlerart bei neuen Branchen (N3 unten). |
| N4 hängendes Foto | **behoben** | Bild bleibt aus, 404 und blockiert: Zeichnung steht nach 1 s und nach 7 s, bei 1280 und 390 px. |
| N5 Sortimentspreise | **teilweise** | Käsekuchen (beide Sätze) und Rosenstrauß klappen. „Das Reihenhaus mit Garten kostet jetzt 675.000 €“ weiter: „nicht verstanden“. |
| N6 Uhrzeit | **teilweise** | 03:00 wird abgelehnt. Geprüft wird nur „vor 6 Uhr“, nicht die Öffnungszeit. Café (Mo–Fr 8–18 Uhr): **06:00 und 23:30 werden bestätigt.** |
| N7 Dekostreifen | **behoben** | Auf keinem der acht Fotos sichtbar. |
| N8 Texte bei 320 px | **teilweise, mit Rückschritt** | Heilpraktiker behoben. Immobilien: Preise reichen bis 336 px bei 320 px Breite. Steuerberater: „ab 190 €“ bis 348 px. Der Eingriff verkleinert dafür alle Hauptüberschriften (N5 unten). |
| N9 falsche Ziele | **nur ein Fall behoben** | Blumenladen „Strauß bestellen“ führt jetzt zum Formular. Unverändert: „Barbers“ → Terminformular, Garten „Angebot“ und „Referenzen“ → Leistungen, Physiotherapie „Behandlungsarten“ → Vorteile, Menüpunkt „Team“ bleibt nach dem Entfernen stehen, Immobilien-Schluss „Sprechen wir über Ihr Anliegen“ mit Knopf „Objekte ansehen“. |

**Bilanz: 2 von 8 vollständig behoben (N4, N7), 4 teilweise (N2, N5, N6, N8), 2 überwiegend offen (N1, N9).** Die Commit-Texte nennen alle acht als erledigt.
N3 (Fotos von Pexels, Datenschutz-Entwurf erwähnt keinen externen Abruf) ist unverändert offen. Alle acht Seiten rufen `images.pexels.com` auf.

## Neue Mängel

### Kritisch

**N1. Eine Öffnungszeit für einen Tag kürzt die Buchungszeiten aller Tage.**
- *Optiker:* „Öffnungszeiten Sa 10-12 Uhr“. Danach sind auch **Montag bis Freitag nur noch 10:00 bis 11:30 buchbar**, obwohl die Seite 9:30–18:30 Uhr zeigt. Vorher 11 Zeiten je Werktag, danach 4.
- *Barbershop, Originalsatz aus Bewertung 25:* „Ändere die Öffnungszeiten am Samstag auf 9 bis 13 Uhr“. Die Seite zeigt nun drei Zeilen: „Di–Fr 9–18:30“, „**Sa 9–16 Uhr**“ und „**am Samstag auf** 9 bis 13 Uhr“. Dienstag bis Freitag enden die Termine um 11:30.
- *Massage:* „am Sonntag 11 bis 15 Uhr“ macht den Sonntag nicht buchbar, kürzt aber alle anderen Tage.
- *Doppelte Zeilen auch bei:* „Freitag 7:30-14 Uhr“, „Mo-Do 8-18 Uhr, Fr 8-14 Uhr“ (alte Zeile „Mo–Fr“ bleibt stehen), „Mo bis Fr 8 bis 16 Uhr“, „Sonntag 10-18 Uhr“, „Samstag 10-14 Uhr“.
- Von 11 angenommenen Öffnungszeiten-Wünschen war **genau einer richtig**.
- *Ursache:* Der Code bildet aus allen Tagen eine gemeinsame Zeitspanne (`lo`/`hi`) und vergleicht Tage nur als Text. `test_alltag.js` prüft sogar, dass nach „Sa 10-12“ **alle** Zeiten zwischen 10 und 12 liegen. Der Test schreibt den Fehler also fest.
- *Lösung:* `zeiten` gar nicht kürzen. Die Seite filtert bereits selbst je Tag nach den Öffnungszeiten. Tage in Mo bis So auflösen und betroffene Zeilen aufteilen.

**N2. Domain-Check: .de- und .eu-Domains erscheinen voraussichtlich immer als „frei – registrierbar“.**
- Das Werkzeug wertet jede 404-Antwort von `rdap.org` als „frei“. Laut Betreiber antwortet `rdap.org` bei .de **immer** mit 404, weil DENIC keinen Dienst bei IANA eingetragen hat (Issue 11 im Projekt `rdap-org/rdap.org`, Antwort vom 24.12.2026). Für .eu ist laut `rdaplookup.org` ebenfalls kein Dienst bekannt.
- *Nachgestellt mit genau diesem Verhalten:* `heise.de` → **„frei – registrierbar“**.
- .de ist die wichtigste Endung dieses Produkts. Ein Kunde bekäme eine vergebene Domain als frei genannt.
- `test_domain.js` fällt nicht auf, weil er für .de die Antwort „belegt“ (200) simuliert, die es so nicht gibt.
- *Einschränkung:* `rdap.org` ist aus dieser Umgebung gesperrt, die Live-Abfrage wurde nicht ausgeführt. Lässt der Browser die 404-Antwort nicht durch, stünde dort „nicht prüfbar“.
- *Lösung:* „frei“ nur bei Endungen mit eingetragenem Dienst anzeigen, sonst „nicht prüfbar“. Für .de eine zulässige Abfrage bei DENIC klären.

### Hoch

**N3. Preisänderung trifft weiter falsche Artikel oder erzeugt Widersprüche.**
- *Falscher Artikel (Fitness):* „Premium 12 Monate kostet 54,90 €“ ändert **„Standard 12 Monate“** von 34,90 auf 54,90 €. Premium bleibt bei 49,90 €. Meldung: „Preis ‚Monate‘ geändert“. Namen mit Ziffern werden abgeschnitten.
- *Falscher Artikel (Catering):* „Klassisches Buffet kostet 30 €“ ändert den Richtpreis „Buffet ab 26 €“ auf „ab 30 €“. Das klassische Buffet selbst bleibt bei 28,00 €. Ebenso „Vegetarisches Buffet“.
- *Widerspruch:* „Flex kostet 49,90 €“: Tarifliste 49,90 €, Mitgliedschaften weiter 44,90 €. „Hot-Stone-Massage kostet 95 €“: Buchungsformular 95 €, Preisliste weiter 92 €.
- *Angabe geht verloren:* „44,90 € mtl.“ wird zu „49,90 €“, „38 € pro Stunde“ zu „42 €“.

**N4. Der Wunsch-Assistent kennt den eigenen Katalog nicht.**
- 34 der 50 Branchennamen aus dem Katalog führen zu keiner Erkennung („Diese Branche kenne ich noch nicht“), darunter Autowerkstatt, Fitnessstudio, Optiker, Friseursalon, Steuerberatung und Hotel. Die Funktion `katMatch` für den Katalog ist vorhanden, wird im Assistenten aber nicht benutzt.
- *Ergebnis bei* „Ich habe eine kleine Autowerkstatt in Kiel. Kunden sollen online Termine buchen und ich will Preise zeigen.“: Überschrift wörtlich „**Ich habe eine kleine Autowerkstatt in Kiel**“, kein Foto, keine Terminbuchung, nur ein Kontaktformular. Das fertige Template mit Buchung und Foto gibt es, der Nutzer erfährt nichts davon.
- „Optiker Klarblick, Öffnungszeiten Mo-Fr 9-18 Uhr, **kein Shop**“: ein Shop wird eingebaut, die Hauptüberschrift lautet „Optiker Klarblick, Öffnungszeiten Mo-Fr 9-18 Uhr, kein Shop“. Angezeigt werden 8–18 Uhr und samstags 9–13 Uhr.
- „… elegant und **hell**“: Seite wird dunkel.
- Angehakt war „Besucher sollen Termine anfragen“, gebaut wird nur „Kontakt aufnehmen“ ohne Terminfeld.
- „Heizung … Sanitärbetrieb **Hellmann** Dortmund, Telefon 0231 555123“: Seite heißt „Meisterbetrieb Lang“, die Nummer fehlt.

**N5. Rückschritt am Handy: Hauptüberschrift kleiner als die Abschnittsüberschriften.** Alle acht Templates.
- Gemessen: 23 px bei 320, 26 px bei 360, **27 px bei 375 px** Breite. Die Abschnitte darunter haben 28 px. Vor der Änderung waren es 38 px (alter Stand nachgemessen).
- Ab 390 px springt sie auf 35 bis 38 px. 360 und 375 px sind gängige Handybreiten.
- *Lösung:* nur bei langen Wörtern verkleinern, nicht pauschal.

**N6. Knöpfe und Menüpunkte mit falschem Ziel, auch in den neuen Branchen.**
- Sanitär: Menü „**Termin**“ führt zum **Notdienst-Formular**, obwohl es „Wartung und Beratung buchen“ gibt.
- Fitness: „Training“ führt zum Anfrageformular.
- Autowerkstatt: „Leistungen“ und „Leistungen ansehen“ führen zu drei Richtpreisen. Alle sechs Leistungen stehen nur in der Auswahlliste des Formulars.
- Optiker: „**Buchen**“ an „Modell Anton“ springt zum Formular mit „Sehtest“. Die gewählte Fassung wird nirgends übernommen.
- „Kontakt“ führt bei allen acht zum Formular, nie zu Adresse und Zeiten.

### Mittel

- **N7. Eigene Regeln der Seite werden nicht geprüft.** Catering nennt „ab 20 Personen“, „maximal 250“ und „48 Stunden Vorlauf“. Angenommen wurden 5 Personen für morgen, 900 Personen, 0 und 30,5 Personen. Nachhilfe nimmt Klasse 99 an, Fitness ein Probetraining um 23:30 Uhr an einem Sonntag (geöffnet bis 20 Uhr).
- **N8. Notdienst ohne erreichbare Nummer.** Sanitär nimmt im Pflichtfeld Telefon „abc“ an und verspricht Rückruf. Eine E-Mail wird dort nicht abgefragt, der Notfall ginge verloren.
- **N9. Studio-Domain am Handy unbedienbar.** Felder „Firmenname“ und „Ort“ sind bei 390 px nur **29 px breit**. Hinweistexte sind abgeschnitten, auch der wichtige zum nicht automatisierten Umzug.
- **N10. Domain-Vorschläge wenig brauchbar.** `müller-optik.de` und `mein salon.de` werden nur abgelehnt statt umgewandelt. Rechtsform bleibt drin: `wasserwerk-hellmann-gmbh-co-kg-dortmund.de`. Die Grenze von 14 füllen drei Namen mit je bis zu fünf Endungen, die Varianten „meine-“ und „-online“ kommen dann nie vor. Subdomains wie `spa.example.co.uk` gelten als „registrierbar“. Ergebnis lässt sich keinem Kunden zuordnen.
- **N11. Zwei Formulare für denselben Zweck.** Hochzeit: „Kennenlerngespräch anfragen“ und direkt darunter „Kennenlerngespräch buchen“. Alle Hauptknöpfe führen zur Anfrage. Gleiches Muster wie in Bewertung 24 Nr. 8.
- **N12. Editor-Eingabe („Bauen“) versteht weniger als der Kunden-Admin.** Telefonnummer, Öffnungszeiten, Überschrift und Farbe: „nicht verstanden“. „Baue eine Seite für eine Autowerkstatt in Kiel“ macht diesen Satz zur Hauptüberschrift.
- **N13. Alltägliche Wünsche im Admin scheitern weiter.** „Samstag geschlossen“, „Freitags nur bis 14 Uhr geöffnet“, „Der Preis für die Inspektion **ist** 199 Euro“, „Gleitsichtgläser **kosten** ab 199 €“, „ab 2.100 €“ (Tausenderpunkt), „Entferne die Terminbuchung“, E-Mail, Firmenname, Titelfoto, Urlaub.
- **N14. Falsche Werbesätze am Seitenende.** Massage: „**Zeit für Ihren neuen Look?**“. Hochzeit: „**Dein** nächstes Erlebnis wartet“, sonst wird mit „euch“ angesprochen. Optiker: „Entdecken Sie das Sortiment“ mit Knopf „Sehtest buchen“.

### Niedrig

- **N15.** Überschrift bricht mitten im Wort: „STANDARDLEISTUNG/EN“ (Sanitär, 320 bis 390 px), „MITGLIEDSCHAFTEN“ (Fitness, 320 und 360 px).
- **N16.** Widersprüche im Text: Fitness „18 Stunden täglich geöffnet“, tatsächlich 17 werktags und 11 am Wochenende. Autowerkstatt „feste Preise vorab“, darunter nur „ab“-Preise. Im Formular haben Inspektion, Bremsencheck und Ölwechsel gar keinen Preis, ebenso die Heizungswartung (Liste: ab 129 €).
- **N17.** Doppelte Inhalte: Fitness zeigt dieselben Tarife in zwei Abschnitten, Catering die Menüpreise ebenso.
- **N18.** Nachhilfe: „18 € pro / Stunde“ zweizeilig in Riesenschrift. Verlauf von Blau nach Orange auf Knöpfen und Kreisen wirkt schmutzig.
- **N19.** Icons: Ortsnadel bei „Rückmeldung“, Eurozeichen bei „Nachbetreuung“ und „Kurse inklusive“, Herz bei „Alle Marken“, sechsmal dieselbe Brille beim Optiker.
- **N20.** „Anrufen“-Knopf verdeckt am Handy beim Lesen Text und Icons am linken Rand.
- **N21.** Studio zeigt „Stand 28.12. 21:00“, geprüft wurde am 26.12. Der Text ist fest eingetragen und falsch.
- **N22.** „Füge Öffnungszeiten hinzu“ meldet Erfolg und zugleich „dieser Baustein ist auf der Seite nicht vorhanden“. Bei „Setze den Preis vom Modell Emil auf …“ steht der halbe Satz als Artikelname in der Meldung.
- **Weiter offen aus Bewertung 25:** Telefon „abc“ (N12), Fehlermeldung ohne Sprung und ohne Markierung (N13; Feld „Name“ liegt 366 px über dem Bild), Karfreitag und Ostermontag buchbar (N14).

## Prompt-Änderung in Zahlen

62 Wünsche in acht Branchen:

| Ergebnis | Anzahl |
|---|---|
| nicht verstanden oder abgelehnt | 15 |
| angenommen und richtig | 30 |
| **angenommen, aber falsch oder widersprüchlich** | **17** |

Mehr als jede dritte angenommene Änderung (17 von 47) ist also fehlerhaft. Die Auswahl der Wünsche stammt vom Prüfer und ist keine Statistik echter Kunden. Die Vorschau meldet dabei „Das passiert: …“ ohne Hinweis auf ein Problem.

## Was funktioniert

- Kein JavaScript-Fehler, kein waagerechtes Scrollen bei 320, 390 und 1280 px, Menü bei 768, 900 und 1050 px im Bild.
- Terminbuchung im Auslieferungszustand: Samstage, Dauer der Leistung und belegte Zeiten stimmen bei den vier geprüften Branchen.
- Pflichtfelder, E-Mail, Datenschutz, vergangene Daten und negative Zahlen werden geprüft.
- Admin: falsche PIN abgelehnt, Termin bestätigen, Verlauf mit Wiederherstellen klappt.
- Prompt: Telefonnummer, Adresse, Überschrift, Hauptknopf, Farbe, Schema sowie Bausteine wie Team, Kennzahlen, Aktuelles und Zitat.
- Domain-Check: ungültige Eingaben werden abgefangen, bei Sperre kommt ein ehrlicher Hinweis, der Umzugstext nennt die offenen Freigaben klar.
- Fotos: 93 bis 248 KB, alle acht passend. Am schwächsten ist Fitness (leere Bänke, kein Mensch).

## Empfohlene Reihenfolge

1. **N1:** Kürzen der Zeiten entfernen, Tage richtig zusammenführen, den falschen Test in `test_alltag.js` korrigieren.
2. **N2:** „frei“ bei .de und .eu sofort durch „nicht prüfbar“ ersetzen. Bis dahin den Reiter nicht für Kundenauskünfte nutzen.
3. **N3:** Namen mit Ziffern erkennen, genaue Treffer über alle drei Listen suchen, erst danach ähnliche. Bei Unklarheit nachfragen.
4. **N5** (eine Zeile CSS), **N6** und N9 aus Bewertung 25: festes Ziel je Knopf.
5. **N4:** Wunsch-Assistent an die 50 Vorlagen anschließen. Das ist vermutlich der größte Gewinn für neue Kunden.
6. Pexels-Fotos einbetten (Bewertung 25 N3), dann N7 und N8.

**Zur Arbeitsweise:** Zwei Tests (`test_alltag.js`, `test_domain.js`) bestätigen fehlerhaftes Verhalten. Grüne Tests sind hier kein Beleg für „behoben“. Erwartungen sollten aus Kundensicht formuliert sein: „Nach der Samstagsänderung ist Dienstag unverändert buchbar.“

**Einschätzung:** Mit N1 bis N8 behoben halte ich rund 7,0 für realistisch (Schätzung).

## Nicht geprüft

Echte Geräte, Safari, Firefox, echte KI, Mikrofon, Live-Abfrage bei `rdap.org`, E-Mail-Versand, Server, Social Media, Foto-Upload, Import bestehender Seiten, die jeweils drei anderen Stile je Branche. Das Terminformular bei Sanitär wurde nur über Prompt-Änderungen geprüft. „mm/dd/yyyy“, „Choose File“ und die Ersatz-Serife bei „minimal“ kommen vom Prüfbrowser und wurden nicht gewertet. Die vorhandenen Testsuiten wurden gelesen, nicht ausgeführt.
