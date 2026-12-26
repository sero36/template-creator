# Bewertung 21: unabhängige Design-Prüfung (16 Screenshots, Stand 26.12., 03:28)

Grundlage: nur die 16 ganzseitigen Bilder von 03:28 (390 px und 1280 px), alle vollständig betrachtet, geänderte Stellen vergrößert. Zusätzlich Pixelvergleich mit dem Stand von Bewertung 20 (Git, `fa67297d2`), Durchsicht der geänderten Regeln in `index.html` und Probelauf der Icon-Regel mit rund 50 eigenen Begriffen. Klicks, Menüs, Fehlermeldungen und Ladezeit sind **nicht geprüft**; Funktionalität = sichtbarer Aufbau. Skala: 9 = kaum Mängel, 7 = solide, 5 = durchschnittlich.

**Was sich wirklich geändert hat:** 5 von 16 Bildern: Mietwagen (Handy und Desktop), Restaurant, Kfz-Gutachter und Elektriker (je nur Handy). Zahnarzt, Friseur, Shop und Yoga sind pixelgleich, ebenso alle Desktopbilder außer Mietwagen.

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt | Bew. 20 | Differenz |
|---|---|---|---|---|---|---|---|
| zahnarzt_klassisch | 7 | 7 | 8 | 8 | 7,50 | 7,50 | 0 (unverändert) |
| mietwagen_bold | 6 | 7 | 8 | 8 | 7,25 | 7,25 | 0 (spürbar besser, keine ganze Stufe) |
| friseur_glas | 7 | 7 | 8 | 8 | 7,50 | 7,50 | 0 (unverändert) |
| restaurant_minimal | 6 | 7 | 8 | 8 | 7,25 | 7,25 | 0 (Formular kürzer) |
| kfz-gutachter_bold | 7 | 8 | 8 | 8 | **7,75** | 7,75 | 0 (Datumsfeld etwas schlechter) |
| online-shop-mode_glas | 6 | 7 | 7 | 8 | 7,00 | 7,00 | 0 (unverändert) |
| elektriker_klassisch | 6 | 7 | 8 | 7 | 7,00 | 7,00 | 0 (Datumsfeld etwas schlechter) |
| yoga-studio_minimal | 6 | 7 | 8 | 8 | 7,25 | 7,25 | 0 (unverändert) |
| **Durchschnitt** | **6,38** | **7,13** | **7,88** | **7,88** | **7,31** | 7,31 | **0** |

**Urteil:** Gesamtschnitt **7,31, unverändert**, Design weiter **6,38**. Formularpaare und Flottenpreis sind echte, saubere Verbesserungen, aber Feinarbeit. Dem steht ein neuer kleiner Fehler auf zwei anderen Seiten gegenüber. Der Hauptmangel ist unverändert: kein einziges Foto.

## Wirken die Änderungen?

| Änderung | Befund | Urteil |
|---|---|---|
| Mietwagen: Abholung + Abholzeit, Rückgabe + Rückgabezeit | Am Handy zwei klare Zeilen statt vier, die Seite ist 178 px kürzer (5.885 auf 5.707). Auch am Desktop stehen jetzt die richtigen Paare nebeneinander; vorher stand Abholung neben Rückgabe. | **wirkt**, beste Änderung der Runde |
| Restaurant: Datum + Uhrzeit | Am Handy nebeneinander, 92 px kürzer, gut lesbar. Am Desktop weiter getrennt: Datum rechts in Zeile 2, Uhrzeit links in Zeile 3. | **wirkt am Handy** |
| Kfz-Gutachter und Elektriker | Hier gibt es nur **ein** Datumsfeld ohne Uhrzeit. Es ist durch dieselbe Regel auf halbe Breite geschrumpft, rechts daneben bleibt eine Lücke. Vorher war es voll breit. | **neuer Fehler** |
| Zahnarzt, Friseur, Yoga | Unverändert; die Uhrzeit wird dort über Knöpfe gewählt, ein Paar ist nicht möglich. | nicht betroffen |
| Flottenpreis in Textfarbe | Am Handy fast weiß, **16,7:1** statt 3,5:1 (gemessen). Preis ist jetzt das Auffälligste jeder Zeile, der Farbbruch blau gegen violett ist weg. Am Desktop weiter klein und dünn. | **wirkt, am Handy abgeschlossen** |
| Icon-Regeln abgesichert | Bratreis bekommt keinen Kuchen mehr, „Haarschnitt“, „Damenschnitt“, „Bart trimmen“ und „Zahnreinigung“ bleiben richtig. **Aber:** „Zahnriemen wechseln“ und „Käse und Aufschnitt“ landen jetzt beim **Herz**, weil die letzte Regel weiter `zahn` und `schnitt` ohne Absicherung enthält. In den 16 Bildern ist keiner dieser Fälle zu sehen. | **nur teilweise**, falsches Icon gegen anderes falsches getauscht |

