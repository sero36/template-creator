# Bewertung 18: unabhängige Design-Prüfung (16 Screenshots, Stand 26.12., 02:38)

Grundlage: nur die 16 ganzseitigen Bilder ab 02:38 (390 px und 1280 px), alle vollständig in Ausschnitten betrachtet. Zusätzlich wurden sie Pixel für Pixel mit den früheren Ständen aus Git verglichen und die geänderten Stilregeln in `index.html` gelesen. Klicks, Menüs, Fehlermeldungen und Ladezeit sind **nicht geprüft**; Funktionalität = sichtbarer Aufbau. Skala: 9 = kaum Mängel, 7 = solide, 5 = durchschnittlich.

**Was sich seit Bewertung 17 geändert hat:** Desktop nur Restaurant und Yoga (Reparatur), Handy sechs von acht Seiten. Kfz und Shop sind am Handy pixelgleich, weil sie den Zeitstrahl nutzen und keinen Preisblock haben.

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt | Bew. 17 | Differenz |
|---|---|---|---|---|---|---|---|
| zahnarzt_klassisch | 7 | 7 | 8 | 8 | 7,50 | 7,50 | 0 |
| mietwagen_bold | 6 | 7 | 8 | 8 | 7,25 | 7,25 | 0 |
| friseur_glas | 7 | 7 | 8 | 8 | 7,50 | 7,50 | 0 |
| restaurant_minimal | 6 | 7 | 8 | 8 | 7,25 | 7,00 | +0,25 (Technik, Raster repariert) |
| kfz-gutachter_bold | 7 | 8 | 8 | 8 | **7,75** | 7,75 | 0 |
| online-shop-mode_glas | 6 | 7 | 7 | 8 | 7,00 | 7,00 | 0 |
| elektriker_klassisch | 6 | 7 | 8 | 7 | 7,00 | 7,00 | 0 |
| yoga-studio_minimal | 6 | 7 | 8 | 8 | 7,25 | 7,00 | +0,25 (Technik, Raster und Kurszeit repariert) |
| **Durchschnitt** | **6,38** | **7,13** | **7,88** | **7,88** | **7,31** | 7,25 | **+0,06** |

**Urteil:** Beide Änderungen wirken, neue schwere Fehler gibt es nicht. Das Plus kommt aus der Reparatur. Die neuen Listen machen sechs Handy-Seiten ruhiger, heben aber keine Design-Note um eine ganze Stufe: Desktop, Zeichnungen, Icons und fehlende Fotos sind gleich geblieben. Design steht zum sechsten Mal in Folge bei 6,38. Mit weiterer Arbeit an Listen und Abständen ist hier kaum noch etwas zu holen.

## Wirken die Änderungen?

| Änderung | Befund | Urteil |
|---|---|---|
| Desktop-Raster Restaurant | Wieder 4 + 4 Gerichte ohne Lücke, Seitenlänge 4.279 → 4.052 px. | **behoben** |
| Desktop-Raster Yoga | Wieder 3 + 2 Kurse über die volle Breite, 4.704 → 4.678 px. | **behoben** |
| Desktop insgesamt | Alle acht Desktop-Bilder sind **pixelgleich** mit dem Stand von Bewertung 16, also vor dem Fehler. | **keine neuen Desktop-Fehler** |
| Gruppenüberschrift im ersten Eintrag (Restaurant, Handy) | Vier Gruppen, jede einmal benannt. Die Trennlinie liegt jetzt über der Überschrift, sie gehört klar zum Gericht darunter. | **gelungen**, Gruppen dürften mehr Abstand haben |
| Kurszeit (Yoga, Handy) | Zeit steht ohne Linie und Leerraum direkt über dem Kurs, das Muster stimmt wieder. Sie beginnt aber links über dem Icon (22 px), der Kursname bei 92 px. | **weitgehend behoben** |
| Schritte als Liste (Mietwagen, Friseur, Restaurant, Elektriker, Yoga) | Nummer links, Titel und Text rechts, feine Linien. Vier Schritte passen jetzt auf rund 320 bis 390 px. | **gelungen** |
| Preise als Liste (Zahnarzt, Mietwagen, Friseur, Yoga) | Name links, Preis rechts auf einer Kante, sofort vergleichbar. | **beste Änderung der Runde** |

