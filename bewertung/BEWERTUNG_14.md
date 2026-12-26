# Bewertung 14: unabhängige Design-Prüfung (16 Screenshots, Stand 26.12., 02:01)

Grundlage: nur die 16 ganzseitigen Bilder ab 02:00 (390 px und 1280 px), alle in Ausschnitten betrachtet. Klicks, Menüs, Fehlermeldungen und Ladezeit sind **nicht geprüft**; Funktionalität = sichtbarer Aufbau. Skala: 9 = kaum Mängel, 7 = solide, 5 = durchschnittlich. Zusätzlich wurde `index.html` gelesen (Zeilen 801 und 823, Stilregeln), um die Verteilung der Varianten und die Ursachen der Fehler zu prüfen.

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt | Bew. 13 | Differenz |
|---|---|---|---|---|---|---|---|
| zahnarzt_klassisch | 7 | 7 | 8 | 8 | 7,50 | 7,50 | 0 |
| mietwagen_bold | 6 | 7 | 7 | 8 | 7,00 | 7,00 | 0 |
| friseur_glas | 7 | 7 | 7 | 7 | 7,00 | 7,25 | -0,25 |
| restaurant_minimal | 6 | 7 | 7 | 7 | 6,75 | 6,75 | 0 |
| kfz-gutachter_bold | 7 | 8 | 8 | 8 | **7,75** | 7,75 | 0 |
| online-shop-mode_glas | 6 | 7 | 7 | 7 | 6,75 | 7,00 | -0,25 |
| elektriker_klassisch | 6 | 7 | 7 | 7 | 6,75 | 6,75 | 0 |
| yoga-studio_minimal | 6 | 7 | 7 | 7 | 6,75 | 6,75 | 0 |
| **Durchschnitt** | **6,38** | **7,13** | **7,25** | **7,38** | **7,03** | 7,09 | **-0,06** |

**Urteil:** Stillstand mit leichtem Rückschritt. Die Seiten sind am Desktop unterschiedlicher aufgebaut, aber keine einzelne Seite sieht dadurch besser aus. Zwei neue sichtbare Fehler drücken die Technik bei Friseur und Shop. Kein Template erreicht im Schnitt 8, beim Design liegen weiter fünf von acht bei 6.

## Verändern die Neuerungen die Wirkung?

**Am Desktop ja, etwas. Am Handy kaum. Der Einheitsbaukasten ist besser gemischt, aber es sind noch dieselben Bausteine.**

### Verteilung

| Template | Bild im Hero | Ablauf | Schluss-Aufruf | Footer | FAQ |
|---|---|---|---|---|---|
| zahnarzt | links | Zeitstrahl | mittig | einzeilig | volle Breite |
| mietwagen | rechts | Karten | mittig | einzeilig | zweispaltig |
| friseur | links | Karten | flach | dreispaltig | zweispaltig |
| restaurant | rechts | Karten | flach | einzeilig | zweispaltig |
| kfz-gutachter | rechts | Zeitstrahl | mittig | dreispaltig | volle Breite |
| online-shop | rechts | Zeitstrahl | mittig | dreispaltig | volle Breite |
| elektriker | rechts | Karten | flach | dreispaltig | volle Breite |
| yoga | links | Karten | mittig | dreispaltig | volle Breite |

- Sieben verschiedene Aufbauten bei acht Seiten, vorher zwei. **Kfz-Gutachter und Shop sind in allen fünf Abschnitten gleich** und nutzen zusätzlich beide „Duo“ für die Vorteile.
- Nachgerechnet für alle 50 Branchen: Bei Hero, Ablauf und Schluss-Aufruf kommen alle 8 Kombinationen vor (je 3 bis 9 Branchen). Mit Footer und FAQ sind es 23 von 32 möglichen, die häufigste teilen sich 7 Branchen. Die Entkopplung ist sauber umgesetzt.

### Einzelwirkung

