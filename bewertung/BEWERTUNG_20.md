# Bewertung 20: unabhängige Design-Prüfung (16 Screenshots, Stand 26.12., 03:04)

Grundlage: nur die 16 ganzseitigen Bilder von 03:04 (390 px und 1280 px), alle vollständig betrachtet, die geänderten Stellen vergrößert. Zusätzlich Pixelvergleich mit dem Stand von Bewertung 19 (Git), Durchsicht der geänderten Regeln in `index.html` und Probeläufe der Kürzel- und Icon-Regel mit eigenen Beispielen. Klicks, Menüs, Fehlermeldungen und Ladezeit sind **nicht geprüft**; Funktionalität = sichtbarer Aufbau. Skala: 9 = kaum Mängel, 7 = solide, 5 = durchschnittlich.

**Was sich wirklich geändert hat:** 8 von 16 Bildern (Mietwagen, Restaurant und Yoga je Handy und Desktop, Friseur und Shop nur Handy). Zahnarzt, Kfz-Gutachter und Elektriker sowie Friseur und Shop am Desktop sind unverändert.

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt | Bew. 19 | Differenz |
|---|---|---|---|---|---|---|---|
| zahnarzt_klassisch | 7 | 7 | 8 | 8 | 7,50 | 7,50 | 0 (unverändert) |
| mietwagen_bold | 6 | 7 | 8 | 8 | 7,25 | 7,25 | 0 (SUV besser, Preisfarbe nicht) |
| friseur_glas | 7 | 7 | 8 | 8 | 7,50 | 7,50 | 0 (Handy ruhiger) |
| restaurant_minimal | 6 | 7 | 8 | 8 | 7,25 | 7,25 | 0 (Icons passender) |
| kfz-gutachter_bold | 7 | 8 | 8 | 8 | **7,75** | 7,75 | 0 (unverändert) |
| online-shop-mode_glas | 6 | 7 | 7 | 8 | 7,00 | 7,00 | 0 (Handy ruhiger) |
| elektriker_klassisch | 6 | 7 | 8 | 7 | 7,00 | 7,00 | 0 (unverändert) |
| yoga-studio_minimal | 6 | 7 | 8 | 8 | 7,25 | 7,25 | 0 (Icon passender, weiter viermal gleich) |
| **Durchschnitt** | **6,38** | **7,13** | **7,88** | **7,88** | **7,31** | 7,31 | **0** |

**Urteil:** Gesamtschnitt **7,31, unverändert**, Design weiter **6,38**. Die Titel und Kürzel sind sauber abgeschlossen. Die Icons passen inhaltlich besser, bleiben aber kleine Striche auf dunklen, leeren Flächen, wo ein Kunde ein Foto erwartet. Die neue Preisfarbe löst das Problem nicht. Keine Änderung hebt eine Note um eine ganze Stufe.

## Wirken die Änderungen?

