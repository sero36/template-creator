# Bewertung 30: unabhängige Prüfung mit acht Branchen, neuem „Gespräch“, Akquise mit Standortsuche und Wunsch-Assistent (26.12.2026)

**Geprüfter Stand:** `index.html`, md5 `a835364ba5dbeedd199cf47012ffc8cb` (Commit `8c8bb98a8`), geprüft als eingefrorene Kopie. Bei der letzten Kontrolle gegen Ende der Tests war die Datei im Arbeitsordner unverändert.

**Verfahren:** Raster wie Bewertung 29 (9 = kaum Mängel, 7 = solide, 5 = durchschnittlich).
- Acht Branchen, die in 27, 28 und 29 nicht vorkamen, zwei pro Stil. In 24 bis 26 kamen sie vor, aber in einem anderen Stil. Ganz ungeprüfte Branchen gibt es nicht mehr.
- Export über `http://tc.test/` mit Playwright/Chromium. Ganze Seiten bei 1280 und 390 px angesehen. Überlauf bei 1280, 390 und 320 px gemessen.
- Menü- und Kopfknöpfe geklickt. Fünf Anfrageformulare (66 Fälle) und drei Terminformulare abgeschickt.
- 42 Prompt-Sätze im Kunden-Admin: übernommen, Seite neu geladen, Unterschiede abgelesen.
- Vier Hauptgespräche (47 Nachrichten) und mehrere kurze Zusatzgespräche. 14 Sätze im Wunsch-Assistenten.
- **Standortsuche nur simuliert:** `nominatim.openstreetmap.org` ist hier gesperrt (403). Ob die echte Suche brauchbare Treffer liefert, ist **nicht belegt**.

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt |
|---|---|---|---|---|---|
| hotel-pension_klassisch | 7 | 7 | 6 | 6 | **6,50** |
| baeckerei_klassisch | 7 | 5 | 6 | 6 | 6,00 |
| rechtsanwalt_bold | 7 | 6 | 7 | 6 | **6,50** |
| catering_bold | 7 | 6 | 6 | 6 | 6,25 |
| physiotherapie_minimal | 6 | 7 | 5 | 6 | 6,00 |
| umzug-transport_minimal | 6 | 4 | 5 | 6 | **5,25** |
| tierarzt_glas | 7 | 7 | 6 | 6 | **6,50** |
| autowerkstatt_glas | 7 | 7 | 6 | 6 | **6,50** |
| **Durchschnitt** | **6,75** | **6,13** | **5,88** | **6,00** | **6,19** |

**Gesamtnote 6,19** (Bewertung 29: 6,06). Der Unterschied ist klein und kann an den Branchen liegen. Design steht unverändert bei 6,75.

Getrennt, nicht in der Gesamtnote:

| Bereich | Note | vorher |
|---|---|---|
| **Gespräch** | **3/10** | neu |
| **Akquise** | **5/10** | 4 |
| **Wunsch-Assistent** | **5/10** | 4 |

## Sind die Mängel aus Bewertung 29 behoben?