| Neuerung | Wirkung am Bild | Urteil |
|---|---|---|
| Unabhängige Würfe | Am Desktop wirken Nachbarseiten nicht mehr wie Zwillinge. Der Zufall wählt aber ohne Blick auf den Inhalt: Friseur und Elektriker verlieren den kompakten Zeitstrahl und werden am Handy je 342 px länger. | Gewinn, mit Nebenwirkung |
| Zeitstrahl-Korrektur | Am Desktop endet die Linie jetzt am letzten Punkt. **Am Handy läuft sie unter Schritt 4 weiter ins Leere** (Zahnarzt, Kfz, Shop). | halb gelöst |
| Titel über dem Zeitstrahl links (glas) | **Neuer Fehler beim Shop:** „Bestellen in vier Schritten“ steht links, der Zierstrich darunter bleibt in der Seitenmitte. Am Desktop ist der Strich ganz vom Titel getrennt. Alle anderen Shop-Titel sind mittig. | schlechter als vorher |
| Dreispaltiger Footer | Aufgeräumter, Telefonnummer bricht am Handy nicht mehr um. **Neuer Fehler am Desktop in allen fünf Fällen:** Der Farbverlauf endet hart bei 80 und 1200 px, links und rechts bleibt ein andersfarbiger Rand. Inhaltlich dünn: nur Name, Telefon, E-Mail, zwei Links; keine Adresse, keine Zeiten. | guter Ansatz, unfertig |
| FAQ zweispaltig | Bei Mietwagen und Restaurant die beste Neuerung: Der Abschnitt bekommt Rhythmus, die Leisten sind nicht mehr unnötig breit. Unter dem Titel bleibt aber eine leere Fläche von rund 200 px. **Beim Friseur** steht der Titel links, der Strich darunter in der Spaltenmitte, also versetzt. Am Handy keine Wirkung. | Gewinn, bei „glas“ schief |
| Foto-Upload im Kopf | In keinem Bild gesetzt, daher **nicht bewertet**. Er ist die wichtigste Voraussetzung für bessere Noten, wirkt aber erst mit Fotos in den Vorlagen selbst. | Wirkung unbelegt |

**Weiter überall gleich:** Pillen-Kopf, Bildkachel mit Kreis-Schablone, Icon-Quadrate mit Verlauf, drei Zahlenkarten, Öffnungszeiten mit fast leerem Adresskasten, Schluss-Aufruf mit hellem Kreis, Team nur als Initialen. Am Handy unterscheiden sich die acht Seiten fast nur in Farbe, Schrift und Reihenfolge; das Handybild vom Mietwagen ist laut Git unverändert.

### Seitenlängen (Pixel)

| Template | Desktop vorher → jetzt | Handy vorher → jetzt |
|---|---|---|
| zahnarzt_klassisch | 4.729 → 4.801 | 6.563 → 6.545 |
| mietwagen_bold | 4.813 → 4.755 | 7.373 → 7.373 |
| friseur_glas | 4.408 → 4.275 | 6.364 → **6.706** |
| restaurant_minimal | 4.217 → 4.052 | 7.215 → 7.215 |
| kfz-gutachter_bold | 4.443 → 4.537 | 6.061 → 5.777 |
| online-shop-mode_glas | 4.360 → 4.505 | 5.998 → 6.048 |
| elektriker_klassisch | 4.403 → 4.370 | 6.085 → **6.427** |
| yoga-studio_minimal | 4.649 → 4.678 | 6.895 → 6.962 |

Am Handy sind die acht Seiten zusammen rund 500 px länger als bei Bewertung 13.

## Mängel je Bild

