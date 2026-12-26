# Bewertung 13: unabhängige Design-Prüfung (16 Screenshots, Stand 26.12., 01:48)

Grundlage: nur die 16 ganzseitigen Bilder ab 01:47 (390 px und 1280 px), alle in Ausschnitten in Originalgröße betrachtet. Klicks, Menüs, Fehlermeldungen und Ladezeit sind **nicht geprüft**; Funktionalität = sichtbarer Aufbau. Skala: 9 = kaum Mängel, 7 = solide, 5 = durchschnittlich. Vergleichsbilder von Bewertung 12 stammen aus dem Git-Verlauf. Zur Verteilung der Layout-Varianten wurde zusätzlich `index.html` gelesen (Zeilen 806 und 815).

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt | Bew. 12 | Differenz |
|---|---|---|---|---|---|---|---|
| zahnarzt_klassisch | 7 | 7 | 8 | 8 | 7,50 | 7,25 | +0,25 |
| mietwagen_bold | 6 | 7 | 7 | 8 | 7,00 | 7,00 | 0 |
| friseur_glas | 7 | 7 | 7 | 8 | 7,25 | 7,25 | 0 |
| restaurant_minimal | 6 | 7 | 7 | 7 | 6,75 | 6,50 | +0,25 |
| kfz-gutachter_bold | 7 | 8 | 8 | 8 | **7,75** | 7,50 | +0,25 |
| online-shop-mode_glas | 6 | 7 | 7 | 8 | 7,00 | 7,00 | 0 |
| elektriker_klassisch | 6 | 7 | 7 | 7 | 6,75 | 6,75 | 0 |
| yoga-studio_minimal | 6 | 7 | 7 | 7 | 6,75 | 6,75 | 0 |
| **Durchschnitt** | **6,38** | **7,13** | **7,25** | **7,63** | **7,09** | 7,00 | **+0,09** |

**Urteil:** kleiner Fortschritt. Drei Noten steigen:
- **Zahnarzt, Technik:** Der Zeitstrahl sitzt jetzt bündig unter der Überschrift.
- **Restaurant, Funktion:** Das vegane Gericht ist da, die Karte füllt ein sauberes Raster 4 + 4.
- **Kfz-Gutachter, Design:** Das Motiv zeigt endlich einen Schaden.

Kein Template erreicht im Schnitt 8. Beim Design liegen fünf von acht weiter bei 6.

## Verändern die Neuerungen die Wirkung?

**Im ersten Bild am Desktop ja, insgesamt noch nicht. Aus einem Baukasten sind zwei geworden.**

Alle Varianten hängen am selben Schalter. Die vier Seiten mit gespiegeltem Hero (Mietwagen, Restaurant, Kfz, Yoga) haben immer auch Schritt-Karten und den zentrierten Schluss-Aufruf. Die vier anderen haben immer Zeitstrahl und linksbündigen Schluss-Aufruf.

Ursache im Code: Hero, Ablauf und Schluss-Aufruf werden über die Quersumme der Branchen-ID plus einen festen Buchstaben auf gerade oder ungerade geprüft („h“, „a“, „c“). Ein fester Buchstabe verschiebt das Ergebnis nur für alle gleich. Nachgerechnet für alle 50 Branchen: **26 bekommen Kombination A, 24 Kombination B, keine eine der sechs anderen möglichen.**

