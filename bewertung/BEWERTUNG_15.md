# Bewertung 15: unabhängige Design-Prüfung (16 Screenshots, Stand 26.12., 02:11)

Grundlage: nur die 16 ganzseitigen Bilder ab 02:10 (390 px und 1280 px), alle vollständig in Ausschnitten betrachtet. Zusätzlich wurden die Bilder Pixel für Pixel mit dem vorherigen Stand aus Git verglichen und die drei letzten Änderungen in `index.html` gelesen. Klicks, Menüs, Fehlermeldungen und Ladezeit sind **nicht geprüft**; Funktionalität = sichtbarer Aufbau. Skala: 9 = kaum Mängel, 7 = solide, 5 = durchschnittlich.

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt | Bew. 14 | Differenz |
|---|---|---|---|---|---|---|---|
| zahnarzt_klassisch | 7 | 7 | 8 | 8 | 7,50 | 7,50 | 0 |
| mietwagen_bold | 6 | 7 | 8 | 8 | 7,25 | 7,00 | +0,25 |
| friseur_glas | 7 | 7 | 7 | 7 | 7,00 | 7,00 | 0 |
| restaurant_minimal | 6 | 7 | 8 | 7 | 7,00 | 6,75 | +0,25 |
| kfz-gutachter_bold | 7 | 8 | 8 | 8 | **7,75** | 7,75 | 0 |
| online-shop-mode_glas | 6 | 7 | 7 | 8 | 7,00 | 6,75 | +0,25 |
| elektriker_klassisch | 6 | 7 | 7 | 7 | 6,75 | 6,75 | 0 |
| yoga-studio_minimal | 6 | 7 | 6 | 6 | **6,25** | 6,75 | -0,50 |
| **Durchschnitt** | **6,38** | **7,13** | **7,38** | **7,38** | **7,06** | 7,03 | **+0,03** |

**Urteil:** Praktisch Stillstand im Schnitt. Restaurant und Mietwagen sind am Handy klar besser, der Shop ist am Desktop bereinigt. Dafür ist Yoga am Handy durch dieselbe Änderung **fehlerhaft** geworden. Ohne die Yoga-Fehler läge der Schnitt bei 7,13. Beim Design bewegt sich weiter nichts: fünf von acht bei 6, kein Template erreicht im Schnitt 8.

## Verändern die Änderungen die Wirkung am Handy?

**Ja, bei drei von acht Seiten deutlich: zweimal zum Guten, einmal gemischt. Bei den anderen fünf kaum oder gar nicht.**

| Änderung | Wirkung am Bild | Urteil |
|---|---|---|
| Speisekarte als Liste (Restaurant) | 1.606 px kürzer. Acht Gerichte passen auf rund 800 px, Preise stehen rechts in einer Linie. Liest sich erstmals wie eine echte Speisekarte, die großen dunklen Farbflächen sind weg. Die Kategorien (Vorspeisen, Hauptgerichte, Vegetarisch & vegan, Dessert) fehlen jetzt aber ganz. | größter Gewinn dieser Runde |
| Flotte als Liste (Mietwagen) | 734 px kürzer. Fünf Fahrzeuge gut vergleichbar, Buttons und Texte sauber in einer Spalte. Der Preis ist kaum hervorgehoben, die Zeichnungen bleiben austauschbar. | klarer Gewinn |
| Kurse als Liste (Yoga) | 933 px kürzer, aber mit **drei neuen Fehlern**, siehe unten. | kürzer, aber kaputt |
| Zeitstrahl-Linie | Endet am Handy jetzt am letzten Punkt (Zahnarzt, Kfz, Shop). | gelöst, kleine Wirkung |
| Zierstrich „glas“ | Shop am Handy und Desktop richtig, Friseur am Desktop richtig. **Friseur am Handy neu falsch:** Titel „Häufige Fragen“ mittig, Strich jetzt ganz links. Vorher war er dort richtig. | gelöst, mit Rückschritt |
| Footer-Verlauf | Läuft am Desktop in allen fünf Fällen über die volle Breite. Am Handy keine Wirkung. | gelöst |
| Icon für das vegane Gericht | Besteck statt Paketwürfel, nicht mehr falsch. Es ist aber dasselbe Besteck wie bei Suppe, Salat und Dessert, kein Hinweis auf „vegan“. | Fehler weg, kein Gewinn |