## Neue und verbliebene Fehler

1. **Neu: halbes Datumsfeld ohne Partner** (Kfz „Unfalldatum“, Elektriker „Wunschtermin“, je Handy). Zwischen lauter voll breiten Feldern wirkt es wie ein Versehen. Lösung: halbe Breite nur, wenn direkt daneben ein zweites halbes Feld steht, zum Beispiel `label.half:not(.half + .half):not(:has(+ .half)) { grid-column: 1 / -1 }`.
2. **Neu sichtbar: Paare nicht genau gleich hoch.** Datumsfeld 54 px, Auswahlfeld 52 px; der obere Rand springt um rund 2 px. Betrifft Mietwagen am Handy und Desktop. Der Datumstext steht außerdem sehr eng am Kalender-Icon (rund 6 px).
3. **Icon-Regel, weiter falsch** (ausgeführt): „Zahnriemen wechseln“, „Käse und Aufschnitt“ und „Zuschnitt“ = Herz. „Steckdose und Schalter“ = **Gürtel** (`schal`), wichtig für Elektriker. „Bartholomäus Wein“, „Schnittblumen“ und „Heckenschnitt“ = Friseurschere. „Atemschutzmaske“ = Lotus. „Barock“ = Kleid.
4. **Icon-Regel, durch die Absicherung verloren:** „Vanilleeis“ und „Erdbeereis“ erhalten nur noch den neutralen Würfel, „Vollbart“ ebenso. Die Verkürzung trifft also auch richtige Wörter. Die Branche der Seite als erstes Kriterium würde fast alle Fälle lösen. Hinweis: Geprüft wurde der Name allein; die Seite wertet Name plus Kategorie aus, eine Kategorie wie „Dessert“ kann das Icon also retten.
5. **Mietwagen, Platzhaltersatz im Formular:** „Der Gesamtpreis erscheint nach Auswahl …“ steht am Handy dreizeilig, fett und größer als jedes Feld. Nach dem Verkürzen des Formulars ist er das lauteste Element (nicht neu, jetzt auffälliger).

Keine Überläufe, keine abgeschnittenen Texte, keine verschwundenen Angaben. Der Anruf-Button verdeckt in allen acht Handy-Ganzseitenbildern den ersten Vorteil (nicht gewertet, am echten Handy prüfen).

## Mängel je Bild

