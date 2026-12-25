# Bewertung 3: unabhängige Design-Prüfung (25.12.2026)

Grundlage: alle 16 PNG in `bilder/`, vollständig in Ausschnitten betrachtet. Frühere Bewertungen wurden nicht gelesen. Beurteilt ist nur Sichtbares; Klickverhalten, Menü, Buchungslogik und Ladezeit sind **ungetestet**.

## Noten (1–10; 9 = Agentur-Niveau 2026, 7 = solide, 5 = durchschnittlich)

| Template | Design | Funktionalität | Benutzerfreundlichkeit | Technik |
|---|---|---|---|---|
| elektriker_klassisch | 5 | 6 | 6 | 6 |
| friseur_glas | 6 | 7 | 6 | 6 |
| kfz-gutachter_bold | 6 | 7 | 7 | 6 |
| mietwagen_bold | 5 | 5 | 6 | 6 |
| online-shop-mode_glas | 4 | 4 | 4 | 5 |
| restaurant_minimal | 5 | 6 | 6 | 7 |
| yoga-studio_minimal | 5 | 6 | 6 | 7 |
| zahnarzt_klassisch | 6 | 7 | 7 | 6 |
| **Niedrigste Note** | **4** | **4** | **4** | **5** |

**Urteil:** Sauberes, konsistentes Grundgerüst, aber kein Agentur-Niveau. Kein Template erreicht in einem Kriterium 8. Schlusslicht in allen vier Kriterien ist der Mode-Shop.

## Mängel je Template (D = `_desktop.png`, H = `_handy.png`)

| Template | Sichtbare Mängel |
|---|---|
| elektriker_klassisch | D/H: Hero-Symbol (wohl Schraubenschlüssel) wirkt wie ein kaputtes Reagenzglas. D/H: „Dringlichkeit wählbar“ beworben, im Formular aber Freitextfeld statt Auswahl. D: Lücken rechts neben Telefon, Dringlichkeit, Wunschtermin. D/H: Leistungen (Wallbox, Smart Home) nirgends aufgelistet; keine Telefonnummer trotz Störungsfall. Braun-oranger Verlauf wirkt trüb. |
| friseur_glas | D/H: Stern-Platzhalter statt Salon- oder Frisurenbild. D/H: Kalendersymbol schwarz auf dunkel, kaum sichtbar. H: Leistungsauswahl abgeschnitten („… kurz · ...“), Dauer und Preis fehlen. D: Lücke neben Datum. D/H: mittlere Preiskarte leuchtet ohne Rahmen oder Hinweis, wirkt wie ein Fehler. Vom Glas-Effekt ist kaum etwas zu sehen. |
| kfz-gutachter_bold | D/H: eckige Karten und Hauptknöpfe neben Pillen-Zweitknopf, runden Zahlen-, Formular- und FAQ-Boxen: Stilbruch. D: nur 2 Teamkarten im 3er-Raster, rechts leer. D/H: „2 Gutachter im Team“, gezeigt werden ein Sachverständiger und eine Büroleitung. D/H: violette Zahlen kontrastarm; Kalendersymbol fast unsichtbar. |
| mietwagen_bold | D/H: fünf Fahrzeuge mit identischer Limousinen-Skizze, auch SUV und Van. D/H: Flottenkarten ohne Buchen-Knopf. D/H: Buchung ohne Datenschutz-Häkchen, Uhrzeit, Telefon und sichtbare Preissumme (evtl. erst nach Datumswahl). Widersprüche: Kombi und Transporter bepreist, aber nicht in der Flotte; „3 Klassen“ gegen 5 gezeigte; „7 Tage erreichbar“ gegen Mo–Sa. D: Rasterlücke. H: mit 6990 px längste Seite. |
| online-shop-mode_glas | D/H: **kein einziges Produktbild**; Hero zeigt ein Euro-Zeichen. D/H: keine Größen- oder Farbwahl, obwohl „Artikel und Größe in den Warenkorb“ versprochen wird. D/H: kein Warenkorb-Symbol, kein Filter. D: Warenkorb-Knöpfe auf ungleicher Höhe, 9. Rasterplatz leer. D/H: olivfarbene Zahlen (30/3/12) fast unlesbar. Widerspruch: T-Shirt „sechs Farben“ gegen „12 Farben je Basic-Teil“. D: Menüpunkt „Kontakt“, aber kein Kontaktbereich sichtbar. |
| restaurant_minimal | D/H: kein Bild von Essen oder Gastraum, Hero nur Text. D: Karteninhalt 26 px eingerückt, Überschriften und Linien nicht: Fluchten brechen. D: Schokoladenmousse allein in Zeile 3. D/H: Speisekarte nicht nach Gängen gruppiert; vegane Gerichte versprochen, keins gekennzeichnet. D: Menüpunkt „Über uns“ ohne erkennbaren Über-uns-Text. Uhrzeit frei statt Zeitfenster. |
| yoga-studio_minimal | D/H: kein Bild, sehr leer. D/H: kein Kursplan und keine Kursliste trotz „Kurse ansehen“ und Menü „Termine“; Kurse nur im Auswahlfeld. D/H: zweimal dasselbe Herz-Symbol nebeneinander. H: Auswahl schneidet den Preis ab („10,...“). H: Umbruch „Komm an. Atme / durch.“ D: untere Linien von Zeiten und Adresse versetzt; gleiche Einrückung wie Restaurant. |
| zahnarzt_klassisch | D/H: Herz statt Zahn- oder Praxismotiv, wirkt wie Kardiologie. D: 2 Teamkarten im 3er-Raster, rechts leer. D: Lücke neben Datum. D/H: „Unsere Leistungen“ führt sichtbar nur zu Vorteilen, keine Behandlungsliste. D/H: keine Telefonnummer trotz Notfall. |