| Nr. | Ergebnis | Beleg |
|---|---|---|
| N1 Taxi nachts | **teilweise** | „Öffnungszeiten Mo-So 0-24 Uhr“ → 03:15, 05:00 und 23:30 angenommen. „**täglich** 0-24 Uhr“ wird übernommen, aber alle drei Zeiten bleiben gesperrt (N6). Die Vorlage selbst lehnt 05:00 weiter ab, obwohl sie „Nachts nach Absprache“ verspricht. |
| N2 Anfragen am Handy | **behoben** | Umzug (9 Felder), Hotel und Catering bei 390 px: alle Angaben untereinander, nichts abgeschnitten. Datum weiter „2027-01-11“ statt deutsch, im Terminreiter dagegen richtig. |
| N3 Webseiten-Prüfung | **behoben** | 404, 500 und geparkte Domain: „Antwort erhalten … sagt nichts über Fehlerseiten oder den Inhalt“. Status ändert sich nicht. Der Nachrichtentext bleibt ein Problem (N4). |
| N4 Sperre „Kein Interesse“ | **teilweise** | Prüfen hebt sie nicht mehr auf. Umgehen geht weiter (N3). |
| N5 Name und Logo | **behoben** im Hauptfall | Enter, Pfeil und Knopf, je Dunkel, Hell und Warm: Name und Logo da, Schrift lesbar, Farbe aus dem Wunsch, Name nachgeführt. Reste in N8. |
| N6 Verneinung | **größtenteils behoben** | Shop, hell, dunkel, Bewertungen, Kontaktformular und Farben stimmen. „ohne Reservierung“ nicht. Namen aus dem Wunschsatz unverändert falsch (N9). |
| N7 Nachrichtentext | **nicht behoben** | N4 und N5 unten. |
| N8 Menüziele | **teilweise** | Falsch: Umzug „Angebot“ → Leistungen, Physio „Team“ → „Therapie“ (kein Team vorhanden), Hotel „Kontakt“ → Formular statt Rezeption. |
| N10 bis N12 Prompt | **nicht behoben** | Telefon und E-Mail in einem Satz: E-Mail fehlt. „Entferne den Preis für Möbelmontage“ löscht alle Preise. |
| N15 abgeschnittene Hinweise | **nicht behoben**, neue Karte ebenso betroffen (N7) | |
| N17 Telefon „abc“ im Termin | **nicht behoben** | Alle drei Terminseiten nehmen es an. |

## Neue und weiter offene Mängel

### Kritisch

**N1. Gespräch: Antworten werden ungeprüft auf die Seite geschrieben, Angaben aus der ersten Nachricht gehen verloren.**
- *Nachstellen:* „Hallo, mein Name ist Ayse, ich habe den Salon Haarwerk in Kiel, meine Nummer ist 0431 5566778, wir haben Di-Fr 9-18 Uhr und Sa 9-14 Uhr offen und ich hätte gern was in Grün“.
  - Übernommen: Nummer und Farbe. Verloren: Name, Ort, Zeiten und die Branche (Friseur nicht erkannt).
  - Firma heißt „**Hallo**“, die Überschrift ist der Satz selbst, abgeschnitten: „Hallo, mein Name ist Ayse, ich habe den Salon Haarwerk in Kiel, meine“.
  - Auf „Wie heißt dein Unternehmen?“ antwortet man „Hab ich doch schon gesagt: Salon Haarwerk“. Der Firmenname lautet danach „**Hab ich doch schon gesagt: Salon Haarwerk**“.

| Eingabe | Ergebnis auf der Seite |
|---|---|
| „Moin“ (erste Nachricht) | Überschrift und Firma „**Moin**“ |
| danach „Ich mache Unfallgutachten“ | Firma „Ich mache Unfallgutachten“, Branche bleibt unbekannt, **keine Gutachter-Vorlage** |
| danach „Unfallschaden Meier“ | nicht verstanden |
| „ja“ auf die Namensfrage | Firma „**ja**“ |
| „Umzüge Krause, Telefon 0511 778899, geöffnet Mo-Fr 8-17 Uhr“ | alles zusammen als Firmenname, Telefon und Zeiten werden danach erneut erfragt |
| „Köln, aber wir fahren in ganz NRW“ | ganzer Satz in der Fußzeile |
| „alles nochmal neu, ich bin jetzt Zahnarzt“ | „alles nochmal neu, ich bin jetzt Zahnarz“ in der Fußzeile |
| Reiterhof mit Pferdepension | Hotelvorlage mit Einzelzimmer und Check-in |

- Genau der vom Inhaber genannte Fall (Unfallschaden) scheitert, wenn man mit einem Gruß beginnt.
- *Ursache:* Die erste Nachricht gilt immer als Branche (`C.built=true`), jede weitere Antwort als wörtlicher Wert des erwarteten Feldes.
- *Lösung:* Jede Nachricht zuerst nach allen Angaben durchsuchen (Name, Ort, Nummer, Zeiten, Farbe, Branche). Gruß erkennen. Unsicheres vor dem Eintragen bestätigen lassen („Heißt deine Firma …?“).

