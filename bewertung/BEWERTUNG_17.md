# Bewertung 17: unabhängige Design-Prüfung (16 Screenshots, Stand 26.12., 02:32)

Grundlage: nur die 16 ganzseitigen Bilder ab 02:31 (390 px und 1280 px), alle vollständig in Ausschnitten betrachtet. Zusätzlich wurden sie Pixel für Pixel mit den Bildern von Bewertung 16 aus Git verglichen und die Stilregeln in `index.html` gelesen. Klicks, Menüs, Fehlermeldungen und Ladezeit sind **nicht geprüft**; Funktionalität = sichtbarer Aufbau. Skala: 9 = kaum Mängel, 7 = solide, 5 = durchschnittlich.

**Was sich wirklich geändert hat:** alle acht Handy-Bilder und, anders als angekündigt („nur Handy“), auch **zwei Desktop-Bilder: Restaurant und Yoga**. Dort ist ein neuer Fehler entstanden. Die übrigen sechs Desktop-Bilder sind pixelgleich.

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt | Bew. 16 | Differenz |
|---|---|---|---|---|---|---|---|
| zahnarzt_klassisch | 7 | 7 | 8 | 8 | 7,50 | 7,50 | 0 |
| mietwagen_bold | 6 | 7 | 8 | 8 | 7,25 | 7,25 | 0 |
| friseur_glas | 7 | 7 | 8 | 8 | 7,50 | 7,25 | +0,25 (Bedienung) |
| restaurant_minimal | 6 | 7 | 8 | 7 | 7,00 | 7,25 | -0,25 (Technik, Desktop-Fehler) |
| kfz-gutachter_bold | 7 | 8 | 8 | 8 | **7,75** | 7,75 | 0 |
| online-shop-mode_glas | 6 | 7 | 7 | 8 | 7,00 | 7,00 | 0 |
| elektriker_klassisch | 6 | 7 | 8 | 7 | 7,00 | 6,75 | +0,25 (Bedienung) |
| yoga-studio_minimal | 6 | 7 | 8 | 7 | 7,00 | 7,00 | 0 |
| **Durchschnitt** | **6,38** | **7,13** | **7,88** | **7,63** | **7,25** | 7,22 | **+0,03** |

**Urteil:** praktisch gleich. Die Handy-Seiten sind klar besser geworden, der Desktop-Fehler kostet einen Teil des Gewinns. Ohne ihn läge der Schnitt bei 7,28. Design steht zum fünften Mal in Folge bei 6,38: Die Listen wirken ruhiger, der Gewinn reicht aber bei keinem Template für eine volle Note, weil Zeichnungen, Icons und fehlende Fotos gleich geblieben sind.

## Verändern die drei Änderungen die Wirkung?

**Ja, am Handy sichtbar auf allen acht Seiten.** Die Seiten wirken weniger nach gestapelten Kästen und sind zusammen 3.202 px kürzer.

| Änderung | Wirkung am Bild | Urteil |
|---|---|---|
| Kopf-Knöpfe nebeneinander, mindestens 48 px, Hauptknopf breiter | Bei allen acht gleich gelöst, einzeilig 48 px, zweizeilig rund 57 px hoch. Der Hauptknopf ist mit rund 188 zu 148 px klar der wichtigere. Beide Kopf-Varianten passen jetzt zusammen. | **gelungen**, kleiner Rest: Nebenknopf bei 5 von 8 zweizeilig |
| Vorteile als Liste (alle acht) | Icon links, Titel und Text rechts, feine Linien statt drei hoher Karten. Schneller zu überfliegen, deutlich moderner. | **beste Änderung der Runde** |
| Team als Liste (Zahnarzt, Friseur, Kfz, Elektriker) | Kompakt, Namen auf einer Kante. Initialen statt Fotos fallen weniger auf, bleiben aber ein Platzhalter. | **gelungen** |
| Zwischenüberschriften Speisekarte (Restaurant) | Vorspeisen, Hauptgerichte, Vegetarisch & vegan, Dessert je einmal. Liest sich wie eine echte Karte. | **gelungen** |
| Zwischenüberschriften Kursliste (Yoga) | Jeder Kurs hat eine eigene Zeit, also bekommt jeder eine eigene „Gruppe“ mit nur einem Eintrag. Die Zeit steht links außen, durch Linie und Abstand vom Kursnamen getrennt. Vorher stand sie direkt über dem Namen und gehörte klar dazu. | **Rückschritt**, falsches Muster für Kurse |