### Neue Fehler bei Yoga am Handy (vorrangig)

1. **Kurstage und Uhrzeiten sind verschwunden.** „Mo und Mi 09:00“, „Di und Do 19:00“ usw. standen im Bildfeld und werden in der Liste ausgeblendet (`index.html` Zeile 386, `.ph small{display:none}`). Für ein Kursangebot ist das die wichtigste Angabe.
2. **Button „Buchen“ bei „Probestunde Einsteiger“ ist kaputt:** Er rutscht unter das Icon in die 56 px schmale Spalte, der Text läuft rechts aus dem Rahmen. Ursache: Einträge mit Preis **und** Button haben keinen festgelegten Platz für den Button. Ausgerechnet das Einstiegsangebot ist betroffen.
3. Bei den vier übrigen Kursen hängt der Button oben statt mittig zur Zeile und macht die Textspalte so schmal, dass Beschreibungen auf drei Zeilen umbrechen.

Fehler 1 und 2 dürften jede andere Vorlage mit gleichem Aufbau ebenso treffen. Das wurde nicht an weiteren Bildern geprüft.

### Seitenlängen am Handy (Pixel)

| Template | vorher → jetzt |
|---|---|
| restaurant_minimal | 7.215 → **5.609** |
| yoga-studio_minimal | 6.962 → **6.029** |
| mietwagen_bold | 7.373 → **6.639** |
| zahnarzt, friseur, kfz, shop, elektriker | unverändert (6.545 / 6.706 / 5.777 / 6.048 / 6.427) |

Zusammen 53.053 → 49.780 px, also rund 6 Prozent kürzer. Längste Seite ist jetzt der Friseur. Alle Desktop-Längen sind unverändert. Pixelgleich zu Bewertung 14 sind elektriker (Handy) und mietwagen (Desktop).

## Mängel je Bild