### Seitenlängen am Handy (Pixel)

| Template | vorher → jetzt | Differenz |
|---|---|---|
| zahnarzt_klassisch | 5.995 → 5.623 | -372 |
| mietwagen_bold | 6.585 → 5.881 | -704 |
| friseur_glas | 6.023 → 5.333 | -690 |
| restaurant_minimal | 5.368 → 4.967 | -401 |
| kfz-gutachter_bold | 5.157 → 5.157 | 0 |
| online-shop-mode_glas | 5.673 → 5.673 | 0 |
| elektriker_klassisch | 5.703 → 5.351 | -352 |
| yoga-studio_minimal | 6.229 → 5.429 | -800 |
| **Summe** | 46.733 → 43.414 | -3.319 (7 Prozent) |

## Neue oder jetzt sichtbare Mängel (alle klein)

1. **Fünf verschiedene Textkanten in den Handy-Listen:** Zeitstrahl 62 px, Schritte 76 px, Vorteile 82 px, Team und Speisekarte 92 px, Preise 22 px. Dazu Beschreibungen mal 16 px (Vorteile, Zeitstrahl), mal 14 px (Schritte, Preise, Team). Seit alles Listen sind, fällt das beim Scrollen auf. Ein gemeinsames Listenmaß löst es.
2. **Adresse bei Restaurant und Yoga** ist jetzt der einzige eingerückte Block (49 px statt 22 px) und wirkt wie ein Versatzfehler.
3. **Mietwagen, Preise doppelt:** Die Preisliste sieht nun fast aus wie die Flottenliste und wiederholt 39, 59 und 79 Euro. In der Flotte, wo gebucht wird, ist der Preis dünn und klein, in der Wiederholung groß und fett.
4. **Sehr viele gleiche Linienlisten:** Bei Friseur bestehen Vorteile, Team, Besuch, Preise und Öffnungszeiten aus demselben Muster. Ruhig, aber ohne ein Bild dazwischen eintönig.
5. **Mittige Titel über linksbündigen Listen** treffen bei Friseur jetzt auch Schritte und Preise.
6. **Farbverlauf im Preis:** Am Handy läuft er über die kurze Zahl, das Euro-Zeichen ist dadurch deutlich dunkler als die Ziffern (Friseur rund 4:1 Kontrast auf dunklem Grund, gemessen). Für diese Schriftgröße noch zulässig, wirkt aber blass. Einfarbig wäre sauberer.
7. **Älterer, bisher nicht genannter Fehler (Zahnarzt, beide Bilder):** Dr. Mira Lindner hat das Kürzel „DM“, weil der Titel mitgezählt wird. Richtig ist „ML“.

Keine Überläufe, keine abgeschnittenen Texte, keine verschwundenen Angaben. Der Anruf-Button verdeckt in allen acht Ganzseitenbildern den ersten Vorteil (nicht gewertet); am echten Handy prüfen, ob er links unten dauerhaft Icons und Textanfänge überdeckt.

**Hinweis zum neuen Desktop-Vergleich (`tools/desktop_vergleich.js`):** gute Idee, zwei Schwächen laut Code. Er prüft nur Bilddateien: Fünf der 13 Basisbilder stammen vom 25.12. und melden immer „unverändert“, solange sie nicht neu aufgenommen werden. Und Datumsfelder mit vorbelegtem Tag (Zahnarzt, Friseur, Yoga) dürften an anderen Tagen einen falschen Alarm auslösen; dafür das Datum bei der Aufnahme festlegen.

## Mängel je Bild