## Neue Fehler

1. **Desktop, Restaurant und Yoga: Raster zerstört (wichtigster Fehler).** Die Speisekarte war ein sauberes Raster aus 4 + 4 Gerichten, jetzt 3 + 3 + 2 mit leerem Feld rechts unten; die Seite ist 227 px länger (4.052 → 4.279). Yoga war 3 + 2 über die volle Breite, jetzt bleibt rechts ein leeres Feld (4.678 → 4.704).
   **Ursache im Code:** Die neuen `<h4 class="grp">` sind am Desktop nur unsichtbar, zählen aber in den Rasterregeln weiter mit (`.grid3:has(>:nth-child(8):last-child)`, Zeilen 328, 329, 337). Aus 8 Gerichten werden 12 Kinder, aus 5 Kursen 10, und keine Regel greift mehr. Nach dem Code kann das jede Vorlage mit Angebotsliste im Anzeige-Modus treffen (nur diese zwei im Bild geprüft).
   **Behebung:** nur `.item` zählen, zum Beispiel `:nth-child(8 of .item)`, oder die Spaltenzahl beim Erzeugen als Klasse setzen.
2. **Yoga am Handy:** Kurszeit vom Kurs getrennt, dazu Leerraum über jedem Namen. Die Seite wird trotz kürzerer Vorteile 127 px **länger** (6.102 → 6.229), als einzige der acht. Behebung: Zwischenüberschrift nur, wenn eine Gruppe mindestens zwei Einträge hat, sonst Zeit über oder neben dem Namen.
3. **Uneinheitliche Bauweise am Handy:** Vorteile und Team sind randlose Listen, direkt daneben stehen bei Mietwagen, Friseur und Elektriker weiter hohe Karten für Schritte, bei Zahnarzt, Mietwagen, Friseur für Preise. Bei Restaurant und Yoga beginnen Listen bei 22 px, Schritte, Adresse und (Yoga) Preise bei 49 px.
4. **Mittige Überschrift über linksbündiger Liste** bei Friseur und Shop. Vorher deckten die Karten das ab.

Keine Überläufe, keine abgeschnittenen Texte, keine verschwundenen Angaben. Der schwebende Anruf-Button liegt in allen acht Handy-Bildern jetzt auf Icon und Titel der ersten Vorteilszeile. Im Ganzseitenbild ist das nicht gewertet; am echten Handy prüfen, ob er unten links dauerhaft Icons und Textanfänge verdeckt.

### Seitenlängen am Handy (Pixel)

| Template | vorher → jetzt | Differenz |
|---|---|---|
| zahnarzt_klassisch | 6.538 → 5.995 | -543 |
| mietwagen_bold | 6.639 → 6.585 | -54 |
| friseur_glas | 6.698 → 6.023 | -675 |
| restaurant_minimal | 5.706 → 5.368 | -338 |
| kfz-gutachter_bold | 5.777 → 5.157 | -620 |
| online-shop-mode_glas | 6.048 → 5.673 | -375 |
| elektriker_klassisch | 6.427 → 5.703 | -724 |
| yoga-studio_minimal | 6.102 → 6.229 | **+127** |
| **Summe** | 49.935 → 46.733 | -3.202 (6 Prozent) |

Längste Seite ist jetzt der Mietwagen.

## Mängel je Bild

