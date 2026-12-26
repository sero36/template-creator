# Bewertung 23: unabhängige Design-Prüfung (16 Screenshots, Stand 26.12., 05:55)

Grundlage: nur die 16 ganzseitigen Bilder von 05:55 (390 px und 1280 px), alle vollständig in Ausschnitten betrachtet. Die geänderten Stellen wurden vergrößert und neben den Stand von Bewertung 22 gelegt (Git, `ce688637b`), die Feldhöhen im Bild gemessen, die Mietwagen-Texte in `index.html` nachgelesen. Klicks, Menüziele, Fehlermeldungen und Ladezeit sind **nicht geprüft**; Funktionalität = sichtbarer Aufbau. Skala: 9 = kaum Mängel, 7 = solide, 5 = durchschnittlich.

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt | Bew. 22 | Differenz |
|---|---|---|---|---|---|---|---|
| zahnarzt_klassisch | 7 | 7 | 8 | 8 | 7,50 | 7,50 | 0 (nur Feldhöhe geändert) |
| mietwagen_bold | 6 | 7 | 8 | 8 | 7,25 | 7,25 | 0 (Transporter besser, Kombi schlechter, neuer Abschnitt ohne Zahlen) |
| friseur_glas | 7 | 7 | 8 | 8 | 7,50 | 7,50 | 0 (nur Feldhöhe geändert) |
| restaurant_minimal | 6 | 7 | 8 | 8 | 7,25 | 7,25 | 0 (Topf passt, Felder bündig) |
| kfz-gutachter_bold | 7 | 8 | 8 | 8 | **7,75** | 7,75 | 0, Tendenz abwärts (neue Lücke im Desktop-Formular) |
| online-shop-mode_glas | 6 | 7 | 7 | 8 | 7,00 | 7,00 | 0 (Rückgabepfeil gut, Stoff-Icon doppelt) |
| elektriker_klassisch | 6 | 7 | 8 | 7 | 7,00 | 7,00 | 0 (eine von drei Lücken geschlossen) |
| yoga-studio_minimal | 6 | 7 | 8 | 8 | 7,25 | 7,25 | 0, Tendenz aufwärts (Widerspruch behoben, drei passende Icons) |
| **Durchschnitt** | **6,38** | **7,13** | **7,88** | **7,88** | **7,31** | 7,31 | **0** |

**Urteil:** Gesamtschnitt **7,31, unverändert**, Design weiter **6,38**. Die meisten Änderungen wirken, sind aber klein. Dem stehen drei neue Fehler gegenüber: Der Kombi sieht jetzt aus wie eine Limousine, das Kfz-Formular hat am Desktop eine Lücke, die vorher nicht da war, und beim Mietwagen stehen an der auffälligsten Stelle große Wörter ohne Angabe. Keine Änderung hebt oder senkt eine Note um eine ganze Stufe.

## Wirken die Änderungen?