| Template | Desktop | Handy |
|---|---|---|
| zahnarzt_klassisch | „16:00“ allein in Zeile 2. Datumsfeld halbbreit, rechts leer. „Unsere Leistungen“ führt nur zu drei Vorteilen. „98 Prozent pünktliche Termine“ ohne Beleg. Herz, Blitz, Uhr als Icons beliebig. Zahnbürste klebt am linken Bildrand. Adresskasten fast leer. Positiv: Schluss-Aufruf jetzt in einer Zeile. | Linie unter Schritt 4 läuft weiter. Telefonnummer im Footer umbrochen („0123 456 / 789“). Drei hohe Vorteilskarten mit je einem Satz. Zahlen 2 + 1. |
| mietwagen_bold | Kleinwagen und Elektroauto haben dieselbe Zeichnung, Transporter gleicht dem Kombi. Karten 3 + 2 ungleich breit. Kaution versprochen, an keiner Karte genannt. „Anfragen“ gegen „Verbindlich buchen“. Drei Preise doppelt. Kontaktdaten vor Fahrzeug und Zeitraum. Limousine im Hero altmodisch. Leere Fläche unter „Häufige Fragen“. | Unverändert und mit 7.373 px die längste Seite: fünf fast gleiche Fahrzeugkarten, vier Schritt-Karten, drei Preiskarten. |
| friseur_glas | **Strich unter „Häufige Fragen“ versetzt.** Footer-Verlauf hart abgeschnitten, auf dunklem Grund sichtbar. Titel mal mittig, mal links. Nur drei Preise, Damenschnitt fehlt. Datumsfeld halbbreit. Glas-Wirkung nur im Hero. Kein Bild von Salon oder Frisur. Schritt-Karten sauberer als der schiefe Zeitstrahl vorher. | **342 px länger:** vier hohe Schritt-Karten statt Zeitstrahl, dazu drei Teamkarten mit Initialen (rund 700 px) und drei Preiskarten. „16:30“ allein in der Zeile. |
| restaurant_minimal | Gerichte weiter dunkelgrüne und braune Flächen mit Icon, unappetitlich. Dessert mit demselben Besteck wie Vorspeisen, Curry mit Paketwürfel. „Duo“ ohne Rahmen zerfällt. Formular vor der Speisekarte. Uhrzeit frei wählbar trotz Ruhetag und Pause. Schluss-Aufruf in anderer Schrift als die Titel. Eckige Kästen neben runden Feldern. Positiv: FAQ zweispaltig, flacher Schluss-Aufruf, kürzer. | Acht Gerichte untereinander, je rund 300 px. Inhalte eingerückt, Überschriften nicht. „Tel.“ und Nummer im Footer getrennt. „dich“ allein in Zeile 2 des Schluss-Aufrufs. |
| kfz-gutachter_bold | „Duo“ rechts leer. Euro, Stern, Uhr beliebig. Drei Bezeichnungen für dasselbe Ziel („Anfrage senden“, „Schaden melden“, „Gutachten anfragen“). Lupe zeigt nicht auf den Schaden, Delle wirkt aufgeklebt. Zeitstrahl rechts leer. Footer-Verlauf abgeschnitten. Positiv: volle Raster, Foto-Upload, klarste Aufgabe aller acht. | 284 px kürzer und ruhiger, die einzige klare Handy-Verbesserung. Linie unter Schritt 4 läuft weiter. Anruf-Button nicht als Unfallnummer erkennbar. |
| online-shop-mode_glas | **Titel „Bestellen in vier Schritten“ und Zierstrich getrennt.** Text „Über Linienwerk“ links unter mittigem Titel, rechts leer. Hemd, T-Shirt und Pullover mit demselben Icon, keine Produktfotos. Blitz für „Weiche Stoffe“, Herz für „Einfach zurück“. Gürtel-Karte mit Loch. „In sechs Farben“ ohne Farbwahl. Verläufe schmutzig (Blau zu Oliv). „Kontakt“ im Menü ohne eigenen Abschnitt. Footer-Verlauf abgeschnitten. | Produkte beginnen erst bei rund 1.725 px. Strich auch hier neben der Titelmitte. Linie unter Schritt 4 läuft weiter. Warenkorb-Icon im Button winzig. „100“ und „%“ getrennt. |
| elektriker_klassisch | Drei Lücken im Formular (Telefon, Dringlichkeit, Wunschtermin). „Unsere Leistungen“ ohne Leistungsliste. Störungen verweisen auf das Formular statt auf die Nummer. Stern und Herz unpassend. Kabel kommt seitlich aus der Steckdose. Braun-Orange altbacken. Footer-Verlauf abgeschnitten. Positiv: Bild rechts und Schluss-Aufruf sinnvoll in zwei Zeilen. | **342 px länger:** zehn hohe Karten (Vorteile, Schritte, Team) mit je ein bis zwei Sätzen. Schluss-Aufruf in drei Zeilen. |
| yoga-studio_minimal | Viermal dasselbe Herz plus Paketwürfel bei den Kursen, zwei weitere Herzen bei den Vorteilen. Umbruch „Komm an. Atme / durch.“ Karten 3 + 2, Buttons in Reihe 2 nicht auf einer Höhe. Datumsfeld halbbreit. Oberteil der Figur wie ein Loch im Bild. Footer-Verlauf abgeschnitten. | Zeilen bei den Vorteilen gut, danach fünf Kursbilder ohne Information. Gleicher Umbruch im Titel. |

**In allen acht:**
- Kein einziges Foto.
- FAQ in voller Breite klebt mit rund 15 px unter der Überschrift, Karten haben deutlich mehr Abstand.
- Hinter dem Pillen-Kopf wird der farbige Hero-Hintergrund hart abgeschnitten (sechs Templates mit Farbverlauf).
- Weißer Titel im Schluss-Aufruf am Handy über dem hellen Kreis: an je drei gemessenen Stellen bei Friseur 4,0 bis 4,1:1, bei Restaurant 3,8 bis 4,0:1. Für große Schrift zulässig (3:1), aber flau.
- „mm/dd/yyyy“ und „Choose Files“ auf Englisch; kann am Aufnahme-Browser liegen, mit deutscher Einstellung gegenprüfen.
- „minimal“ zeigt eine Ersatz-Serife. Im Stil steht Georgia an erster Stelle; auf Geräten mit Georgia sieht es anders aus.
- Der schwebende Anruf-Button überdeckt im Ganzseitenbild Inhalte; je nach Scrollstand normal, nicht gewertet.