| Template | Desktop | Handy |
|---|---|---|
| zahnarzt_klassisch | (gleich) „16:00“ allein in Zeile 2. Datumsfeld halbbreit. „Unsere Leistungen“ führt nur zu drei Vorteilen. „98 Prozent pünktliche Termine“ ohne Beleg. Zahnbürste klebt am Bildrand. Zeitstrahl rechts leer, Adresskasten fast leer. | **Listen gut.** „Unsere / Leistungen“ im Knopf zweizeilig. Drei hohe Preiskarten. Telefonnummer im Footer umbrochen („456 / 789“). Uhr als Icon für „Familienfreundlich“. Verlauf endet mitten im Kopf. |
| mietwagen_bold | (gleich) Kleinwagen und Elektroauto mit derselben Zeichnung, Transporter gleich dem Kombi. Karten 3 + 2 ungleich breit. Kaution versprochen, an keiner Karte genannt. „Anfragen“ gegen „Verbindlich buchen“. Kontaktdaten vor Fahrzeug und Zeitraum. Limousine altmodisch. | **Kopf-Knöpfe gut.** Sonst wenig gewonnen: vier Schritt- und drei Preiskarten, drei Preise doppelt. Fahrzeugpreis dünn und kleiner als der Name. Titel über zwei Zeilen bei drei Abschnitten. Langes Formular mit neun Zeilen. |
| friseur_glas | (gleich) Titel mal mittig, mal links. Nur drei Preise, kein Damenschnitt. Datumsfeld halbbreit. Glas-Wirkung nur im Hero. Kein Bild von Salon oder Frisur. Leere Fläche unter „Häufige Fragen“. | **Stärkster Kopf, Team-Liste gut.** Vier Schritt- und drei Preiskarten passen nicht mehr zu den Listen. Mittige Titel über linksbündigen Listen. „16:30“ allein in der Zeile. |
| restaurant_minimal | **Neu: 3 + 3 + 2 mit Lücke statt 4 + 4.** Gruppen über Zeilen zerrissen. Dunkle Flächen mit Besteck-Icon statt Gerichten. „Duo“ ohne Rahmen zerfällt. Formular vor der Speisekarte. Uhrzeit frei wählbar trotz Ruhetag und Pause. Eckige Kästen neben runden Feldern. | **Speisekarte deutlich besser.** Curry-Preis steht weiter zwischen den Namenszeilen. Icons nur Besteck oder Kreis, auch beim Dessert. Schritte und Adresse eingerückt. „Tel.“ und Nummer getrennt. „dich“ allein in Zeile 2. |
| kfz-gutachter_bold | (gleich) „Duo“ und Zeitstrahl rechts leer. Euro, Stern, Uhr beliebig. Drei Bezeichnungen für dasselbe Ziel. Lupe zeigt nicht auf den Schaden. Positiv: klarste Aufgabe, volle Formularzeilen. | **Rundeste Handy-Seite der acht:** Listen, Zeitstrahl und Team aus einem Guss. Bild weiter vor der Aussage. Anruf-Button nicht als Unfallnummer erkennbar. Acht Eingaben ohne Aufteilung. |
| online-shop-mode_glas | (gleich) „Bestellen in vier Schritten“ als einziger Titel linksbündig. „Über Linienwerk“ links unter mittigem Titel. Hemd, T-Shirt und Pullover mit demselben Icon, keine Produktfotos. Gürtel-Karte mit Loch. „In sechs Farben“ ohne Farbwahl. Verläufe schmutzig. | **Produkte beginnen rund 375 px früher** (bei etwa 1.350 px), das ist für einen Shop immer noch spät. Preis klebt bei langen Texten an der Beschreibung. Warenkorb-Icon im Button winzig, Knopftext stößt fast an den Rand. „100“ und „%“ getrennt. |
| elektriker_klassisch | (gleich) Drei Lücken im Formular. „Unsere Leistungen“ ohne Leistungsliste. Störungen verweisen auf das Formular statt auf die Nummer. Stern und Herz unpassend. Kabel kommt seitlich aus der Steckdose. Braun-Orange altbacken. | **Größter Gewinn (-724 px)**, Vorteile und Team gut lesbar. Vier hohe Schrittkarten bleiben. Bild vor der Aussage. Schluss-Aufruf in drei Zeilen. |
| yoga-studio_minimal | **Neu: leeres Feld in Reihe 2.** „Buchen“ in Reihe 2 weiter nicht auf einer Höhe. Viermal dasselbe Herz plus Paketwürfel. Umbruch „Komm an. Atme / durch.“ Datumsfeld halbbreit. Oberteil der Figur wie ein Loch. | **Kurszeit vom Kurs getrennt, Liste länger.** Fünf gleich starke „Buchen“-Knöpfe. Sieben Herz- und Würfel-Icons auf zwei Bildschirmen. Schritte und Preise eingerückt, Listen bündig. |