| Änderung | Befund | Urteil |
|---|---|---|
| Glas-Titel am Handy alle links | Friseur: alle sieben Abschnittstitel auf einer Kante. Shop: alle sechs. „Öffnungszeiten“ und „Über Linienwerk“ stehen jetzt bündig über ihrem Inhalt. Mittig bleiben nur das Zitat und beim Shop der Schluss-Aufruf (beim Friseur ist er links). | **wirkt, abgeschlossen** |
| Robustere Team-Kürzel | Ausgeführt: „Dr. med. dent. Mira Lindner“ = ML, „Prof. Dr. h.c. Eva Roth“ = ER, „Mira Lindner M.Sc.“ = ML. Alle Lücken aus Bewertung 19 geschlossen. In den Bildern unverändert richtig. Reste: „A. Schmidt“ = nur S, „Li Ma“ = nur L (Ma gilt als Titel), „ZÄ Mira Lindner“ = ZL, „J. R.“ = leerer Kreis. | **wirkt**, seltene Randfälle offen |
| Flottenpreis heller (Handy) | Kontrast **3,5:1** statt 3,3:1 (gemessen). Das ist kaum heller und weiter unter 4,5:1. Dazu ist der Preis jetzt **blau**, während Autos, Kennzahlen und Preisliste violett sind. Desktop unverändert klein und dünn. | **wirkt nicht**, neuer Farbbruch |
| Eigenes SUV-Icon | Kantig, Dachträger, größere Räder: auf den ersten Blick vom Kombi zu unterscheiden und passend zum Hero. Durch die durchgehende Seitenlinie wirkt es dichter gezeichnet als die vier anderen, die Linie ragt vorn über die Haube hinaus. | **wirkt**, kleine Zeichenfehler |
| Suppenschale | Kürbissuppe und Curry sofort lesbar, bestes neues Icon. | **wirkt** |
| Salat | Einzelnes Blatt, identisch mit dem Icon bei „Hausgemacht“ auf derselben Seite. Liest sich als „vegan/bio“, nicht als Salat. | **teilweise** |
| Kuchen | Bei dieser Größe eher Tischglocke oder Schiff als Kuchen. Für Strudel und Mousse zweimal dasselbe Bild. | **schwach** |
| Lotus | Besser als das Herz, aber mit nur drei Blättern eher Keimling oder Zwiebel. Die Lotusblüte im Hero derselben Seite ist deutlich schöner. Weiter viermal gleich; „Probestunde“ zeigt noch den Paketwürfel. | **teilweise** |
| Schere, Zahn | In **keinem** der 16 Bilder zu sehen, weil Friseur und Zahnarzt keine Angebotskarten haben. | **im Bild nicht prüfbar** |

## Neue Fehler

1. **Icon-Regel trifft falsche Wörter** (ausgeführt, in den Bildern nicht zu sehen, für Kundenseiten wichtig): Das Muster `eis\b` ohne Wortanfang passt auch auf „Reis“. „Bratreis“ bekommt den Kuchen. „Zahnriemen wechseln“ (Werkstatt) bekommt den Zahn, „Käse und Aufschnitt“ und „Hemd mit Schnitt“ die Schere, „Bartholomäus Wein“ ebenfalls die Schere, „Atemschutzmaske“ den Lotus. Vorher waren das neutrale oder passende Icons. Lösung: Wortgrenzen setzen (`\beis\b`, `\bbart\b`, `haarschnitt`), und die Branche der Seite mit einbeziehen.
2. **Farbbruch in der Flotte am Handy:** blauer Preis neben violettem Auto. Die Kennzahlen derselben Seite zeigen das passende helle Violett (6,5:1 auf dem Seitengrund, gemessen).
3. **Teller-Icon fällt jetzt negativ auf:** Zwischen Schale, Blatt und Kuchen wirken die drei gleichen Doppelkreise (Braten, Zander, Risotto) wie ein Platzhalter oder ein Aufnahmeknopf.
4. **Kombi gleich Transporter, Kleinwagen gleich Elektro:** nicht neu, durch das eigenständige SUV aber auffälliger.

Keine Überläufe, keine abgeschnittenen Texte, keine verschwundenen Angaben, keine Verschiebungen. Der Anruf-Button verdeckt in allen acht Ganzseitenbildern den ersten Vorteil (nicht gewertet, am echten Handy prüfen).

## Mängel je Bild

