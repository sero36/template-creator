# Bewertung 22: unabhängige Design-Prüfung (16 Screenshots, Stand 26.12., 05:14)

Grundlage: nur die 16 ganzseitigen Bilder von 05:14 (390 px und 1280 px), alle vollständig betrachtet, geänderte Stellen vergrößert. Zusätzlich Pixelvergleich mit dem Stand von Bewertung 21 (Git, `6d0c5c56b`), Feldhöhen im Bild gemessen, Yoga-Daten in `index.html` nachgelesen. Klicks, Menüziele, Fehlermeldungen und Ladezeit sind **nicht geprüft**; Funktionalität = sichtbarer Aufbau. Skala: 9 = kaum Mängel, 7 = solide, 5 = durchschnittlich.

**Was sich sichtbar geändert hat:** 7 von 16 Bildern: Mietwagen (Handy und Desktop), Yoga (Handy und Desktop), Restaurant, Kfz-Gutachter und Elektriker (je nur Handy). Zahnarzt, Friseur und Shop sind pixelgleich, ebenso die Desktopbilder von Restaurant, Kfz und Elektriker.

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt | Bew. 21 | Differenz |
|---|---|---|---|---|---|---|---|
| zahnarzt_klassisch | 7 | 7 | 8 | 8 | 7,50 | 7,50 | 0 (unverändert) |
| mietwagen_bold | 6 | 7 | 8 | 8 | 7,25 | 7,25 | 0 (Desktop spürbar besser, keine ganze Stufe) |
| friseur_glas | 7 | 7 | 8 | 8 | 7,50 | 7,50 | 0 (unverändert) |
| restaurant_minimal | 6 | 7 | 8 | 8 | 7,25 | 7,25 | 0 (Handy: Datum und Uhrzeit jetzt niedriger) |
| kfz-gutachter_bold | 7 | 8 | 8 | 8 | **7,75** | 7,75 | 0 (Fehler am Datumsfeld behoben) |
| online-shop-mode_glas | 6 | 7 | 7 | 8 | 7,00 | 7,00 | 0 (unverändert) |
| elektriker_klassisch | 6 | 7 | 8 | 7 | 7,00 | 7,00 | 0 (Fehler am Handy behoben) |
| yoga-studio_minimal | 6 | 7 | 8 | 8 | 7,25 | 7,25 | 0 (freie Plätze gut, Zahl widerspricht dem Text) |
| **Durchschnitt** | **6,38** | **7,13** | **7,88** | **7,88** | **7,31** | 7,31 | **0** |

**Urteil:** Gesamtschnitt **7,31, unverändert**, Design weiter **6,38**. Alle drei sichtbaren Änderungen funktionieren, aber es sind Korrekturen an Einzelstellen. Zwei davon stellen nur den Zustand wieder her, der schon einmal gut war oder am Handy schon galt. Die Verlinkung von Menü und Knöpfen kann für echte Besucher der wichtigste Fortschritt sein; sie ist am Bild nicht zu sehen und deshalb **nicht in der Note**.

## Wirken die Änderungen?

| Änderung | Befund | Urteil |
|---|---|---|
| Einzelne Datumsfelder am Handy voll breit | Kfz „Unfalldatum“ und Elektriker „Wunschtermin“ laufen wieder über die ganze Breite, keine Lücke mehr. Echte Paare (Mietwagen, Restaurant) stehen weiter richtig nebeneinander. | **wirkt, Fehler aus Bewertung 21 behoben** (nur Handy) |
| Felder gleich hoch | Am Handy sind die Paare jetzt genau gleich hoch, der Versatz ist weg. **Am Desktop weiter 54 gegen 52 px**, der obere Rand springt um 2 px (Mietwagen, Restaurant, Kfz). | **nur am Handy** |
| Flottenpreis am Desktop groß und fett | Vorher so klein und dünn wie der Beschreibungstext, jetzt neben dem Namen das Auffälligste der Karte. „/ Tag“ bleibt passend klein, nichts bricht um. | **wirkt klar**, beste sichtbare Änderung |
| Kursplätze „10 frei“ beim Yoga | Gut lesbar im Zeitknopf, zeigt Verfügbarkeit vor der Buchung, auf beiden Größen sauber. **Die Zahl ist aber falsch:** Die Seite wirbt mit „Maximal zwölf Personen“. | **Idee wirkt, Inhalt fehlerhaft** |
| Menü und Knöpfe führen zu Abschnitten | Am Bild nicht erkennbar. | **nicht geprüft** |