| Template | Desktop | Handy |
|---|---|---|
| zahnarzt_klassisch | (gleich) „16:00“ allein in Zeile 2. Datumsfeld halbbreit. „Unsere Leistungen“ führt nur zu drei Vorteilen. „98 Prozent pünktliche Termine“ ohne Beleg. Zahnbürste klebt am Bildrand. Zeitstrahl rechts leer, Adresskasten fast leer. Kürzel „DM“. | **Preisliste gut**, durchgängig ruhige Seite. „Unsere / Leistungen“ zweizeilig. Telefonnummer im Footer umbrochen („456 / 789“). Uhr als Icon für „Familienfreundlich“. Verlauf endet mitten im Kopf. |
| mietwagen_bold | (gleich) Kleinwagen und Elektroauto mit derselben Zeichnung, Transporter gleich dem Kombi. Karten 3 + 2 ungleich breit. Kaution versprochen, an keiner Karte genannt. „Anfragen“ gegen „Verbindlich buchen“. Kontaktdaten vor Fahrzeug und Zeitraum. Limousine altmodisch. | **704 px kürzer, Schritte gut lesbar.** Preisliste doppelt die Flotte. Flottenpreis zu schwach. Drei Abschnittstitel zweizeilig. Formular mit sieben Feldern untereinander. Bild vor der Aussage. Weiter die längste Seite. |
| friseur_glas | (gleich) Titel mal mittig, mal links. Nur drei Preise, kein Damenschnitt. Datumsfeld halbbreit. Glas-Wirkung nur im Hero. Kein Bild von Salon oder Frisur. Leere Fläche unter „Häufige Fragen“. | **Jetzt aus einem Guss**, stärkster Kopf der acht. Fünf ähnliche Listen, mittige Titel darüber. „16:30“ allein in der Zeile. Euro-Zeichen blass. |
| restaurant_minimal | **Raster wieder 4 + 4.** Weiter dunkle, unappetitliche Flächen mit Besteck-Icon statt Gerichten. „Duo“ ohne Rahmen zerfällt. Formular vor der Speisekarte. Uhrzeit frei wählbar trotz Ruhetag und Pause. Eckige Kästen neben runden Feldern. | **Speisekarte und Schritte gut.** Curry-Preis steht weiter zwischen den Namenszeilen. Icons nur Besteck oder Kreis, auch beim Dessert. Adresse eingerückt. „Tel.“ und Nummer getrennt. „dich“ allein in Zeile 2. |
| kfz-gutachter_bold | (gleich) „Duo“ und Zeitstrahl rechts leer. Euro, Stern, Uhr beliebig. Drei Bezeichnungen für dasselbe Ziel. Lupe zeigt nicht auf den Schaden. Positiv: klarste Aufgabe, volle Formularzeilen. | (gleich) Rundeste Handy-Seite. Bild vor der Aussage. Anruf-Button nicht als Unfallnummer erkennbar. Acht Eingaben ohne Aufteilung. |
| online-shop-mode_glas | (gleich) „Bestellen in vier Schritten“ als einziger Titel linksbündig. „Über Linienwerk“ links unter mittigem Titel. Hemd, T-Shirt und Pullover mit demselben Icon, keine Produktfotos. Gürtel-Karte mit Loch. „In sechs Farben“ ohne Farbwahl. Verläufe schmutzig. | (gleich) Produkte erst ab rund 1.350 px. Preis klebt bei langen Texten an der Beschreibung. Warenkorb-Icon im Button winzig, Knopftext fast am Rand. „100“ und „%“ getrennt. |
| elektriker_klassisch | (gleich) Drei Lücken im Formular. „Unsere Leistungen“ ohne Leistungsliste. Störungen verweisen auf das Formular statt auf die Nummer. Stern und Herz unpassend. Kabel kommt seitlich aus der Steckdose. Braun-Orange altbacken. | **Schrittliste gut**, Vorteile, Schritte und Team passen zusammen. Bild vor der Aussage. Abschnittstitel und Nebenknopf zweizeilig. Schluss-Aufruf in drei Zeilen. |
| yoga-studio_minimal | **Raster wieder 3 + 2.** „Buchen“ in Reihe 2 nicht auf einer Höhe. Viermal dasselbe Herz plus Paketwürfel. Umbruch „Komm an. Atme / durch.“ Datumsfeld halbbreit. Oberteil der Figur wie ein Loch. | **Größter Gewinn (-800 px)**, Preise und Schritte gut. Kurszeit links über dem Icon statt am Namen. Fünf gleich starke „Buchen“-Knöpfe. Herz- und Würfel-Icons in sieben Zeilen. Adresse eingerückt. |