**In allen acht unverändert:** kein einziges Foto; Team nur als Initialen (wo vorhanden); FAQ-Kästen kleben ohne zweispaltigen Aufbau unter der Überschrift; fast leerer Adresskasten (außer Shop, dort fehlt er); derselbe helle Kreis im Schluss-Aufruf; harte Kante hinter der Navigation bei farbigem Hero. „mm/dd/yyyy“ und „Choose Files“ auf Englisch können am Aufnahme-Browser liegen. „minimal“ zeigt eine Ersatz-Serife.

## Stand der 10 Punkte aus Bewertung 16

| Nr. | Punkt | Stand |
|---|---|---|
| 1 | Lizenzierte Beispielfotos | **offen** |
| 2 | Listenform für Schritte, Vorteile, Team, Preise | **teilweise:** Vorteile und Team erledigt, Schritte und Preise offen |
| 3 | Handy-Kopf nach Zweck wählen | **offen** (Kfz und Elektriker weiter Bild zuerst) |
| 4 | Knöpfe im Kopf | **erledigt** (kleiner Rest: zweizeilige Nebenknöpfe) |
| 5 | Eigene Zeichnungen und Icons | **offen** |
| 6 | Formulare | **offen** |
| 7 | Texte stimmig | **offen** |
| 8 | Speisekarte mit Gruppen, Preis oben, linke Kante | **teilweise:** Gruppen erledigt; Preis beim Curry und linke Kante offen; Desktop-Fehler neu |
| 9 | Leere Flächen füllen | **offen**, durch den Rasterfehler sogar zwei mehr |
| 10 | Schriften, Rundungen, Kopf-Übergang, Telefon | **offen** |

## Die 10 wichtigsten Verbesserungen

| Nr. | Maßnahme | Betrifft |
|---|---|---|
| 1 | **Sofort:** Desktop-Raster reparieren, unsichtbare Gruppen-Überschriften nicht mitzählen; danach alle Vorlagen mit Angebotsliste am Desktop vergleichen | restaurant, yoga, weitere mit Angebotsliste |
| 2 | Lizenzierte Beispielfotos fest in die Vorlagen: Hero, Produkte, Gerichte, Flotte, Kurse, Team | alle, zuerst shop, restaurant, yoga, friseur |
| 3 | Listenform auch für Schritte (Zeitstrahl wie bei Kfz) und Preise (Name links, Preis rechts) | mietwagen, friseur, elektriker, zahnarzt, yoga, restaurant |
| 4 | Zwischenüberschrift nur bei Gruppen ab zwei Einträgen; Kurszeit wieder direkt am Kursnamen | yoga |
| 5 | Handy-Kopf nach Zweck: Text zuerst bei Hilfe und Termin; bei Shop und Restaurant großes, randloses Foto | kfz, elektriker, shop, restaurant, mietwagen |
| 6 | Eigene Zeichnungen und Icons: Transporter, Elektroauto, Hemd, Pullover, Dessert, je Kurs ein Motiv; keine wiederholten Herzen | mietwagen, shop, restaurant, yoga, elektriker |
| 7 | Formulare: Felder paarweise ohne Lücken, Uhrzeit nach Öffnungszeiten, Fahrzeug und Zeitraum vor den Kontaktdaten | elektriker, zahnarzt, friseur, yoga, restaurant, mietwagen |
| 8 | Texte stimmig: „Anfragen“ oder „Buchen“, Kaution an den Fahrzeugen, echte Leistungslisten, Störungs- und Unfallnummer nennen, doppelte Preise streichen; Nebenknöpfe kurz („Leistungen“, „Speisekarte“, „Flotte“) | mietwagen, zahnarzt, elektriker, kfz, restaurant |
| 9 | Eine linke Kante und eine Titelausrichtung je Seite; Preis auf Höhe der ersten Namenszeile | restaurant, yoga, friseur, shop |
| 10 | Leere Flächen füllen (Karte im Adresskasten, Kontakt-Hinweis beim FAQ), Schriften einbetten, weicher Übergang hinter der Navigation, Telefonnummer nie umbrechen | alle |

Nr. 1 und Nr. 4 sind kleine Korrekturen und sollten vor jeder weiteren Neuerung kommen. Danach bringt nur Nr. 2 die Design-Note spürbar nach oben. Empfehlung für den Ablauf: Nach jeder Handy-Änderung auch die Desktop-Bilder automatisch mit dem alten Stand vergleichen, der Fehler wäre sofort aufgefallen.