## Neue und verbliebene Fehler

1. **Neu: Kursplätze widersprechen sich.** „10 frei“ im Formular gegen „Maximal zwölf Personen“ weiter oben. Ursache: Die Yoga-Kurse haben keine eigene Platzzahl, das Programm setzt ersatzweise 10. In den Yoga-Daten stehen sogar an drei Stellen zwölf (Vorteile, Kennzahlen, Regeln). Ein Kunde könnte zudem glauben, zwei Plätze seien schon vergeben. Lösung: je Kurs die Zahl 12 eintragen; ohne Angabe lieber keine Zahl zeigen.
2. **Neu, klein: Datumsfelder in drei Höhen.** Am Handy sind Datum und Uhrzeit bei Mietwagen, Restaurant, Kfz und Elektriker nun 48 px hoch, die Textfelder daneben 50 bis 51 px, das Datumsfeld bei Zahnarzt, Friseur und Yoga weiter 54 px. Kaum sichtbar, aber eine einheitliche Höhe für alle Felder wäre sauberer.
3. **Desktop: einzelne Datumsfelder weiter halb breit mit Lücke** (Zahnarzt, Friseur, Yoga, Elektriker). Die Korrektur gilt nur am Handy.
4. **Yoga, Preise unvollständig:** Vier von fünf Kursen zeigen auf der Karte keinen Preis. In den Daten kostet die Einzelstunde 16 €, das steht weder auf der Karte noch unter „Preise im Überblick“.
5. **Mietwagen, Preise doppelt noch deutlicher:** Weil die Flotte jetzt klare Preise hat, ist „Orientierung nach Klasse“ endgültig überflüssig. Dort steht „39 €“ statt „39,00 €“, SUV und Elektro fehlen.
6. **Menüwörter ohne passende Überschrift:** „Leistungen“ (Zahnarzt, Friseur, Elektriker), „Über uns“ (Restaurant), „Kollektion“, „Versand“ und „Kontakt“ (Shop), „Studio“ und „Termine“ (Yoga). Auch wenn die Links jetzt springen, landet der Besucher bei einer anders benannten Stelle. Wohin genau, ist nicht geprüft.

Keine Überläufe, keine abgeschnittenen Texte, keine verschwundenen Angaben. Der Anruf-Button verdeckt in allen acht Handy-Ganzseitenbildern den ersten Vorteil (nicht gewertet, am echten Handy prüfen).

## Mängel je Bild