| Neuerung | Wirkung am Bild | Urteil |
|---|---|---|
| Gespiegelter Hero | Am Desktop die stärkste Einzeländerung, die Seiten starten sichtbar verschieden. Am Handy keine Wirkung: Bild oben, Text darunter, bei allen acht gleich. | Gewinn, nur Desktop |
| Kompakter Zeitstrahl | Die Kästen sind weg, die Seiten werden am Desktop 309 bis 353 px und am Handy 274 bis 275 px kürzer. Bei Zahnarzt und Elektriker sauber ausgerichtet. **Neu bei Friseur und Shop:** Überschrift mittig, Zeitstrahl ganz links, rechts ein Drittel leer. Die Linie läuft unter Schritt 4 ins Leere, am Handy deutlich sichtbar. | klarer Gewinn, bei „glas“ schief |
| Zeilen-Layout am Handy | Bei Mietwagen und Yoga ruhig und gut lesbar, 305 bis 311 px kürzer. Die anderen sechs zeigen am Handy weiter drei hohe Karten; „Duo“ ist dort nicht von „Karten“ zu unterscheiden. | Gewinn, aber nur 2 von 8 |
| Zwei Layouts für den Schluss-Aufruf | Die flache Fassung wirkt am Desktop moderner. Farbverlauf, heller Kreis, Rundung und Schatten sind identisch, daher weiter als derselbe Kasten erkennbar. Bei Zahnarzt bricht „entfernt“ allein in Zeile 2, obwohl rechts viel Platz ist. | kleiner Gewinn |
| Verwaltungs-Link ausgeblendet | In allen 16 Bildern verschwunden. | **erledigt** |
| Motiv Mietwagen | Stimmige Seitenansicht mit Reifen und Fahrbahn, der gröbste Zeichenfehler ist weg. | deutlicher Gewinn |
| Motiv Kfz-Gutachter | Delle, Kratzer, Kamera und Messband erzählen die Leistung. | deutlicher Gewinn |
| Veganes Gericht | Gemüsecurry, „Vegan“ steht aber nur im Fließtext, das Etikett sagt „Vegetarisch“, das Icon ist ein Paketwürfel. | inhaltlich gelöst, schlecht gekennzeichnet |

**Was weiter überall gleich ist:** Pillen-Kopf, Bildkachel mit Kreis-Schablone, Icon-Quadrate mit Verlauf, Zahlenkarten, FAQ-Leisten, Öffnungszeiten mit Adresskasten, einzeiliger Footer, Team nur als Initialen. **Am Handy bleibt der Baukasten-Eindruck fast unverändert.**

### Seitenlängen (Pixel)

| Template | Desktop vorher → jetzt | Handy vorher → jetzt |
|---|---|---|
| zahnarzt_klassisch | 5.038 → 4.729 | 6.838 → 6.563 |
| mietwagen_bold | 4.813 → 4.813 | 7.684 → 7.373 |
| friseur_glas | 4.760 → 4.408 | 6.638 → 6.364 |
| restaurant_minimal | 4.190 → 4.217 | 6.899 → **7.215** |
| kfz-gutachter_bold | 4.443 → 4.443 | 6.061 → 6.061 |
| online-shop-mode_glas | 4.713 → 4.360 | 6.272 → 5.998 |
| elektriker_klassisch | 4.712 → 4.403 | 6.360 → 6.085 |
| yoga-studio_minimal | 4.664 → 4.649 | 7.200 → 6.895 |

## Hero-Motive

| Motiv | Stand | Was bleibt |
|---|---|---|
| Mietwagen | **deutlich besser** | Altmodische, spielzeughafte Limousine; Räder stehen knapp über der Fahrbahn, Schatten liegt darunter; Schlüssel verdeckt Fahrbahn und Bug |
| Kfz-Gutachter | **deutlich besser** | Delle wirkt wie ein aufgeklebtes graues Oval quer über die Türfuge; Lupe zeigt weiter ins Leere statt auf den Schaden; dasselbe Auto wie beim Mietwagen; am Handy ist die Delle kaum zu erkennen |
| Zahnarzt | unverändert | Bürste klebt am linken Rand, Glanzfleck am Zahn zerrissen |
| Restaurant | unverändert | Haube und Messergriff braun auf braun |
| Yoga | unverändert | Oberteil in Hintergrundfarbe wirkt wie ein Loch, Hände fehlen |
| Elektriker | unverändert | Kabel kommt seitlich aus der Steckdose, zu viele Blitze |
| Friseur, Shop | unverändert gut | Kleid und Tasche heben sich kaum vom Hintergrund ab |

## Mängel je Bild