| Template | Desktop | Handy |
|---|---|---|
| zahnarzt_klassisch | (gleich) „16:00“ allein in Zeile 2. Datumsfeld halbbreit mit Lücke. „Unsere Leistungen“ führt nur zu drei Vorteilen. „98 Prozent pünktliche Termine“ ohne Beleg. Zahnbürste klebt am Bildrand. Adresskasten fast leer. | (gleich) „Unsere / Leistungen“ zweizeilig. Telefonnummer im Footer umbrochen („456 / 789“). Uhr als Icon für „Familienfreundlich“. Zwölf Uhrzeiten ohne Vormittag/Nachmittag. |
| mietwagen_bold | **Formularpaare richtig**, Felder 2 px versetzt. Preis klein und dünn, die doppelte Preisliste darunter riesig. Kleinwagen = Elektro, Kombi = Transporter. Karten 3 + 2 ungleich breit, Autos mittig über linkem Text. Kaution versprochen, an keiner Karte genannt. „Anfragen“ gegen „Verbindlich buchen“. | **Preis klar lesbar, Formular kompakt.** Violette Autos jetzt deutlich dunkler als der Preis. Preisliste doppelt die Flotte („39,00 €“ und „39 €“). Drei Titel zweizeilig. Kontaktdaten vor Fahrzeug und Zeitraum. Abhol- und Rückgabezeit beide auf 08:00 vorbelegt. |
| friseur_glas | (gleich) Sechs Titel mittig, „Häufige Fragen“ links mit leerer Fläche. Nur drei Preise, kein Damenschnitt. Datumsfeld halbbreit. Glas-Wirkung nur im Hero. Kein Bild von Salon oder Frisur. | (gleich) Vier ähnliche Listen fast ohne Abwechslung. „16:30“ allein in der Zeile. Euro-Zeichen blass. Adresse ohne Karte oder Route. |
| restaurant_minimal | (gleich) Flächen dunkel olivgrün und braun, unappetitlich. Dreimal derselbe Doppelkreis. Vorteile ohne Rahmen zerfallen. Formular vor der Speisekarte. **Datum und Uhrzeit weiter auf zwei Zeilen.** Uhrzeit frei wählbar trotz Ruhetag. Eckige Kästen neben runden Feldern. | **Datum und Uhrzeit nebeneinander, gut.** Kuchen-Icon kaum zu deuten. Curry-Preis zwischen den Namenszeilen. Adresse eingerückt. „Tel.“ und Nummer getrennt. „dich“ allein in Zeile 2. Farbe der Icon-Kacheln wechselt ohne Grund. |
| kfz-gutachter_bold | (gleich) Karten und Zeitstrahl rechts leer. Euro, Stern, Uhr beliebig. Drei Bezeichnungen für dasselbe Ziel. Lupe zeigt nicht auf den Schaden. Limousine altmodisch. Positiv: klarste Aufgabe, volle Formularzeilen. | **Neu: „Unfalldatum“ nur halb so breit wie alle anderen Felder.** Bild vor der Aussage. Anruf-Button nicht als Unfallnummer erkennbar. Acht Eingaben ohne Aufteilung. |
| online-shop-mode_glas | (gleich) „Bestellen in vier Schritten“ als einziger Titel links. „Über Linienwerk“ links unter mittigem Titel. Hemd, T-Shirt und Pullover mit demselben Icon, keine Produktfotos. Gürtel-Karte mit Loch. „In sechs Farben“ ohne Farbwahl. Verläufe schmutzig. | (gleich) Produkte erst ab rund 1.350 px. Preis klebt an langen Beschreibungen. Warenkorb-Icon winzig, Knopftext fast am Rand. „100“ und „%“ getrennt. Schluss-Aufruf noch mittig. |
| elektriker_klassisch | (gleich) Drei Lücken im Formular. „Unsere Leistungen“ ohne Leistungsliste. Störungen verweisen auf das Formular statt auf die Nummer. Stern und Herz unpassend. Kabel kommt seitlich aus der Steckdose. Braun-Orange altbacken. | **Neu: „Wunschtermin“ halbbreit mit Lücke**, damit hat auch die Handy-Fassung den Desktop-Fehler. Bild vor der Aussage. Abschnittstitel und Nebenknopf zweizeilig. Schluss-Aufruf in drei Zeilen. |
| yoga-studio_minimal | (gleich) Lotus viermal gleich plus Paketwürfel. „Buchen“ in Reihe 2 nicht auf einer Höhe. Umbruch „Komm an. Atme / durch.“ Datumsfeld halbbreit. Oberteil der Figur wie ein Loch. | (gleich) Lotus klein und schwer zu deuten. Kurszeit über dem Icon statt am Namen. Fünf gleich starke „Buchen“-Knöpfe. Zwei Herzen bei den Vorteilen. Nur ein Kurs mit Preis. Adresse eingerückt. |