| Template | Desktop | Handy |
|---|---|---|
| zahnarzt_klassisch | (gleich) „16:00“ allein in Zeile 2. Datumsfeld halbbreit mit Lücke. „Unsere Leistungen“ ohne Leistungsabschnitt. „98 Prozent pünktliche Termine“ ohne Beleg. Zahnbürste klebt am Bildrand. Adresskasten fast leer. | (gleich) „Unsere / Leistungen“ zweizeilig. Telefonnummer im Footer umbrochen („456 / 789“). Uhr als Icon für „Familienfreundlich“. Zwölf Uhrzeiten ohne Vormittag/Nachmittag. |
| mietwagen_bold | **Preis jetzt groß und klar.** Kleinwagen = Elektro, Kombi = Transporter. Karten 3 + 2 ungleich breit, Autos mittig über linkem Text. Doppelte Preisliste. Formularpaare 2 px versetzt. „Tagespreis und Kaution vor der Buchung sichtbar“, Kaution steht an keiner Karte. „Anfragen“ gegen „Verbindlich buchen“. | **Paare jetzt genau bündig.** Autos dunkler als der Preis. Datumstext sehr eng am Kalender-Icon. Preis-Hinweis dreizeilig, fett, lauter als jedes Feld. Drei Titel zweizeilig. Kontaktdaten vor Fahrzeug und Zeitraum. Beide Uhrzeiten auf 08:00. |
| friseur_glas | (gleich) Titel mittig, nur „Häufige Fragen“ links mit leerer Fläche darunter. Nur drei Preise, kein Damenschnitt. Datumsfeld halbbreit. Glas-Wirkung nur im Kopf. Kein Bild von Salon oder Frisur. | (gleich) Vier ähnliche Listen fast ohne Abwechslung. „16:30“ allein in der Zeile. Euro-Zeichen blass. Adresse ohne Karte oder Route. |
| restaurant_minimal | (gleich) Flächen dunkel olivgrün und braun, unappetitlich. Dreimal derselbe Doppelkreis. Vorteile ohne Rahmen zerfallen. Formular vor der Speisekarte. Datum und Uhrzeit auf zwei Zeilen, Felder 2 px versetzt. Eckige Kästen neben runden Feldern. | **Datum und Uhrzeit bündig.** Kuchen-Icon kaum zu deuten. Curry-Preis zwischen den Namenszeilen. Adresse eingerückt. „Tel.“ und Nummer getrennt. „dich“ allein in Zeile 2. |
| kfz-gutachter_bold | (gleich) Karten und Zeitstrahl rechts leer. Euro, Stern, Uhr beliebig. Drei Bezeichnungen für dasselbe Ziel. Lupe zeigt nicht auf den Schaden. Limousine altmodisch. „Unfalldatum“ 2 px höher als „Fahrzeugtyp“. | **„Unfalldatum“ wieder voll breit, Formular ruhig.** Bild vor der Aussage. Anruf-Button nicht als Unfallnummer erkennbar. Acht Eingaben ohne Aufteilung. |
| online-shop-mode_glas | (gleich) „Bestellen in vier Schritten“ als einziger Titel links. „Über Linienwerk“ links unter mittigem Titel. Hemd, T-Shirt und Pullover mit demselben Icon, keine Produktfotos. Gürtel-Karte mit Loch. „In sechs Farben“ ohne Farbwahl. Verläufe schmutzig. | (gleich) Produkte erst ab rund 1.350 px. Preis klebt an langen Beschreibungen. Warenkorb-Icon winzig, Knopftext fast am Rand. „100“ und „%“ getrennt. |
| elektriker_klassisch | (gleich) Drei Lücken im Formular (Telefon, Dringlichkeit, Wunschtermin). „Unsere Leistungen“ ohne Leistungsliste. Störungen verweisen auf das Formular statt auf die Nummer. Stern und Herz unpassend. Kabel kommt seitlich aus der Steckdose. Braun-Orange altbacken. | **„Wunschtermin“ wieder voll breit.** Bild vor der Aussage. Abschnittstitel und Nebenknopf zweizeilig. Schluss-Aufruf in drei Zeilen. |
| yoga-studio_minimal | **„10 frei“ gut lesbar, aber gegen „zwölf Personen“.** Rechts neben Datum und Uhrzeit bleibt viel leer. Lotus viermal gleich plus Paketwürfel. „Buchen“ in Reihe 2 nicht auf einer Höhe. Umbruch „Komm an. Atme / durch.“ Oberteil der Figur wie ein Loch. | **Gleicher Zahlenwiderspruch.** Der einzige Termin ist nicht vorausgewählt, man muss ihn eigens antippen. Lotus klein und schwer zu deuten. Fünf gleich starke „Buchen“-Knöpfe. Zwei Herzen bei den Vorteilen. Nur ein Kurs mit Preis. |