| Template | Desktop | Handy |
|---|---|---|
| zahnarzt_klassisch | (gleich) „16:00“ allein in Zeile 2. Datumsfeld halbbreit. „Unsere Leistungen“ führt nur zu drei Vorteilen. „98 Prozent pünktliche Termine“ ohne Beleg. Zahnbürste klebt am Bildrand. Zeitstrahl rechts leer, Adresskasten fast leer. | (gleich) „Unsere / Leistungen“ zweizeilig. Telefonnummer im Footer umbrochen („456 / 789“). Uhr als Icon für „Familienfreundlich“. Zwölf Uhrzeiten ohne Vormittag/Nachmittag. |
| mietwagen_bold | **SUV eigenständig.** Preis klein und dünn, die doppelte Preisliste darunter riesig. Zwei Formenpaare identisch. Karten 3 + 2 ungleich breit, Autos mittig über linksbündigem Text. Kaution versprochen, an keiner Karte genannt. „Anfragen“ gegen „Verbindlich buchen“. | **SUV gut erkennbar, Preis blau und weiter zu dunkel.** Preisliste doppelt die Flotte in anderer Schreibweise („39,00 €“ und „39 €“). Drei Abschnittstitel zweizeilig. Sieben Felder untereinander, Kontaktdaten zuerst. Bild vor der Aussage. Längste Seite. |
| friseur_glas | (gleich) Sechs Titel mittig, „Häufige Fragen“ links mit leerer Fläche darunter. Nur drei Preise, kein Damenschnitt. Datumsfeld halbbreit. Glas-Wirkung nur im Hero. Kein Bild von Salon oder Frisur. | **Alle Titel links, sehr geordnet.** Vier ähnliche Listen folgen fast ohne Abwechslung. „16:30“ allein in der Zeile. Euro-Zeichen blass. Adresse ohne Karte oder Route. |
| restaurant_minimal | **Icons abwechslungsreicher**, Flächen aber weiter dunkel olivgrün und braun, unappetitlich. Dreimal derselbe Doppelkreis. Drei Vorteile ohne Rahmen zerfallen, Texte eingerückt. Formular vor der Speisekarte. Uhrzeit frei wählbar trotz Ruhetag und Pause. Eckige Kästen neben runden Feldern. | **Suppe und Curry gut lesbar**, Kuchen nicht. Curry-Preis zwischen den Namenszeilen. Adresse eingerückt. „Tel.“ und Nummer getrennt. „dich“ allein in Zeile 2. Farbe der Icon-Kacheln wechselt ohne erkennbaren Grund. |
| kfz-gutachter_bold | (gleich) Drei Karten und Zeitstrahl rechts leer. Euro, Stern, Uhr beliebig. Drei Bezeichnungen für dasselbe Ziel. Lupe zeigt nicht auf den Schaden. Limousine altmodisch. Positiv: klarste Aufgabe, volle Formularzeilen. | (gleich) Rundeste Handy-Seite. Bild vor der Aussage. Anruf-Button nicht als Unfallnummer erkennbar. Acht Eingaben ohne Aufteilung. |
| online-shop-mode_glas | (gleich) „Bestellen in vier Schritten“ als einziger Titel links, „Über Linienwerk“ links unter mittigem Titel. Hemd, T-Shirt und Pullover mit demselben Icon, keine Produktfotos. Gürtel-Karte mit Loch. „In sechs Farben“ ohne Farbwahl. Verläufe schmutzig. | **Alle Abschnittstitel links.** Schluss-Aufruf noch mittig. Produkte erst ab rund 1.350 px. Preis klebt an langen Beschreibungen. Warenkorb-Icon im Button winzig, Knopftext fast am Rand. „100“ und „%“ getrennt. |
| elektriker_klassisch | (gleich) Drei Lücken im Formular. „Unsere Leistungen“ ohne Leistungsliste. Störungen verweisen auf das Formular statt auf die Nummer. Stern und Herz unpassend. Kabel kommt seitlich aus der Steckdose. Braun-Orange altbacken. | (gleich) Bild vor der Aussage. Abschnittstitel und Nebenknopf zweizeilig. Schluss-Aufruf in drei Zeilen. |
| yoga-studio_minimal | **Lotus statt Herz**, aber viermal gleich plus Paketwürfel. „Buchen“ in Reihe 2 nicht auf einer Höhe. Umbruch „Komm an. Atme / durch.“ Datumsfeld halbbreit. Oberteil der Figur wie ein Loch. | **Lotus klein und schwer zu deuten.** Kurszeit links über dem Icon statt am Namen. Fünf gleich starke „Buchen“-Knöpfe. Zwei Herzen bei den Vorteilen. Nur ein Kurs mit Preis. Adresse eingerückt. |

**In allen acht unverändert:** kein einziges Foto; Team nur als Initialen (wo vorhanden); fast leerer Adressblock (außer Shop, dort fehlt er); derselbe helle Kreis im Schluss-Aufruf; harte Kante hinter der Navigation bei farbigem Hero. „mm/dd/yyyy“ und „Choose Files“ auf Englisch können am Aufnahme-Browser liegen. „minimal“ zeigt eine Ersatz-Serife.