## Stand der 10 Punkte aus Bewertung 13

| Nr. | Punkt | Stand |
|---|---|---|
| 1 | Fotos | **offen in den Bildern:** Upload für den Kopfbereich laut Auftrag vorhanden, kein Foto zu sehen |
| 2 | Varianten entkoppeln | **erledigt** |
| 3 | Kompakte Listen am Handy | **offen** |
| 4 | Handy-Varianten für Hero und Duo | **offen** |
| 5 | Footer, FAQ, Zahlen, Schluss-Aufruf | **teilweise:** Footer und FAQ ja; Zeiten und Karte im Footer, zweite Form für Zahlen und Kreis offen |
| 6 | Passende Icons | **offen** |
| 7 | Formulare | **offen** |
| 8 | Texte stimmig | **offen** |
| 9 | Ausrichtung „glas“, Linie, Duo | **teilweise:** Linie nur am Desktop; Titel links, aber Strich falsch; Duo offen |
| 10 | Schriften, Rundungen, Kopf-Übergang, Telefon | **teilweise:** Telefon bricht im dreispaltigen Footer nicht mehr um, Rest offen |

**Bilanz:** 1 erledigt, 3 teilweise, 6 offen, dazu 2 neue Fehler.

## Die 10 wichtigsten Verbesserungen

| Nr. | Maßnahme | Betrifft |
|---|---|---|
| 1 | Lizenzierte Beispielfotos fest in die Vorlagen: Hero, Produkte, Gerichte, Flotte, Kurse, Team. Der Upload allein lässt jede neue Seite weiter ohne Foto starten | alle, zuerst shop, restaurant, yoga, friseur |
| 2 | Neue Fehler beheben: Zierstrich bei linksbündigen „glas“-Titeln ebenfalls links; Footer-Verlauf über die volle Breite, nur den Inhalt auf 1120 px begrenzen; Linie am Handy am letzten Punkt enden lassen | friseur, shop; Footer: 5 von 8; Linie: zahnarzt, kfz, shop |
| 3 | Gerichte, Fahrzeuge und Kurse am Handy als kompakte Liste, Bild links, Text rechts | restaurant, mietwagen, yoga |
| 4 | Am Handy immer Zeitstrahl oder Zeilen statt hoher Karten für Schritte, Vorteile und Team, unabhängig vom Wurf | alle, zuerst elektriker, friseur, mietwagen |
| 5 | Echte Handy-Varianten für den Kopf: Text zuerst, Bild randlos oder Foto als Hintergrund | alle |
| 6 | Passende Icons je Aussage und Artikel, keine wiederholten Herzen; eigene für Hemd, Pullover, Dessert, Curry, Transporter, Elektroauto | alle |
| 7 | Formulare: Felder paarweise ohne Lücken, Restaurant-Uhrzeit nach Öffnungszeiten, Fahrzeug und Zeitraum vor den Kontaktdaten | elektriker, zahnarzt, friseur, yoga, restaurant, mietwagen |
| 8 | Texte stimmig: „Anfragen“ oder „Buchen“, Kaution an den Karten, echte Leistungslisten, Störungs- und Unfallnummer nennen | mietwagen, zahnarzt, elektriker, kfz |
| 9 | Inhalt gegen leere Flächen: Kontakt-Hinweis unter dem FAQ-Titel, Adresse und Zeiten im Footer, Karte im Adresskasten, Bild oder Liste rechts im „Duo“; zweite Form für Zahlen und Schluss-Aufruf ohne Kreis | alle |
| 10 | Schriften einbetten, einheitliche Rundungen, weicher Übergang hinter dem Kopf, gleicher Abstand unter Überschriften, Telefonnummer auch im einzeiligen Footer nie umbrechen | restaurant, yoga; Telefon: zahnarzt, restaurant; Rest: alle |

Am schnellsten wirkt Nr. 2: drei kleine Stilfehler, danach ist der Rückstand zu Bewertung 13 voraussichtlich aufgeholt. Weitere Layout-Varianten bringen nach dieser Runde kaum noch Punkte. Der Design-Schnitt steht seit zwei Bewertungen bei 6,38 und dürfte sich erst mit Fotos (Nr. 1) und einer eigenen Handy-Gestaltung (Nr. 3 bis 5) bewegen.