**In allen acht unverändert:** kein Foto; Team nur als Initialen (wo vorhanden); fast leerer Adressblock (außer Shop, dort fehlt er); derselbe helle Kreis im Schluss-Aufruf; harte Kante hinter der Navigation bei farbigem Kopf. „mm/dd/yyyy“ und „Choose Files“ auf Englisch können am Aufnahme-Browser liegen. „minimal“ zeigt eine Ersatz-Serife.

## Stand der 10 Punkte aus Bewertung 21

| Nr. | Punkt | Stand |
|---|---|---|
| 1 | Lizenzierte Beispielfotos | **offen**, größter Hebel |
| 2 | Einzelnes Datumsfeld voll breit | **erledigt am Handy** |
| 3 | Icon-Regel fertigstellen | laut Git bearbeitet, in den 16 Bildern nicht sichtbar, **hier nicht geprüft** |
| 4 | Flottenpreis am Desktop | **Größe erledigt**, doppelte Preisliste offen |
| 5 | Eigene Fahrzeugzeichnungen | **offen** |
| 6 | Formulare vollenden | **teilweise:** gleiche Höhe am Handy; Desktop-Lücken, Versatz und Reihenfolge offen |
| 7 | Angebots-Icons | **offen** |
| 8 | Handy-Kopf nach Zweck | **offen** |
| 9 | Texte stimmig | **offen**, durch „10 frei“ ein Widerspruch mehr |
| 10 | Titelausrichtung, Adressblock, Feinschliff | **offen** |

## Die 10 wichtigsten Verbesserungen

| Nr. | Maßnahme | Betrifft |
|---|---|---|
| 1 | **Lizenzierte Beispielfotos** fest in die Vorlagen: Kopf, Produkte, Gerichte, Flotte, Kurse, Team | alle, zuerst shop, restaurant, yoga, friseur |
| 2 | **Platzzahl der Kurse auf 12 setzen**, ohne Angabe keine Zahl zeigen; „10 von 12 frei“ wäre eindeutig | yoga und alle Kursseiten |
| 3 | Formulare am Desktop: Lücken neben Datum, Telefon und Dringlichkeit schließen, Datum und Uhrzeit in eine Zeile, alle Felder gleich hoch | elektriker, restaurant, zahnarzt, friseur, yoga, mietwagen, kfz |
| 4 | Doppelte Preisliste durch Kilometer, Kaution und Extras ersetzen; Preis-Hinweis im Formular klein; Fahrzeug und Zeitraum vor die Kontaktdaten | mietwagen |
| 5 | Kleinwagen, Elektro (Ladekabel), Kombi und Transporter (hoher Kasten) je eigen zeichnen, Linien heller | mietwagen |
| 6 | Angebots-Icons: Lotus mit fünf Blättern, Tortenstück, Fisch und Braten eigen, Probestunde ohne Würfel; Hemd und Pullover trennen | yoga, restaurant, shop |
| 7 | **Echte Leistungs- und Preislisten**, Menüwörter und Überschriften angleichen; Einzelstunde 16 € und Damenschnitt nennen | zahnarzt, friseur, elektriker, yoga, shop, restaurant |
| 8 | Handy-Kopf nach Zweck: Text zuerst bei Hilfe und Buchung, bei Shop und Restaurant großes, randloses Foto | kfz, elektriker, shop, restaurant, mietwagen |
| 9 | Texte stimmig: „Anfragen“ oder „Buchen“, Störungs- und Unfallnummer nennen, keine unbelegten Zahlen; einzigen Termin vorauswählen | mietwagen, elektriker, kfz, zahnarzt, yoga |
| 10 | Eine Titelausrichtung je Seite am Desktop; Adressblock mit Karte, Route und Telefon; Nebenknöpfe einzeilig, Telefonnummer nie umbrechen, Schriften einbetten | alle |

Empfehlung: Nr. 2 sofort, das ist eine kleine Korrektur an der letzten Änderung. Danach Nr. 1. Der Schnitt steht seit Bewertung 19 bei 7,31; ohne Fotos ist mit weiterer Feinarbeit kein Sprung zu erwarten.