**N2. Gespräch: Öffnungszeiten passen nicht zur Terminbuchung.**
- *Nachstellen:* „Ich habe einen Friseursalon in Kiel“ → Name → später → Nummer → Zeiten → exportieren → Termin wählen.

| Antwort | Seite zeigt | Buchbar |
|---|---|---|
| „Di bis Sa von 12 bis 20 Uhr“ | „Di bis Sa von: 12–20 Uhr“ | Mittwoch **ab 09:00**, nichts nach 16:30 |
| „Mo-Fr 10-19 Uhr“ | „Mo-Fr 10–19 Uhr“ | **Montag nicht**, **Samstag ab 09:00** |
| „Mo-Fr 9-18 Uhr und Sa 9-14 Uhr“ | eine Zeile „Mo-Fr: 9–18 Uhr und Sa 9–14 Uhr“ | Montag nicht |
| „… Samstag nach Vereinbarung“ | Samstag fehlt, ohne Hinweis | Samstag buchbar |
| „Freitag aber bis 20 Uhr“ | nur „Freitag aber bis: 20 Uhr“ | nicht geprüft |

- *Ursache:* `wEdit` hat eine eigene, schwächere Zeitenlogik als der Kunden-Admin. Dieser passt die Termine an.
- *Lösung:* eine gemeinsame Funktion für beide Wege. Das behebt auch N10 zum Teil.

**N3. Akquise: Die Sperre „Kein Interesse“ lässt sich weiter umgehen.**
- Firma sperren, dann dieselbe Nummer 0431 777777 erneut eintragen: als „kiel“ statt „Kiel“, als „Sperrfirma GmbH“, über die neue Standortsuche mit „KIEL“ oder nach „Löschen“. Jedes Mal ohne Warnung eingetragen; wo der Knopf gedrückt wurde (Kleinschreibung, nach Löschen), öffnete WhatsApp.
- Jede Nachricht sagt zu: „dann melde ich mich nicht wieder“. Das wird so nicht eingehalten. Rechtlich heikel (UWG, DSGVO, prüfen lassen).
- *Lösung:* getrennte Sperrliste, Abgleich auf normalisierte Nummer, E-Mail und Domain, bleibt auch nach „Löschen“.

**N4. Akquise: Der Text behauptet Dinge, die niemand geprüft hat.**
- *Firma ohne Webseite im Kartendatensatz* wird automatisch „Keine Seite“. Die Nachricht: „Beim Suchen … ist mir aufgefallen, dass ich keine Webseite von Ihnen finde.“ Die eigene Karte warnt, dass dieser Schluss unsicher ist. Es wurde nicht gesucht.
- *Status „Neu“:* „Ich habe mir Ihre Webseite … **angesehen**“, auch bei nicht erreichbarer oder nie geöffneter Seite.
- *Zweite Nachricht* an Firma ohne Seite: „Ich habe mir Ihre Webseite  angesehen“ (offen seit 29).
- *Immer:* „Ich habe Ihnen einen Entwurf vorbereitet“, auch wenn keiner existiert.
- *Lösung:* Status „nicht geprüft“ einführen und den Knopf erst nach bestätigter Handprüfung freigeben.

### Hoch

**N5. Akquise: Nachricht ohne Absender und an falsche Nummern.**
- Ohne Eingabe geht „mein Name ist **[Ihr Name]**“ hinaus, ohne Warnung.
- „+49 (0)431 123456“ → `490431123456`, „431 123456“ → `431123456` (Vorwahl Österreich).
- Festnetz und Mobil werden nicht unterschieden. Der Inhaber will ausdrücklich WhatsApp-Nummern.
- Öffnen allein setzt „Kontaktiert“.