## Mängel in (fast) allen Templates

| Mangel | Betroffen |
|---|---|
| Hero-Hintergrund bei x = 80 und 1200 px hart abgeschnitten | D: die 6 Templates mit Hero-Grafik (nicht restaurant, yoga) |
| Hero-Grafik nicht volle Breite, links klebend, rechts rund 65 px Versatz | H: dieselben 6 |
| Dritte Zahlenkachel allein, daneben Loch | H: elektriker, kfz-gutachter, mietwagen, online-shop, zahnarzt |
| Browser-Standardfelder („Choose Files“, „mm/dd/yyyy“), Auswahlpfeil klebt am Rand. Englisch kann am Testbrowser liegen | alle mit Formular |
| Identischer Abschluss „Bereit für den nächsten Schritt?“; gleiche Schrift und Kartenbauweise: Branchen wirken nur umgefärbt | alle 8 |
| Adresse ohne Karte, Telefon, E-Mail; Fußzeile einzeilig mit öffentlichem „Admin“-Link; große Leerabstände | alle 8 (Shop ohne Adresse) |

## Die 5 wichtigsten allgemein behebbaren Verbesserungen

| Nr. | Maßnahme | Wirkung |
|---|---|---|
| 1 | Echte, lizenzgeprüfte Branchenbilder für Hero, Produkte, Fahrzeuge, Speisen, Team statt Symbol auf Verlauf | größter Hebel; Shop, Mietwagen und Restaurant sind sonst nicht verkaufsfähig |
| 2 | Hero reparieren: Hintergrund über volle Breite, Grafik am Handy 100 % breit | behebt den auffälligsten Layoutfehler bei 6 von 8 |
| 3 | Raster anpassen: 2 Karten = 2 Spalten, Restkarten füllen oder zentrieren, 3 Zahlen am Handy in einer Reihe, Knöpfe unten ausrichten | beseitigt Löcher und ungleiche Höhen |
| 4 | Formulare vereinheitlichen: eigene deutsche Datei-, Datums- und Auswahlfelder, helle Symbole im Dunkelmodus, keine Lücken; Größe, Dringlichkeit, Zeitfenster als Auswahl; Datenschutz-Häkchen überall | Funktion und Vertrauen |
| 5 | Branchen und Varianten echt unterscheiden: Schriftpaar, Aufbau, Eckenradius, eigener Abschlusstext; Kursplan, gruppierte Speisekarte, Warenkorb; Kontaktblock mit Telefon und Karte; Textwidersprüche beheben | nimmt den Baukasten-Eindruck |