| Template | Desktop | Handy |
|---|---|---|
| zahnarzt_klassisch | „16:00“ allein in Zeile 2. Datumsfeld halbbreit, rechts leer. „Unsere Leistungen“ führt nur zu drei Vorteilen, keine Leistungsliste. „98 Prozent pünktliche Termine“ ohne Beleg. Zahnbürste klebt am Bildrand. Adresskasten fast leer. Zeitstrahl rechts leer. | Telefonnummer im Footer umbrochen („0123 456 / 789“). Drei hohe Vorteilskarten mit je einem Satz, drei hohe Preiskarten. Zahlen 2 + 1. |
| mietwagen_bold | Kleinwagen und Elektroauto mit derselben Zeichnung, Transporter gleich dem Kombi. Karten 3 + 2 ungleich breit. Kaution versprochen, an keiner Karte genannt. „Anfragen“ gegen „Verbindlich buchen“. Drei Preise doppelt. Kontaktdaten vor Fahrzeug und Zeitraum. Limousine im Hero altmodisch. Leere Fläche unter „Häufige Fragen“. | Liste gut. Doppelte Zeichnungen fallen untereinander noch stärker auf. Preis kleiner als der Name und nicht fett. Fünfmal „Anfragen“. Danach vier Schritt-Karten und drei Preiskarten, die Preise der Liste wiederholen. |
| friseur_glas | Strich und Footer in Ordnung. Titel mal mittig, mal links. Nur drei Preise, kein Damenschnitt genannt. Datumsfeld halbbreit. Glas-Wirkung nur im Hero. Kein Bild von Salon oder Frisur. Leere Fläche unter „Häufige Fragen“. | **Strich unter „Häufige Fragen“ links statt mittig.** 13 hohe Karten (Vorteile, Team, Schritte, Preise). „16:30“ allein in der Zeile. Mit 6.706 px die längste Seite. |
| restaurant_minimal | Gerichte weiter dunkelgrüne und braune Flächen mit Icon, unappetitlich. Dessert mit demselben Besteck wie Vorspeisen. „Duo“ ohne Rahmen zerfällt. Formular vor der Speisekarte. Uhrzeit frei wählbar trotz Ruhetag und Pause. Schluss-Aufruf in anderer Schrift. Eckige Kästen neben runden Feldern. | Liste sehr gut, aber **Kategorien fehlen**. Icons nur Besteck oder Kreis. Vorteile und Schritte sind weiter hoch und eingerückt, die Speisekarte ist bündig: zwei verschiedene Ränder. „Tel.“ und Nummer getrennt. „dich“ allein in Zeile 2. |
| kfz-gutachter_bold | „Duo“ und Zeitstrahl rechts leer. Euro, Stern, Uhr beliebig. Drei Bezeichnungen für dasselbe Ziel („Anfrage senden“, „Schaden melden“, „Gutachten anfragen“). Lupe zeigt nicht auf den Schaden. Positiv: klarste Aufgabe, volle Formularzeilen, Footer sauber. | Linie sauber. Drei hohe Leistungskarten, zwei Teamkarten mit Initialen. Anruf-Button nicht als Unfallnummer erkennbar. |
| online-shop-mode_glas | Strich und Footer in Ordnung, „Bestellen in vier Schritten“ bleibt aber der einzige linksbündige Titel. Text „Über Linienwerk“ links unter mittigem Titel, rechts leer. Hemd, T-Shirt und Pullover mit demselben Icon, keine Produktfotos. Blitz für „Weiche Stoffe“. Gürtel-Karte mit Loch. „In sechs Farben“ ohne Farbwahl. Verläufe schmutzig (Blau zu Oliv). | Produkte beginnen erst bei rund 1.725 px. Preis klebt bei langen Texten an der Beschreibung. Warenkorb-Icon im Button winzig. „100“ und „%“ getrennt. |
| elektriker_klassisch | Drei Lücken im Formular (Telefon, Dringlichkeit, Wunschtermin). „Unsere Leistungen“ ohne Leistungsliste. Störungen verweisen auf das Formular statt auf die Nummer. Stern und Herz unpassend. Kabel kommt seitlich aus der Steckdose. Braun-Orange altbacken. | **Unverändert.** Zehn hohe Karten (Vorteile, Schritte, Team) mit je ein bis zwei Sätzen. Schluss-Aufruf in drei Zeilen. |
| yoga-studio_minimal | Viermal dasselbe Herz plus Paketwürfel bei den Kursen, zwei weitere Herzen bei den Vorteilen. Umbruch „Komm an. Atme / durch.“ Karten 3 + 2, Buttons in Reihe 2 nicht auf einer Höhe. Datumsfeld halbbreit. Oberteil der Figur wie ein Loch im Bild. | **Kurszeiten fehlen, Button der Probestunde läuft aus dem Rahmen, übrige Buttons hängen oben.** Herzen ohne Bilder noch auffälliger. Gleicher Umbruch im Titel. |

**In allen acht unverändert:** kein einziges Foto, Team nur als Initialen, FAQ in voller Breite klebt mit rund 15 px unter der Überschrift, fast leerer Adresskasten (außer Shop, dort fehlt er), derselbe helle Kreis im Schluss-Aufruf, bei den sechs Templates mit farbigem Hero harte Kante hinter dem Kopf. „mm/dd/yyyy“ und „Choose Files“ auf Englisch können am Aufnahme-Browser liegen. „minimal“ zeigt eine Ersatz-Serife. Der schwebende Anruf-Button überdeckt im Ganzseitenbild Inhalte, nicht gewertet.