**N6. Umzug: Samstag nicht buchbar, obwohl angeboten. Vorlauffristen werden ignoriert.**
- Umzug: Seite sagt „Sa: Umzüge nach Absprache“, das Formular meldet für Samstag, 16.01.2027 „Am gewählten Tag ist geschlossen“. Samstag dürfte ein sehr gefragter Umzugstag sein.
- Catering: „48 Stunden Vorlauf mindestens“, trotzdem wird **heute** und morgen angenommen.
- Bäckerei: „Bis 17 Uhr am Vortag“, die Frist wird nicht geprüft. Der Code kennt sie nicht.
- Taxi: „täglich 0-24 Uhr“ ergibt „Mo–So 6–22 Uhr; Nachts nach Absprache; täglich 0–24 Uhr“ nebeneinander. Nachtfahrten bleiben gesperrt.
- *Lösung:* „nach Absprache“ als offen mit Hinweis behandeln, „täglich“ wie Mo–So lesen, Vorlauf als Regel im Formular.

**N7. Akquise am Handy: Der wichtigste Warnhinweis ist abgeschnitten.** Bei 390 px endet die neue Karte nach „kein Konto, kei…“. Der Satz „‚keine Webseite im Eintrag‘ heißt nicht sicher ‚keine Webseite‘“ ist **nicht lesbar**. Der UWG-Hinweis endet nach „mit klarem Absen…“. Schrift 10 px.

**N8. Logo: Nach einem Designwechsel ist der Firmenname unsichtbar.**
- *Nachstellen:* Gespräch, Logo erstellen, dann „heller bitte“. Die Logo-Schrift bleibt weiß auf weißer Leiste, nur das Kürzel ist zu sehen.
- „ja aber in Rot“ ergibt ein blaues Logo.
- **„Eigenes hochladen“ im Gespräch funktioniert nicht:** Die Datei wird gewählt, das Logo erscheint nicht, und trotz „Danach geht es weiter“ kommt keine Frage mehr. „0431 123456“ wird danach nicht verstanden.
- Wunsch-Assistent: Vorschau bei „Warm“ braun auf schwarz. Lange Namen werden zerschnitten („Müller, Schmidt Söhn“, „&“ fehlt).

### Mittel

- **N9. Wunsch-Assistent: Name aus dem Satz, Angaben überhört.** Firma „Die Seite soll nicht hell sein“, „Ich will kein Rot“, „Webseite“, „Wir heißen Lichtblick“, jeweils auch als erfundene E-Mail (`kontakt@ichwillkeinrot.de`). „Taxiunternehmen“, „Umzugsfirma“ und „Physio“ gelten weiter als unbekannt. Telefon und Zeiten überhört. „Restaurant ohne Reservierung“ behält das Reservierungsformular.
- **N10. Gespräch: Änderungswünsche danach scheitern meist.**
  - Der selbst genannte Beispielsatz „**Preis von Haarschnitt auf 30 Euro**“ wird **nicht verstanden**. Preise kann das Gespräch gar nicht ändern.
  - Ebenso: „eigentlich heißen wir …“, „Der Name ist falsch …“, „ich will doch lieber blau“, „Montag geschlossen“, „entferne das Team“, „Überschrift: …“, „mach das rückgängig“ (obwohl jede Antwort „Rückgängig möglich“ sagt), „danke“.
  - Es kommt stets derselbe Absatz als Antwort. Eine offene Frage wird danach nicht wiederholt.