| Änderung | Befund | Urteil |
|---|---|---|
| Mietwagen ohne doppelte Preisliste | Die Doppelung ist weg, die Flotte ist die einzige Preisquelle. Der Ersatz „Was im Mietpreis steckt“ zeigt aber „nach Paket“, „je Fahrzeug“, „auf Anfrage“ in Preisgröße, keine einzige Zahl. | **wirkt halb:** Aufbau richtig, Inhalt leer |
| Silhouette Transporter | Hoher Kasten mit kurzer Fahrerkabine, sofort erkennbar, vorher gleich wie der Kombi. | **wirkt klar** |
| Silhouette Kombi | Hat jetzt vorn und hinten eine abfallende Stufe und liest sich als lange Limousine. Die alte Form mit geradem Dach bis zum Heck war als Kombi besser. | **verschlechtert** |
| Silhouette Elektro mit Blitz | Karosserie gleich wie der Kleinwagen. Der Blitz ist winzig, sitzt auf der Dachlinie und wirkt am Handy wie eine Antenne oder ein Zeichenfehler. | **wirkt kaum** |
| Einheitliche Feldhöhen 50 px | Gemessen 50 bis 51 px bei allen einzeiligen Feldern in sieben Templates, Handy und Desktop (1 px ist Rundung). Der 2-px-Versatz am Desktop ist weg. Nur das Datei-Feld bleibt 57 px, dort passend. Der Shop hat kein solches Formular. | **wirkt, erledigt** |
| Datumsfelder volle Breite am Desktop | Elektriker „Wunschtermin“ gut. Kfz „Unfalldatum“ voll breit, obwohl es vorher sauber neben „Fahrzeugtyp“ stand. Zahnarzt, Friseur und Yoga weiter halb breit mit Lücke. | **wirkt nur bei einem Template, schadet bei Kfz** |
| Icons Yoga (Gruppe, Stufen, Mond) | Vorher Haken und zweimal Herz, jetzt drei verschiedene mit Bezug zum Text. Die „Stufen“ sehen allerdings aus wie ein Balkendiagramm. | **wirkt**, beste sichtbare Änderung |
| Icon Restaurant (Topf) | Passt zu „Hausgemacht“, gut erkennbar. Sehr ähnlich zur Suppenschüssel in der Speisekarte. | **wirkt** |
| Icons Mode-Shop (Stoff, Rückgabepfeil) | Pfeil eindeutig. Das Stoff-Icon steht bei „Klare Schnitte“ **und** „Weiche Stoffe“ direkt untereinander und liest sich eher als Flagge oder Landkarte. | **Pfeil wirkt, Stoff doppelt** |
| Kursplätze „12 frei“ | Stimmt mit „Maximal zwölf Personen“ überein, auf beiden Größen sauber. | **wirkt, Fehler behoben** |

## Neue Fehler

1. **Kfz-Gutachter, Desktop: Lücke im Formular.** Seit „Unfalldatum“ die ganze Breite nimmt, steht „Fahrzeugtyp“ allein links, rechts daneben ist nichts. Im Stand von Bewertung 22 bildeten beide ein Paar. Die Seite ist dadurch rund 85 px länger. Lösung: ein Datumsfeld nur dann voll breit setzen, wenn kein halbbreites Feld daneben passt.
2. **Mietwagen: Kombi sieht aus wie eine Limousine.** Gerades Dach bis ans Heck, steile Heckklappe und langes hinteres Seitenfenster nötig.
3. **Mietwagen: „Was im Mietpreis steckt“ beantwortet die Frage nicht.** Oben wird „Tagespreis und Kaution vor der Buchung sichtbar“ versprochen, unten steht „Kaution je Fahrzeug“, an keiner Karte und im Formular (vor der Auswahl) steht ein Betrag. „Nach Paket“ verweist auf Pakete, die es auf der Seite nicht gibt. „Extras pro Tag buchbar“, aber im Formular ist kein Feld dafür. „Auf Anfrage“ steckt gerade nicht im Mietpreis.
4. **Mietwagen, Desktop: „Kaution“ ist hervorgehoben.** Rahmen und Leuchten der mittleren Karte sind für einen empfohlenen Tarif gedacht. Bei Kaution ergibt das keinen Sinn.
5. **Shop: zweimal dasselbe Icon** bei zwei von drei Vorteilen. Vorher waren es drei verschiedene, wenn auch beliebige. Für „Klare Schnitte“ passt Schere oder Schnittmuster.

Keine Überläufe, keine abgeschnittenen Texte, keine verschwundenen Angaben. Der Anruf-Button verdeckt in allen acht Handy-Ganzseitenbildern den ersten Vorteil (nicht gewertet, am echten Handy prüfen).

## Mängel je Bild

