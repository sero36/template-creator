# Unabhängige Design-Bewertung 2 (25.12.2026)

Grundlage: nur die 16 Screenshots in `bilder/`. Code und frühere Bewertung nicht gelesen. Klickverhalten, Menü, Absenden, Ladezeit: **ungetestet**.
Skala 1–10 (9 = Agentur-Niveau 2026, 7 = solide, 5 = durchschnittlich).

## Noten
| Template | Design | Funktionalität | Benutzerfreundlichkeit | Technische Qualität |
|---|---|---|---|---|
| elektriker_klassisch | 6 | 6 | 6 | 6 |
| friseur_glas | 6 | 7 | 6 | 7 |
| kfz-gutachter_bold | 5 | 7 | 6 | 5 |
| mietwagen_bold | 5 | 6 | 6 | 5 |
| online-shop-mode_glas | 4 | 4 | 5 | 6 |
| restaurant_minimal | 5 | 5 | 6 | 4 |
| yoga-studio_minimal | 5 | 7 | 7 | 7 |
| zahnarzt_klassisch | 6 | 7 | 7 | 7 |
| **Niedrigste Note** | **4** | **4** | **5** | **4** |

**Urteil:** Sauberes Grundgerüst, aber kein Agentur-Niveau. Kein Template erreicht irgendwo 8. Alle wirken wie dieselbe Seite in anderer Farbe.

## Mängel je Template
| Datei | Sichtbare Mängel |
|---|---|
| elektriker_klassisch_desktop | „Dringlichkeit (normal oder dringend)“ ist ein Freitextfeld statt Auswahl; Telefon und Dringlichkeit mit leerer rechter Hälfte; Menüpunkt „Leistungen“, aber kein echter Leistungskatalog; trüber Braunverlauf |
| elektriker_klassisch_handy | Formularfelder laufen rechts über den Innenabstand (links ca. 17 px, rechts ca. 10 px); 3. Kennzahl allein mit Lücke daneben |
| friseur_glas_desktop | Kalendersymbol schwarz auf dunkel, fast unsichtbar; keine Mitarbeiterwahl trotz Teamvorstellung; harte Kante unter der Kopfleiste (y ≈ 75) |
| friseur_glas_handy | Preis in der Leistungsauswahl abgeschnitten („Föhnen kurz · …“); Kalendersymbol unsichtbar |
| kfz-gutachter_bold_desktop | Hero-Hintergrund endet links und rechts mit harter Kante (x ≈ 90 und 1190); Zierkreis ohne Aussage, Überschrift stößt an ihn; eckiger neben rundem Knopf; 2 Teamkarten im 3er-Raster, rechts leer; violette Kennzahlen kontrastarm |
| kfz-gutachter_bold_handy | Formularfelder rechts über dem Innenabstand (wie Elektriker); 3. Kennzahl allein; Kalendersymbol unsichtbar |
| mietwagen_bold_desktop | Gleiche harte Hero-Kanten und Zierkreis; fünfmal dieselbe Autozeichnung für Kleinwagen, SUV und Van; Flottenkarten ohne Buchen-Knopf; Kombi und Transporter haben Preise, fehlen aber in der Flotte; „7 Tage erreichbar“ gegen Öffnung nur Mo–Sa |
| mietwagen_bold_handy | Längste Seite (6824 px), Formular erst nach rund 3100 px; „Verbindlich buchen“ ohne sichtbaren Gesamtpreis, Datenschutz-Häkchen oder Uhrzeit; Leerraum über dem Knopf |
| online-shop-mode_glas_desktop | Modeshop **ohne ein einziges Produktbild**; keine Größen- oder Farbwahl, kein Warenkorb-Symbol, kein Filter; Knöpfe nicht auf einer Höhe; Midi-Kleid ohne Beschreibung; „sechs Farben“ gegen „12 Farben je Basic-Teil“ |
| online-shop-mode_glas_handy | Kennzahlen dunkeloliv auf dunkelgrau, kaum lesbar; Produkte sind reine Textkarten; Petrol-Orange-Verlauf wird in der Mitte schlammig |
| restaurant_minimal_desktop | **Datenfehler:** Apfelstrudel zeigt Kategorie „D“, Beschreibung und Preis fehlen; Reservierung steht vor der Speisekarte; Hero leer und ohne Bild; Karteninhalt eingerückt, Linien und Überschriften nicht |
| restaurant_minimal_handy | Gleicher Fehler „D / Apfelstrudel“; Kategorie an jedem Gericht wiederholt statt gruppiert; Personenzahl als leeres Feld ohne Auswahl |
| yoga-studio_minimal_desktop | Dasselbe Herz-Symbol zweimal nebeneinander; „Kurse ansehen“, aber kein Kursplan; sehr leer, keine Atmosphäre; Einrückung wie Restaurant |
| yoga-studio_minimal_handy | Preis in der Auswahl abgeschnitten („10,…“); Preise ohne Buchen-Knopf |
| zahnarzt_klassisch_desktop | 2 Teamkarten im 3er-Raster, rechts leer; Datumsfeld halbbreit mit Lücke; Bleaching ohne Begründung hervorgehoben |
| zahnarzt_klassisch_handy | 3. Kennzahl allein; Schatten der Bleaching-Karte fällt in die nächste Karte; Notfall nur „nach Absprache“, ohne Telefonnummer |

**In allen 8:** keine Fotos; keine Telefonnummer oder E-Mail-Adresse bei Kontakt; „Admin“-Link öffentlich im Fuß; gleicher Schlussblock „Bereit für den nächsten Schritt?“; auf dem Handy kein sichtbarer Buchungsknopf in der Kopfleiste; Kontrollkästchen klein (ca. 13 px).
**Einschränkung:** „mm/dd/yyyy“ und „Choose Files“ kommen vermutlich von der englischen Browsersprache der Aufnahme. Auf Deutsch gegenprüfen.

## Die 5 wichtigsten allgemeinen Verbesserungen
| Nr. | Maßnahme | Wirkung |
|---|---|---|
| 1 | Bildsystem: Hero-, Karten-, Produkt- und Teambilder mit festem Seitenverhältnis und hochwertigem Ersatzmotiv je Eintrag | Größter Hebel für Design; Shop und Flotte erst damit glaubwürdig |
| 2 | Varianten wirklich unterscheiden: eigene Hero-Aufbauten, Schriftpaare, Abschnittsformen, Hintergrundwechsel; bei „bold“ Hero volle Breite und einheitliche Eckenradien | Beendet den Eindruck „eine Seite, acht Farben“ |
| 3 | Inhaltsprüfung beim Erzeugen: Pflichtfelder (Kategorie, Text, Preis), Widersprüche, doppelte Symbole, Menüziele | Verhindert Fehler wie „D / Apfelstrudel“ |
| 4 | Formulare: Auswahl statt Freitext, eigener Datei- und Datumswähler auf Deutsch, Symbole im dunklen Modus hell, Preis und Zusammenfassung vor dem Absenden, gleichmäßiger Innenabstand auf dem Handy, größere Kästchen | Funktionalität und Bedienung |
| 5 | Raster und Führung: verwaiste Karten zentrieren oder strecken, Knöpfe unten ausrichten, Kontrast ≥ 4,5:1, weniger Leerraum auf dem Handy, fester Buchungs- und Anrufknopf, Aktionsknopf auf Preis- und Katalogkarten | Technik und Abschlussrate |