## Stand der 10 Punkte aus Bewertung 14

| Nr. | Punkt | Stand |
|---|---|---|
| 1 | Lizenzierte Beispielfotos | **offen** |
| 2 | Strich, Footer, Linie | **fast erledigt:** Strich beim Friseur am Handy neu falsch |
| 3 | Gerichte, Fahrzeuge, Kurse als Liste | **teilweise:** Restaurant und Mietwagen ja, Yoga fehlerhaft |
| 4 | Schritte, Vorteile, Team am Handy kompakt | **offen** |
| 5 | Handy-Varianten für den Kopf | **offen** |
| 6 | Passende Icons | **kaum begonnen:** nur das Curry |
| 7 | Formulare | **offen** |
| 8 | Texte stimmig | **offen** |
| 9 | Inhalt gegen leere Flächen | **offen** |
| 10 | Schriften, Rundungen, Kopf-Übergang, Telefon | **offen** |

## Die 10 wichtigsten Verbesserungen

| Nr. | Maßnahme | Betrifft |
|---|---|---|
| 1 | Liste am Handy reparieren: Kurszeit bzw. Kategorie als kleine Zeile im Text zeigen statt ausblenden; Button bei Einträgen mit Preis in Spalte 2 oder 3 fest platzieren, sonst mittig zur Zeile | yoga, restaurant; danach alle Vorlagen mit diesem Aufbau prüfen |
| 2 | Linksbündigen Zierstrich im FAQ nur ab 801 px anwenden, wie die zweispaltige FAQ selbst | friseur (und andere „glas“-Vorlagen mit dieser FAQ) |
| 3 | Lizenzierte Beispielfotos fest in die Vorlagen: Hero, Produkte, Gerichte, Flotte, Kurse, Team | alle, zuerst shop, restaurant, yoga, friseur |
| 4 | Dieselbe Listenform am Handy für Schritte, Vorteile, Team und Preise statt hoher Karten | alle, zuerst friseur, elektriker, mietwagen, zahnarzt |
| 5 | Echte Handy-Varianten für den Kopf: Text zuerst, Bild randlos oder Foto als Hintergrund | alle |
| 6 | Eigene Zeichnungen und Icons: Transporter, Elektroauto, Hemd, Pullover, Dessert, veganes Gericht (Blatt), je Kurs ein Motiv; keine wiederholten Herzen | mietwagen, shop, restaurant, yoga |
| 7 | Formulare: Felder paarweise ohne Lücken, Restaurant-Uhrzeit nach Öffnungszeiten, Fahrzeug und Zeitraum vor den Kontaktdaten | elektriker, zahnarzt, friseur, yoga, restaurant, mietwagen |
| 8 | Texte stimmig: „Anfragen“ oder „Buchen“, Kaution an den Fahrzeugen, echte Leistungslisten, Störungs- und Unfallnummer nennen, doppelte Preise streichen | mietwagen, zahnarzt, elektriker, kfz |
| 9 | Leere Flächen füllen: Kontakt-Hinweis unter dem FAQ-Titel, Karte im Adresskasten, Adresse und Zeiten im Footer, Bild rechts im „Duo“ und im Zeitstrahl | alle |
| 10 | Schriften einbetten, einheitliche Rundungen und Ränder, weicher Übergang hinter dem Kopf, gleicher Abstand unter Überschriften, Telefonnummer nie umbrechen | restaurant, yoga; Telefon: zahnarzt, restaurant; Rest: alle |

Nr. 1 und 2 sind kleine Stilfehler und sollten vor allem anderen behoben werden. Die Listenform ist der richtige Weg: Restaurant und Mietwagen zeigen, dass sie am Handy mehr bringt als die Layout-Varianten der letzten Runden. Für den Design-Schnitt, der seit drei Bewertungen bei 6,38 steht, reicht sie allein nicht; dafür braucht es Fotos (Nr. 3) und einen eigenen Handy-Kopf (Nr. 5).