| Template | Desktop | Handy |
|---|---|---|
| zahnarzt_klassisch | „16:00“ allein in Zeile 2. Datumsfeld halb breit mit Lücke. „Unsere Leistungen“ ohne Leistungsabschnitt. „98 Prozent pünktliche Termine“ ohne Beleg. Zahnbürste klebt am Bildrand. Adresskasten fast leer. | „Unsere / Leistungen“ zweizeilig. Telefonnummer im Footer umbrochen („456 / 789“). Uhr als Icon für „Familienfreundlich“. Zwölf Uhrzeiten ohne Vormittag/Nachmittag. |
| mietwagen_bold | Kombi als Limousine, Elektro = Kleinwagen mit Mini-Blitz. Drei Karten ohne Zahl, „Kaution“ hervorgehoben. Karten 3 + 2 ungleich breit, Autos mittig über linkem Text. Blitz-Icon für „Verschiedene Klassen“. Auto im Kopf ist Kombi oder SUV mit Koffer, andere Zeichenart als die Flotte. „Anfragen“ gegen „Verbindlich buchen“. | Violette Autolinien dünn und dunkel. Datumstext sehr eng am Kalender-Icon. Preis-Hinweis dreizeilig, fett, lauter als jedes Feld. Kontaktdaten vor Fahrzeug und Zeitraum. Beide Uhrzeiten auf 08:00. Verlauf macht „Paket“ und „Fahrzeug“ dunkler als den Wortanfang. Drei Titel zweizeilig. |
| friseur_glas | Titel mittig, nur „Häufige Fragen“ links mit leerer Fläche darunter. Nur drei Preise, kein Damenschnitt. Datumsfeld halb breit. Glas-Wirkung nur im Kopf. Kein Bild von Salon oder Frisur. | Vier ähnliche Listen fast ohne Abwechslung. „16:30“ allein in der Zeile. Euro-Zeichen blass. Adresse ohne Karte oder Route. |
| restaurant_minimal | Flächen dunkel olivgrün und braun, unappetitlich. Dreimal derselbe Doppelkreis. Vorteile ohne Rahmen zerfallen. Formular vor der Speisekarte. Datum neben Telefon, Uhrzeit erst eine Zeile tiefer. Eckige Kästen neben runden Feldern. | Kuchen-Icon kaum zu deuten. Curry-Preis zwischen den Namenszeilen. Adresse eingerückt. „Tel.“ und Nummer getrennt. „dich“ allein in Zeile 2. „Speisekarte / ansehen“ zweizeilig. |
| kfz-gutachter_bold | **Neue Lücke neben „Fahrzeugtyp“.** Euro, Stern und Uhr als Icons beliebig (von der Icon-Runde nicht erfasst). Zeitstrahl rechts leer. „Schaden melden“, „Anfrage senden“ und „Gutachten anfragen“ für dasselbe Ziel. Lupe zeigt nicht auf den Schaden. Limousine altmodisch. | Formular ruhig und bündig. Bild vor der Aussage. Anruf-Button nicht als Unfallnummer erkennbar. Acht Eingaben ohne Aufteilung. |
| online-shop-mode_glas | Stoff-Icon doppelt. „Bestellen in vier Schritten“ als einziger Titel links. Text „Über Linienwerk“ links unter mittigem Titel. Hemd, T-Shirt und Pullover mit demselben Icon, keine Produktfotos. Gürtel-Karte mit Loch. „In sechs Farben“ ohne Farbwahl. Verläufe schmutzig. | Zwei gleiche Icons direkt untereinander. Produkte erst ab rund 1.350 px. Preis klebt an langen Beschreibungen. Warenkorb-Icon winzig, Knopftext fast am Rand. „100“ und „%“ getrennt. |
| elektriker_klassisch | „Wunschtermin“ jetzt voll breit. **Lücken neben „Telefon“ und „Dringlichkeit“ bleiben.** „Unsere Leistungen“ ohne Leistungsliste. Störungen verweisen auf das Formular statt auf die Nummer. Haken, Stern und Herz unpassend. Kabel kommt seitlich aus der Steckdose. Braun-Orange altbacken. | Bild vor der Aussage. Abschnittstitel und Nebenknopf zweizeilig. Schluss-Aufruf in drei Zeilen. |
| yoga-studio_minimal | Rechts neben Datum und Uhrzeit bleibt viel leer. Lotus viermal gleich plus Paketwürfel. „Buchen“ in Reihe 2 nicht auf einer Höhe. Umbruch „Komm an. Atme / durch.“ Oberteil der Figur wie ein Loch. | Der einzige Termin ist nicht vorausgewählt. Lotus klein und schwer zu deuten. Fünf gleich starke „Buchen“-Knöpfe. Nur ein Kurs mit Preis, Einzelstunde fehlt. |

**In allen acht unverändert:** kein Foto; Team nur als Initialen (wo vorhanden); fast leerer Adressblock (außer Shop, dort fehlt er); derselbe helle Kreis im Schluss-Aufruf; harte Kante hinter der Navigation bei farbigem Kopf. „mm/dd/yyyy“ und „Choose Files“ auf Englisch können am Aufnahme-Browser liegen. „minimal“ zeigt eine Ersatz-Serife.