- **N11. Gespräch: Knopf „Später“ bei der ersten Frage ist eine Sackgasse.** Antwort „noch nicht verstanden“, Knopf weg, keine weitere Frage. „weiß nicht“ und „egal“ ebenso. Alte Knöpfe bleiben aktiv: Das alte „Später“ der Namensfrage beantwortet später die Logo-Frage.
- **N12. Erfundene Daten bleiben stehen.** Nach dem Gespräch zeigt die Seite „Hafenstraße 21, 24103 Kiel“ oder „Musterstraße 1, 12345 Musterstadt“, der genannte Ort steht nur in der Fußzeile. `kontakt@friseursalon.de` bleibt, möglicherweise eine fremde Adresse. Nach Adresse und E-Mail wird nie gefragt.
- **N13. Kein WhatsApp-Knopf.** Gefragt wird nach der „Telefon- oder WhatsApp-Nummer“, die vier exportierten Friseurseiten enthalten keinen WhatsApp-Link.
- **N14. Der Knopf „Gespräch“ ist am Handy nicht zu sehen.** Er liegt bei 390 px an Position 797, also zwei Bildschirmbreiten rechts in der Leiste. Die Startseite bietet ihn nicht an.
- **N15. „Ich bin die KI“ stimmt nicht.** Das Gespräch nutzt nur feste Regeln und ruft auch bei gewählter KI-Stufe kein Modell auf (Code `cTurn`). Zusätzlich „empfehle ich die markierten Funktionen“ (es gibt keine Markierung), „Schau rechts“ (am Handy oben) und mitten im Satz abgeschnittene Texte („Noch nicht gebaut: Seite nur“).
- **N16. Standortsuche (simuliert):** Trefferliste und Suchbegriffe verschwinden nach jedem „Eintragen“. Keine Adresse, daher Filialen nicht unterscheidbar. Zweite Filiale gleichen Namens fällt weg. Straßennamen („Friseurweg“) erscheinen als Firma. Facebook-Seite im Eintrag bleibt unerwähnt. Bei „Friseur“ bleibt die Branche leer, die Nachricht spricht von „Betrieben“.
- **N17. Kanzlei: „Erstberatung Verbraucher **ab** 190 €, gesetzliche Obergrenze beachtet“** widerspricht sich, weil 190 € nach meinem Kenntnisstand selbst die Obergrenze ist (§ 34 RVG, prüfen lassen). Richtig wäre „höchstens 190 €“.
- **N18. Terminformular verspricht „Die Bestätigung folgt per E-Mail“.** Es gibt keinen E-Mail-Versand.

### Niedrig

- **N19.** Hotel: Abreise am Anreisetag und 400 Nächte werden angenommen. Datum 2062 in allen Formularen, in denen es geprüft wurde.
- **N20.** Neujahr ist im Terminformular gesperrt, in den Anfrageformularen von Bäckerei, Kanzlei und Umzug nicht. Karfreitag, Ostermontag und Himmelfahrt 2027 sind buchbar.
- **N21.** Fehler beim Absenden: Die Seite springt nicht zum leeren Feld (Umzug, 390 px: 433 px über dem Bildrand).
- **N22.** Farbe des vorherigen Entwurfs bleibt im nächsten („weiß und grau“ → Gelb vom Taxi).
- **N23.** Wunsch-Assistent: Wer den unteren Knopf sofort nach der Eingabe drückt, bekommt eine Seite ohne Formular, FAQ und Öffnungszeiten.
- **N24.** Hotel nennt Zimmerpreise doppelt (Zimmerkarten und Preistabelle). Sortiment und Menüs zeigen nur Symbole statt Fotos, gleiche Symbole für verschiedene Waren.
- **N25.** Seitenbeschreibung für Suchmaschinen fehlt in allen acht. „Anrufen“ verdeckt am Handy Überschriften und Listenanfänge. Akquise lehnt `g.co/kgs`, `share.google` und `www.müller-optik.de` weiter ab. Umzug heißt im Admin „umzug“ klein.

## Zahlen

**Kunden-Admin, 42 Sätze (nur Regelwerk):**

| Ergebnis | Anzahl | Bewertung 29 (63) |
|---|---|---|
| richtig | 9 (21 %) | 24 (38 %) |
| **angenommen, aber falsch oder unvollständig** | **4** | 11 |
| ehrlicher Hinweis mit Grund | 0 | 5 |
| nicht verstanden | 29 (69 %) | 23 (37 %) |

- 4 von 13 übernommenen Änderungen (31 %) sind fehlerhaft, gleich viel wie zuvor. Die Sätze sind andere und bewusst alltagsnah, der Rückgang ist daher **kein Beleg für eine Verschlechterung**.
- *Falsch:* Telefon mit E-Mail · Preis Möbelmontage · „Text unter der Überschrift“ (überschreibt die Überschrift mit „**: Seit 1998 …**“) · „FAQ entfernen und Galerie hinzufügen“ (Galerie fehlt, ohne Hinweis).
- *Nicht verstanden (Auswahl):* „Samstag 8-14 Uhr geöffnet“, „Sonntags haben wir ab jetzt zu“, „Die Laugenbrezel kostet 1,60“, „Unsere Adresse ist jetzt …“, „Kein Grün, lieber dunkelrot“, „Lösche das Familienzimmer“, „Kleinumzug ab 450 €“.