**In allen acht unverändert:** kein einziges Foto; Team nur als Initialen (wo vorhanden); FAQ-Kästen kleben ohne zweispaltigen Aufbau unter der Überschrift; fast leerer Adressblock (außer Shop, dort fehlt er); derselbe helle Kreis im Schluss-Aufruf; harte Kante hinter der Navigation bei farbigem Hero. „mm/dd/yyyy“ und „Choose Files“ auf Englisch können am Aufnahme-Browser liegen. „minimal“ zeigt eine Ersatz-Serife.

## Stand der 10 Punkte aus Bewertung 17

| Nr. | Punkt | Stand |
|---|---|---|
| 1 | Desktop-Raster reparieren | **erledigt** (im Bild geprüft: Restaurant, Yoga) |
| 2 | Lizenzierte Beispielfotos | **offen**, größter Hebel |
| 3 | Listenform für Schritte und Preise | **erledigt** |
| 4 | Kurszeit wieder am Kursnamen | **weitgehend erledigt**, linke Kante offen |
| 5 | Handy-Kopf nach Zweck | **offen** |
| 6 | Eigene Zeichnungen und Icons | **offen** |
| 7 | Formulare | **offen** |
| 8 | Texte stimmig, kurze Nebenknöpfe | **offen** |
| 9 | Eine linke Kante, eine Titelausrichtung, Preis oben | **teilweise:** Schritte und Preise bündig; Adresse, Curry-Preis und Titelausrichtung offen |
| 10 | Leere Flächen, Schriften, Kopf-Übergang, Telefon | **offen** |

## Die 10 wichtigsten Verbesserungen

| Nr. | Maßnahme | Betrifft |
|---|---|---|
| 1 | **Lizenzierte Beispielfotos** fest in die Vorlagen: Hero, Produkte, Gerichte, Flotte, Kurse, Team. Ohne diesen Schritt bleibt Design bei 6 bis 7 | alle, zuerst shop, restaurant, yoga, friseur |
| 2 | Eigene Zeichnungen und Icons: Transporter, Elektroauto, Hemd, Pullover, Dessert, je Kurs ein Motiv; keine wiederholten Herzen | mietwagen, shop, restaurant, yoga, elektriker |
| 3 | Handy-Kopf nach Zweck: Text zuerst bei Hilfe und Termin; bei Shop und Restaurant großes, randloses Foto | kfz, elektriker, shop, restaurant, mietwagen |
| 4 | Formulare: Felder paarweise ohne Lücken, Uhrzeit nach Öffnungszeiten, Fahrzeug und Zeitraum vor den Kontaktdaten | elektriker, zahnarzt, friseur, yoga, restaurant, mietwagen |
| 5 | Texte stimmig: „Anfragen“ oder „Buchen“, Kaution an den Fahrzeugen, echte Leistungslisten, Störungs- und Unfallnummer nennen | mietwagen, zahnarzt, elektriker, kfz |
| 6 | Preis dort betonen, wo gebucht wird: Flottenpreis groß und fett, doppelte Preisliste streichen oder durch Kilometer, Kaution und Extras ersetzen | mietwagen |
| 7 | **Ein Listenmaß am Handy:** gleiche Icon-Spalte, gleiche Textkante, gleiche Textgröße; Adresse bündig; Kurszeit auf der Kante des Kursnamens; Curry-Preis auf Höhe der ersten Namenszeile | alle |
| 8 | Eine Titelausrichtung je Seite, am Handy linksbündig über Listen | friseur, shop |
| 9 | Leere Flächen füllen (Karte im Adressblock, Kontakt-Hinweis beim FAQ, zwei Spalten beim Zeitstrahl) und Abwechslung zwischen die gleichartigen Listen bringen | alle |
| 10 | Feinschliff: Kürzel ohne „Dr.“, Preise einfarbig, Nebenknöpfe kurz, Telefonnummer nie umbrechen, Schriften einbetten, weicher Übergang hinter der Navigation | alle |

Empfehlung: Nr. 7, 8 und 10 sind kleine Korrekturen für eine Runde. Danach keine weitere Runde an Listen und Abständen, sondern Nr. 1 und 2, denn nur sie bringen die Design-Note spürbar nach oben.