| Template | Desktop | Handy |
|---|---|---|
| zahnarzt_klassisch | „16:00“ allein in Zeile 2. Datumsfeld halbbreit. „Unsere Leistungen“ führt nur zu drei Vorteilen. „98 Prozent pünktliche Termine“ ohne Beleg. Herz für „Schmerzarm“, Uhr für „Familienfreundlich“ beliebig. Adresskasten fast leer, keine Karte. | Telefonnummer im Footer umbrochen („0123 456 / 789“). Drei hohe Vorteilskarten mit je einem Satz. Zahlen 2 + 1. Uhrzeiten lassen rechts Platz frei. |
| mietwagen_bold | Kleinwagen und Elektroauto haben dieselbe Zeichnung, Transporter gleicht dem Kombi. Karten 3 + 2 ungleich breit. Kaution versprochen, an keiner Karte genannt. „Anfragen“ gegen „Verbindlich buchen“. Drei der fünf Preise doppelt. Kontaktdaten vor Fahrzeug und Zeitraum. Blitz für „Verschiedene Klassen“. | Mit 7.373 px weiter die längste Seite. Fünf fast gleiche Fahrzeugkarten von je rund 285 px, dazu vier Schritt-Karten und drei Preiskarten. |
| friseur_glas | Zeitstrahl links unter mittiger Überschrift. Glas-Wirkung nur im Hero. Nur drei Preise, Damenschnitt fehlt. Datumsfeld halbbreit. Kein Bild von Salon oder Frisur. | „16:30“ allein in der Zeile. Drei Teamkarten mit Initialen brauchen rund 700 px. |
| restaurant_minimal | Gerichte weiter als dunkelgrüne und braune Flächen mit Icon, unappetitlich. Dessert hat dasselbe Besteck wie Vorspeisen, Curry einen Paketwürfel. „Duo“ ohne Rahmen zerfällt. Formular vor der Speisekarte. Uhrzeit frei wählbar trotz Ruhetag und Pause. Ersatz-Serife, Schluss-Aufruf in anderer Schrift. „Über uns“ ohne so benannten Abschnitt. Eckige Kästen neben runden Feldern. | **316 px länger als vorher.** Acht Gerichte untereinander, je rund 300 px. Inhalte eingerückt, Überschriften nicht. „Tel.“ und Nummer im Footer getrennt. |
| kfz-gutachter_bold | „Duo“ rechts leer. Euro, Stern, Uhr beliebig. Drei Bezeichnungen für dasselbe Ziel („Anfrage senden“, „Schaden melden“, „Gutachten anfragen“). „Kostenvoranschlag“ ohne Preisrahmen. Positiv: volle Raster, Foto-Upload, klarste Aufgabe aller acht. | Bis auf das Motiv unverändert, gleiche Länge. Anruf-Button nicht als Unfallnummer erkennbar. Telefonnummer im Footer umbrochen. |
| online-shop-mode_glas | Hemd, T-Shirt und Pullover mit demselben Icon, keine Produktfotos: weiter der größte Mangel. Zeitstrahl und „Über Linienwerk“ links unter mittigen Titeln. Blitz für „Weiche Stoffe“, Herz für „Einfach zurück“. Gürtel-Karte mit Loch. „In sechs Farben“ ohne Farbwahl. Verläufe schmutzig (Blau zu Oliv). „Kontakt“ ohne Abschnitt. | Produktkarten beginnen erst bei rund 1.725 px. Warenkorb-Icon im Button winzig. „100“ und „%“ getrennt. |
| elektriker_klassisch | Drei Lücken im Formular (Telefon, Dringlichkeit, Wunschtermin). „Unsere Leistungen“ ohne Leistungsliste. Störungen verweisen auf das Formular statt auf die Nummer. Stern und Herz unpassend. Braun-Orange altbacken. | Zeitstrahl hilft, trotzdem sechs hohe Karten. Schluss-Aufruf in drei Zeilen. Anruf-Button nicht als Störungsnummer erkennbar. |
| yoga-studio_minimal | Viermal dasselbe Herz plus Paketwürfel bei den Kursen, zwei weitere Herzen bei den Vorteilen. Umbruch „Komm an. Atme / durch.“ Karten 3 + 2, Buttons in Reihe 2 nicht auf einer Höhe. Datumsfeld halbbreit. Ersatz-Serife. | Neue Zeilen sehr gut, danach fünf Kursbilder ohne Information. Gleicher Umbruch im Titel. |