**Gespräch, 47 Nachrichten in vier Gesprächen:**

| Gespräch | passend | falsch oder überhört | nicht verstanden |
|---|---|---|---|
| Tattoostudio (unbekannte Branche) | 5 | 3 | 4 |
| Friseur, alles in einem Satz | 3 | 4 | 5 |
| Unfallgutachter, Start mit „Moin“ | 2 | 6 | 4 |
| Reiterhof | 6 | 2 | 3 |
| **Summe** | **16** | **15** | **16** |

**Fühlt es sich wie ein Gespräch an? Nein.** Es ist ein Formular mit fünf festen Fragen in Chatform. Bei knappen, genau passenden Antworten funktioniert es ordentlich. Sobald jemand normal redet, bricht es, und zwei Drittel der Nachrichten laufen schief. `test_gespraech.js` ist grün, weil er nur knappe Musterantworten prüft.

**Wunsch-Assistent, 14 Sätze:** 2 vollständig erfüllt, 12 mit mindestens einem falschen oder überhörten Wunsch. Verneinungen: 6 von 7 richtig.

Die Sätze hat der Prüfer ausgewählt, einzelne Zuordnungen sind Ermessenssache. Es ist keine Kundenstatistik.

## Was funktioniert

- Kein JavaScript-Fehler, kein waagerechter Überlauf bei 320, 390 und 1280 px in allen acht Exporten.
- Termine bei Physiotherapie, Tierarzt und Werkstatt: Mittagspause, kürzerer Freitag und Samstag, Leistungsdauer und Doppelbuchung stimmen.
- Catering-Grenzen 20 bis 250, ganze Zahlen, Pflichtfelder, E-Mail, vergangenes Datum, falsche PIN.
- Gespräch: sofortiger Entwurf, falsche Telefonnummer freundlich zurückgefragt, spätere Nummernkorrektur, Eingaben mit HTML ungefährlich. Nach Neuladen lässt sich der Entwurf wiederherstellen, der Gesprächsverlauf nicht.
- Akquise: Webseiten-Prüfung ehrlich, Abmeldehinweis in jeder Nachricht, kein automatischer Versand, schädliche Kartendaten richten nichts an.
- `test_gespraech.js`, `test_dialog.js` und `test_akquise.js` laufen auf der Kopie ohne Fehler.

## Empfohlene Reihenfolge

1. **N3, N4 und N5 vor dem ersten echten Kontakt.** Bis dahin die Akquise nicht für Nachrichten nutzen.
2. **N2:** Zeitenlogik des Kunden-Admins auch im Gespräch verwenden.
3. **N1, N10, N11:** Angaben aus jeder Nachricht herauslesen, vor dem Eintragen bestätigen, Korrekturen erlauben. Ein echtes Gespräch braucht ein Sprachmodell. Mit weiteren Einzelregeln ist das kaum erreichbar.
4. **N8:** Logo beim Designwechsel neu zeichnen, Hochladen reparieren.
5. **N6 und N7:** kleine Eingriffe.

**Zur Arbeitsweise:** Das Muster aus 28 und 29 besteht weiter. „Mo-So 0-24“ geht, „täglich 0-24“ nicht. Die Sperre hält beim Prüfen, nicht beim Neueintragen. Die Tests prüfen den reparierten Satz, nicht die Fehlerart.

## Nicht geprüft

Echte Standortsuche, echte KI, echte Geräte, Safari, Firefox, Mikrofon, echter WhatsApp- und E-Mail-Versand, echte fremde Webseiten (Antworten nachgebildet), Server, Domain, „Neu aus Website“, Kundenliste, Social Media, „Website bearbeiten“, Datei-Upload in Formularen, die jeweils anderen drei Stile. „mm/dd/yyyy“, „Choose Files“ und die Ersatz-Serife bei „minimal“ kommen vom Prüfbrowser und wurden nicht gewertet. Rechtshinweise sind keine Rechtsberatung.