**In allen acht unverändert:** kein Foto; Team nur als Initialen (wo vorhanden); fast leerer Adressblock (außer Shop, dort fehlt er); derselbe helle Kreis im Schluss-Aufruf; harte Kante hinter der Navigation bei farbigem Hero. „mm/dd/yyyy“ und „Choose Files“ auf Englisch können am Aufnahme-Browser liegen. „minimal“ zeigt eine Ersatz-Serife.

## Stand der 10 Punkte aus Bewertung 20

| Nr. | Punkt | Stand |
|---|---|---|
| 1 | Lizenzierte Beispielfotos | **offen**, größter Hebel |
| 2 | Icon-Regel absichern | **teilweise:** erste Regeln gut, letzte Regel und `schal` vergessen, Branche nicht einbezogen |
| 3 | Flottenpreis | **Handy erledigt**, Desktop-Größe und doppelte Preisliste offen |
| 4 | Eigene Fahrzeugzeichnungen | **offen** (zwei Paare gleich) |
| 5 | Angebots-Icons nacharbeiten | **offen** |
| 6 | Handy-Kopf nach Zweck | **offen** |
| 7 | Formulare | **teilweise:** Paare bei Mietwagen und Restaurant gut; Kfz und Elektriker verschlechtert; Desktop-Lücken und Reihenfolge offen |
| 8 | Texte stimmig | **offen** |
| 9 | Titelausrichtung am Desktop, Adressblock, leere Flächen | **offen** |
| 10 | Feinschliff | **offen** |

## Die 10 wichtigsten Verbesserungen

| Nr. | Maßnahme | Betrifft |
|---|---|---|
| 1 | **Lizenzierte Beispielfotos** fest in die Vorlagen: Hero, Produkte, Gerichte, Flotte, Kurse, Team | alle, zuerst shop, restaurant, yoga, friseur |
| 2 | **Einzelnes Datumsfeld wieder voll breit**, halbe Breite nur bei echtem Paar | kfz, elektriker |
| 3 | **Icon-Regel fertigstellen:** Herz-Regel um `zahn` und `schnitt` bereinigen, `schal` begrenzen, Vanilleeis und Vollbart zurückholen, Branche zuerst prüfen, Begriffe dieser Bewertung als automatischen Test anlegen | alle Kundenseiten |
| 4 | Flottenpreis am Desktop so groß wie am Handy; Preisliste durch Kilometer, Kaution und Extras ersetzen | mietwagen |
| 5 | Kleinwagen, Elektro (Ladekabel), Kombi und Transporter (hoher Kasten) je eigen zeichnen, Linien heller | mietwagen |
| 6 | Formulare vollenden: Desktop-Lücken schließen, Datum und Uhrzeit auch am Desktop in eine Zeile, Felder gleich hoch, Fahrzeug und Zeitraum vor die Kontaktdaten, Preis-Hinweis klein | elektriker, restaurant, zahnarzt, friseur, yoga, mietwagen |
| 7 | Angebots-Icons: Lotus mit fünf Blättern, Tortenstück, Salatschüssel, Fisch und Braten eigen, Probestunde ohne Würfel; Hemd und Pullover trennen | yoga, restaurant, shop |
| 8 | Handy-Kopf nach Zweck: Text zuerst bei Hilfe und Buchung, bei Shop und Restaurant großes, randloses Foto | kfz, elektriker, shop, restaurant, mietwagen |
| 9 | Texte stimmig: „Anfragen“ oder „Buchen“, echte Leistungslisten, Störungs- und Unfallnummer nennen, keine unbelegten Zahlen | mietwagen, zahnarzt, elektriker, kfz |
| 10 | Eine Titelausrichtung je Seite auch am Desktop; Adressblock mit Karte, Route und Telefon; Nebenknöpfe kurz, Telefonnummer nie umbrechen, Schriften einbetten | alle |

Empfehlung: Nr. 2 und 3 sofort, beides sind kleine Korrekturen an der letzten Änderung. Danach Nr. 1. Der Schnitt steht seit Bewertung 19 bei 7,31; ohne Fotos ist mit weiterer Feinarbeit kein Sprung zu erwarten.