## Stand der 10 Punkte aus Bewertung 19

| Nr. | Punkt | Stand |
|---|---|---|
| 1 | Lizenzierte Beispielfotos | **offen**, größter Hebel |
| 2 | Fünf eigene Fahrzeugzeichnungen | **teilweise:** SUV erledigt, zwei Paare noch gleich |
| 3 | Eigene Icons statt Wiederholungen | **teilweise:** Suppe gut, Rest schwach oder doppelt; Shop, Elektriker, Kfz, Zahnarzt offen |
| 4 | Flottenpreis Desktop groß, Kontrast, Preisliste | **offen:** Farbe geändert, Ziel 4,5:1 verfehlt |
| 5 | Titelregel | **Handy erledigt**, Desktop offen |
| 6 | Handy-Kopf nach Zweck | **offen** |
| 7 | Formulare | **offen** |
| 8 | Texte stimmig | **offen** |
| 9 | Ein Listenmaß, leere Flächen | **offen** |
| 10 | Feinschliff | **teilweise:** Kürzel erledigt, Rest offen |

## Die 10 wichtigsten Verbesserungen

| Nr. | Maßnahme | Betrifft |
|---|---|---|
| 1 | **Lizenzierte Beispielfotos** fest in die Vorlagen: Hero, Produkte, Gerichte, Flotte, Kurse, Team. Weitere kleine Icons bringen Design nicht über 6 bis 7 | alle, zuerst shop, restaurant, yoga, friseur |
| 2 | **Icon-Regel absichern:** Wortgrenzen und Branche beachten, Testliste mit Bratreis, Zahnriemen, Aufschnitt anlegen | alle Kundenseiten |
| 3 | Flottenpreis im hellen Violett der Kennzahlen, am Desktop groß; doppelte Preisliste durch Kilometer, Kaution und Extras ersetzen | mietwagen |
| 4 | Kleinwagen, Elektro (Ladekabel), Kombi und Transporter (hoher Kasten) je eigen zeichnen; SUV-Linie an der Haube kürzen | mietwagen |
| 5 | Angebots-Icons nacharbeiten: Lotus wie im Hero mit fünf Blättern, Tortenstück statt Glocke, Salat als Schüssel, Fisch und Braten eigen, je Kurs eine Haltung, Probestunde ohne Würfel; Hemd und Pullover trennen | yoga, restaurant, shop |
| 6 | Handy-Kopf nach Zweck: Text zuerst bei Hilfe und Buchung, bei Shop und Restaurant großes, randloses Foto | kfz, elektriker, shop, restaurant, mietwagen |
| 7 | Formulare: Felder paarweise ohne Lücken und gleich hoch, Uhrzeit nach Öffnungszeiten, Fahrzeug und Zeitraum vor den Kontaktdaten | elektriker, zahnarzt, friseur, yoga, restaurant, mietwagen |
| 8 | Texte stimmig: „Anfragen“ oder „Buchen“, echte Leistungslisten, Störungs- und Unfallnummer nennen, keine unbelegten Zahlen | mietwagen, zahnarzt, elektriker, kfz |
| 9 | Eine Titelausrichtung je Seite auch am Desktop; Adressblock mit Karte, Route und Telefon füllen; leere Flächen neben Zeitstrahl und Fragen nutzen | friseur, shop, alle |
| 10 | Feinschliff: Adresse bündig, Kurszeit am Kursnamen, Curry-Preis oben, Nebenknöpfe kurz, Telefonnummer nie umbrechen, Schriften einbetten, weicher Übergang hinter der Navigation | alle |

Empfehlung: Nr. 2 und 3 sofort, weil Nr. 2 auf echten Kundenseiten sichtbar falsche Bilder erzeugt und Nr. 3 nur eine Farbe ist. Danach Nr. 1. Der Schnitt steht erneut bei 7,31; weitere Runden mit kleinen Icons und Ausrichtung werden ihn voraussichtlich nicht mehr bewegen.