## Stand der 10 Punkte aus Bewertung 22

| Nr. | Punkt | Stand |
|---|---|---|
| 1 | Lizenzierte Beispielfotos | **offen**, größter Hebel |
| 2 | Platzzahl auf 12 | **erledigt** |
| 3 | Desktop-Formulare | **teilweise:** Höhen erledigt, eine Lücke geschlossen (Elektriker), eine neu (Kfz), Zahnarzt, Friseur, Yoga und zwei beim Elektriker offen |
| 4 | Preisliste ersetzen, Formular ordnen | **teilweise:** ersetzt, aber ohne Zahlen; Preis-Hinweis und Reihenfolge offen |
| 5 | Eigene Fahrzeugzeichnungen | **teilweise:** Transporter gut, Kombi falsch, Elektro zu schwach, Linien weiter dunkel |
| 6 | Angebots-Icons | **offen** (geändert wurden nur Merkmal-Icons) |
| 7 | Leistungs- und Preislisten | **offen** |
| 8 | Handy-Kopf nach Zweck | **offen** |
| 9 | Texte stimmig | **offen** |
| 10 | Titelausrichtung, Adressblock, Feinschliff | **offen** |

## Die 10 wichtigsten Verbesserungen

| Nr. | Maßnahme | Betrifft |
|---|---|---|
| 1 | **Lizenzierte Beispielfotos** fest in die Vorlagen: Kopf, Produkte, Gerichte, Flotte, Kurse, Team | alle, zuerst shop, restaurant, yoga, friseur |
| 2 | **Formular-Lücken mit einer Regel lösen:** Nur ein Feld ohne Partner wird voll breit, egal ob Datum, Text oder Auswahl. Kfz-Paar wiederherstellen; Datum und Uhrzeit im Restaurant in eine Zeile | kfz (sofort), elektriker, zahnarzt, friseur, yoga, restaurant |
| 3 | **Echte Beispielwerte** im Abschnitt „Was im Mietpreis steckt“ (als Beispiel anpassbar, z. B. Freikilometer pro Tag, Kautionsbetrag, Kindersitz pro Tag), Kaution an jeder Fahrzeugkarte, keine Hervorhebung der Kaution | mietwagen |
| 4 | **Kombi neu zeichnen** (gerades Dach, steiles Heck), Elektro mit eigener Form und Ladekabel statt Dachblitz, Linien heller | mietwagen |
| 5 | Merkmal-Icons fertigstellen: Schnittmuster für „Klare Schnitte“; Kamera, Alarm und Dokument beim Elektriker; Unfallauto, Wert und Rechner bei Kfz; Familie beim Zahnarzt | shop, elektriker, kfz, zahnarzt, mietwagen |
| 6 | Angebots-Icons: Lotus mit fünf Blättern, Tortenstück, Fisch und Braten eigen, Probestunde ohne Würfel; Hemd und Pullover trennen | yoga, restaurant, shop |
| 7 | **Echte Leistungs- und Preislisten**, Menüwörter und Überschriften angleichen; Einzelstunde und Damenschnitt nennen | zahnarzt, friseur, elektriker, yoga, shop, restaurant |
| 8 | Handy-Kopf nach Zweck: Text zuerst bei Hilfe und Buchung, bei Shop und Restaurant großes, randloses Foto | kfz, elektriker, shop, restaurant, mietwagen |
| 9 | Buchung stimmig: Fahrzeug und Zeitraum vor Kontaktdaten, Preis-Hinweis klein, „Anfragen“ oder „Buchen“, einzigen Termin vorauswählen, Störungs- und Unfallnummer nennen, keine unbelegten Zahlen | mietwagen, yoga, elektriker, kfz, zahnarzt |
| 10 | Eine Titelausrichtung je Seite am Desktop; Adressblock mit Karte, Route und Telefon; Nebenknöpfe einzeilig, Telefonnummer nie umbrechen, Schriften einbetten | alle |

Empfehlung: Zuerst die Korrekturen an der letzten Runde (Kfz-Lücke, Kombi, doppeltes Stoff-Icon), alle klein. Danach Nr. 1. Der Schnitt steht seit Bewertung 19 bei 7,31; ohne Fotos ist mit weiterer Feinarbeit kein Sprung zu erwarten.
