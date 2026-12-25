# Unabhängige Design-Bewertung 1 (nur nach Screenshots, 25.12.2026)

Geprüft: 16 Ganzseiten-Bilder in `bilder/`, Code nicht gelesen. Skala 1–10 (9 = Agenturniveau 2026, 7 = solide, 5 = Durchschnitt).
**Ungetestet:** Absenden, Menü, Terminauswahl, Warenkorb, Fehlermeldungen, Animationen. „Funktionalität“ bewertet nur den sichtbaren Aufbau.

## Noten
| Template (Variante) | Design | Funktionalität | Benutzerfreundlichkeit | Technik |
|---|---|---|---|---|
| elektriker (klassisch) | 5 | 6 | 6 | 5 |
| friseur (glas) | 5 | 7 | 6 | 5 |
| kfz-gutachter (bold) | 4 | 7 | 6 | 4 |
| mietwagen (bold) | 4 | 5 | 6 | 4 |
| online-shop-mode (glas) | 4 | 4 | 5 | 4 |
| restaurant (minimal) | 5 | 5 | 6 | 4 |
| yoga-studio (minimal) | 6 | 7 | 7 | 6 |
| zahnarzt (klassisch) | 6 | 7 | 7 | 5 |
| **Niedrigste Note** | **4** | **4** | **5** | **4** |

**Urteil:** Kein Template erreicht 7 in allen Kriterien, keines erreicht 9. Sauberes Grundgerüst, aber bildlos und austauschbar.

## Mängel in mehreren Templates
| Mangel | Wo sichtbar |
|---|---|
| Kein einziges Foto, kein Logo; Team nur als Initialen, „01/02/03“ statt Icons | alle 16 Bilder |
| Überschrift klebt an den Karten (Schritte und Zahlen), sonst ca. 40 px Abstand | alle außer restaurant und yoga, Handy + Desktop |
| „Admin“ als blauer Standardlink im Kundenfooter; auf dunklem Grund praktisch unlesbar | alle; unlesbar bei friseur, kfz, mietwagen, shop |
| Harte Kante: Kopfleiste liegt als einfarbiger Streifen über dem Hero-Verlauf | klassisch, glas, bold; Handy + Desktop |
| Formular ohne Karte, linksbündig, rechts ca. ein Viertel der Inhaltsbreite leer | alle `_desktop` mit Formular |
| Zahlenblock 2+1, rechts unten Loch | `_handy` von elektriker, kfz, mietwagen, shop, zahnarzt |
| Kalendersymbol schwarz auf Dunkel, kaum sichtbar | friseur, kfz, mietwagen |
| Browser-Standardelemente: „Choose Files“, „mm/dd/yyyy“ (Sprache evtl. nur vom Testbrowser) | Upload: elektriker, kfz; Datum: alle außer shop |
| Gleicher Schlussblock „Bereit für den nächsten Schritt?“ und fast gleiches Raster | alle |
| Adresse ohne Karte/Route; im Kontaktblock weder Telefon noch E-Mail | alle außer shop; shop zeigt gar keine Kontaktdaten |

## Zusätzliche Mängel je Template
| Template | Konkrete Mängel (Datei) |
|---|---|
| elektriker | Dringlichkeit als Freitext statt Auswahl; einzelne Halbfelder lassen Lücken (`elektriker_klassisch_desktop`); keine Notrufnummer; braun-oranger Verlauf wirkt schmutzig |
| friseur | Preis in der Leistungsauswahl abgeschnitten, endet bei „45 Min.“ (`friseur_glas_handy`); Glas-Effekt kaum erkennbar, nur graue Karten |
| kfz-gutachter | Hero auf drei Achsen: Titel, Text und Knöpfe versetzt (`_desktop`), Knöpfe mittig unter linksbündigem Text (`_handy`); eckige und runde Formen gemischt; Zahlen dunkelviolett auf Dunkel; 2 Teamkarten + Lücke |
| mietwagen | Gleicher Hero-Fehler; fünfmal dasselbe Auto-Symbol, auch für SUV und Van; Flottenkarten ohne Buchen-Knopf; Kombi/Transporter bepreist, aber nicht in der Flotte; Kaution versprochen, nirgends beziffert; keine Datenschutz-Checkbox wie bei den anderen |
| online-shop-mode | Mode ohne Produktbild; keine Größen-/Farbwahl; kein Warenkorb-Symbol; Knöpfe auf verschiedener Höhe (`_desktop`); Kleid ohne Beschreibung; Zahlen oliv auf Dunkel fast unlesbar; Verlauf Türkis–Orange wird schlammig |
| restaurant | Inhalt defekt: Apfelstrudel mit Kategorie „D“, ohne Text und Preis (`_desktop`, `_handy`); Personenzahl als leeres Textfeld, Uhrzeit frei statt Zeitfenster; Speisekarte erst nach dem Formular |
| yoga-studio | Trennlinien-Karten eingerückt, fluchten nicht mit Überschriften; kein Kursplan trotz „Kurse ansehen“; „Komm an. Atme / durch.“ bricht schlecht (`_handy`); viel leeres Weiß |
| zahnarzt | 2 Teamkarten + Lücke (`_desktop`); Bleaching ohne Begründung hervorgehoben; Notfall nur „nach Absprache“, keine Nummer |

## Die 5 wichtigsten allgemeinen Verbesserungen
1. **Bildsystem:** Pflicht-Bildplätze für Hero, Katalog und Team, mit lizenzierten Beispielbildern, festen Seitenverhältnissen und gutem Ersatzbild; Icons statt Nummern. Größter Hebel.
2. **Einheitliche Layoutregeln:** gleicher Abstand Überschrift–Inhalt in jedem Abschnitt, eine Achse im Hero, eine Radius-Regel je Variante, Kopfleiste ohne harten Streifen, etwas weniger Leerraum zwischen Abschnitten.
3. **Formulare neu fassen:** Formular in Karte, zweite Spalte mit Kontakt/Zeiten/Ablauf; Auswahl statt Freitext; eigene deutsche Upload- und Datumsfelder; Pflichtfelder überall gleich markiert; Datenschutzhinweis überall gleich.
4. **Raster und Inhalte absichern:** Lücken bei 2, 3 oder 5 Elementen schließen, Knöpfe unten ausrichten, unvollständige Datensätze vor der Ausgabe abfangen, Katalogkarten mit direkter Aktion.
5. **Kontrast, Kontakt, Eigenständigkeit:** Kontrast automatisch prüfen (Zahlen, Symbole, Links), „Admin“ aus dem Kundenfooter nehmen, Telefon/Route sichtbar und am Handy als feste Leiste; Varianten mit eigener Schrift, eigenem Aufbau und eigenem Schlusstext.

**Freigabe:** nein. Zuerst Punkte 1–4, danach neue Screenshots und zusätzlich ein Klicktest.