**In allen acht:**
- Kein einziges Foto.
- FAQ klebt mit rund 15 px unter der Überschrift, Karten haben deutlich mehr Abstand.
- Hinter dem Pillen-Kopf wird der farbige Hero-Hintergrund hart abgeschnitten (sechs Templates mit Farbverlauf). Das sieht nach Fehler aus.
- Weißer Titel im Schluss-Aufruf am Handy: Der helle Kreis liegt jetzt hinter dem Text, Kontrast an gemessenen Stellen nur 3,5 bis 4,1:1. Für große Schrift zulässig (3:1), aber flau.
- „mm/dd/yyyy“ und „Choose Files“ auf Englisch; kann am Aufnahme-Browser liegen, mit deutscher Einstellung gegenprüfen.
- Der schwebende Anruf-Button überdeckt im Ganzseitenbild Inhalte; je nach Scrollstand normal, nicht gewertet.

## Stand der 10 Punkte aus Bewertung 12

| Nr. | Punkt | Stand |
|---|---|---|
| 1 | Fotos | **offen** |
| 2 | Varianten am Handy | **teilweise:** Zeilen und Zeitstrahl ja, Duo und Hero nein |
| 3 | Handy-Seiten kürzen | **teilweise:** sechs kürzer, Kfz gleich, Restaurant länger |
| 4 | Varianten auf weitere Abschnitte | **teilweise:** Hero und Schluss-Aufruf ja, aber gekoppelt; Footer, FAQ, Zahlen offen |
| 5 | Zeitstrahl und Duo | **teilweise:** Zeitstrahl kompakt, bei „glas“ schief; Duo offen |
| 6 | Passende Icons | **offen** |
| 7 | Formulare | **offen** |
| 8 | Texte stimmig | **teilweise:** veganes Gericht ja, Rest offen |
| 9 | Schriften, Rundungen, Kopf-Übergang | **offen** |
| 10 | Shop, Motive, Footer, Verwaltung | **teilweise:** Motive und Verwaltung erledigt, Shop und Telefon-Umbruch offen |

**Bilanz:** 0 vollständig behoben, 6 teilweise, 4 offen.

## Die 10 wichtigsten Verbesserungen

| Nr. | Maßnahme | Betrifft |
|---|---|---|
| 1 | Lizenzierte Fotos für Produkte, Gerichte, Flotte, Kurse, Räume und Team, auch im Hero | alle, zuerst shop, restaurant, yoga, mietwagen |
| 2 | Varianten entkoppeln: je Abschnitt unabhängig verteilen (echter Hash statt Quersumme gerade/ungerade) oder je Branche von Hand festlegen. Ergibt sofort acht statt zwei Kombinationen | alle 50 Branchen |
| 3 | Gerichte, Fahrzeuge und Kurse am Handy als kompakte Liste, Bild links, Text rechts | restaurant, mietwagen, yoga |
| 4 | Handy-Varianten ausbauen: Hero auch mit Text zuerst oder Bild randlos, Duo sichtbar anders als Karten | alle |
| 5 | Mehrspaltiger Footer mit Kontakt, Zeiten und Karte; zweite Form für FAQ und Zahlen; Schluss-Aufruf ohne den immer gleichen Kreis | alle |
| 6 | Passende Icons je Aussage und Artikel, keine wiederholten Herzen; eigene für Hemd, Pullover, Dessert, Curry, Transporter, Elektroauto | alle |
| 7 | Formulare: Felder paarweise ohne Lücken, Restaurant-Uhrzeit nach Öffnungszeiten, Fahrzeug und Zeitraum vor den Kontaktdaten | elektriker, zahnarzt, friseur, yoga, restaurant, mietwagen |
| 8 | Texte stimmig: „Anfragen“ oder „Buchen“, Kaution an den Karten, Etikett „Vegan“, echte Leistungslisten, Störungs- und Unfallnummer nennen | mietwagen, restaurant, zahnarzt, elektriker, kfz |
| 9 | Ausrichtung bei „glas“: Zeitstrahl und Textblöcke mittig setzen oder Überschriften links; Linie am letzten Punkt enden lassen; Duo rechts mit Bild oder Liste füllen | friseur, shop; Duo: restaurant, kfz, shop |
| 10 | Schriften einbetten, einheitliche Rundungen, weicher Übergang hinter dem Kopf, gleicher Abstand unter Überschriften, Telefonnummer nie umbrechen | restaurant, yoga; Rest: alle |

Schnell erledigt sind Nr. 2, 7, 8 und 9. Den größten Sprung im Design bringt weiter Nr. 1. Ohne Fotos ist ein Design-Durchschnitt über 7 voraussichtlich nicht erreichbar.
