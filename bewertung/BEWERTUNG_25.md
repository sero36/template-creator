# Bewertung 25: unabhängige Prüfung mit acht neuen Branchen, Titelfotos und Prompt-Änderungen (26.12.2026)

**Geprüfter Stand:** `index.html`, md5 `29a305f0cf8997439cd1b25889443a11`, Commit `4848f02d2`, während der Prüfung unverändert. Beim Schreiben des Berichts wurde `index.html` von anderer Seite geändert, dieser neuere Stand ist nicht bewertet.

**Verfahren:** Raster und Skala wie Bewertung 24 (9 = kaum Mängel, 7 = solide, 5 = durchschnittlich). Acht Branchen, die in keiner der Bewertungen 1 bis 24 vorkommen. Export mit Playwright/Chromium in 1280 und 390 px, einmal mit Fotos und einmal mit blockiertem `images.pexels.com`. Alle 8 Desktop-Seiten ganz angesehen, am Handy alle 8 Kopfbereiche und 3 Seiten ganz (Barbershop, Café, Immobilien). Bedient wurden Menü, Formulare, Admin und 35 Prompt-Wünsche, dazu Breiten von 320 bis 1280 px. Alle 45 verwendeten Fotos wurden einzeln geladen und als Übersicht angesehen.

**Die Noten sind nur begrenzt mit Bewertung 24 vergleichbar:** andere Branchen, und die Prompt-Änderung wurde diesmal bis zur Wirkung auf der Kundenseite verfolgt.

## Noten

| Template | Design | Funktion | Bedienung | Technik | Schnitt |
|---|---|---|---|---|---|
| barbershop_bold | 7 | 5 | 7 | 6 | 6,25 |
| cafe_glas | 7 | 6 | 7 | 6 | **6,50** |
| physiotherapie_klassisch | 7 | 5 | 7 | 6 | 6,25 |
| immobilienmakler_minimal | 6 | 6 | 6 | 5 | 5,75 |
| garten-landschaftsbau_glas | 5 | 6 | 6 | 6 | 5,75 |
| heilpraktiker_klassisch | 6 | 5 | 7 | 6 | 6,00 |
| blumenladen_minimal | 6 | 6 | 5 | 6 | 5,75 |
| steuerberater_bold (ohne Foto) | 6 | 5 | 7 | 7 | 6,25 |
| **Durchschnitt** | **6,25** | **5,50** | **6,50** | **6,00** | **6,06** |

**Gesamtnote 6,06** (Bewertung 24: 6,16).
- **Design steigt** von 5,63 auf 6,25. Die Fotos sind der größte sichtbare Fortschritt seit Langem.
- **Funktion fällt** von 6,38 auf 5,50. Der neue Prompt-Weg für Preise und Öffnungszeiten meldet Erfolg, obwohl er falsche oder unvollständige Daten auf die Kundenseite bringt. Vorher sagte er ehrlich „nicht verstanden“. Der jetzige Zustand ist für einen Kunden schlechter.

## Neue Mängel

### Kritisch

**N1. „Öffnungszeiten ändern“ per Prompt löscht alle anderen Tage und hebt die Terminsperre auf.**
- *Nachstellen (Barbershop):* „Ändere die Öffnungszeiten am Samstag auf 9 bis 13 Uhr“. Danach steht auf der Seite nur noch die eine Zeile „am Samstag auf 9 bis 13 Uhr“. „Di–Fr 9–18:30 Uhr“ ist weg. Am Samstag, 13.03.2027, sind jetzt Termine bis 17:00 buchbar, vorher nur bis 15:00.
- *Heilpraktiker:* „… Montag bis Donnerstag 10 bis 16 Uhr“. Angeboten werden danach 09:00 bis **17:45**. Termin um 17:45 gebucht, Bestätigung kam. Vorher war 16:30 der letzte Termin.
- *Physiotherapie:* „Öffnungszeiten am Freitag auf 8 bis 12 Uhr“ löscht Mo–Do, freitags ist bis 17:15 buchbar.
- *Lösung:* nur die genannte Zeile ersetzen, im Format „Sa|9–13 Uhr“ speichern, und in der Vorschau alt und neu nebeneinander zeigen.

**N2. Preisänderung per Prompt trifft den falschen Preis oder nur einen von zweien.**
- *Falscher Preis (Barbershop):* „Haarschnitt und Bart kostet 42 €“. Meldung: „Preis ‚Haarschnitt und Bart‘ geändert auf 42 €“. Tatsächlich kostet nun der **einfache Haarschnitt** 42 € statt 25 €. „Schnitt und Bart“ bleibt bei 38 €.
- *Widerspruch (Heilpraktiker):* „Folgetermin kostet jetzt 70 €“. Preisliste 70 €, Auswahl im Buchungsformular weiter **65,00 €**. Ebenso Barbershop: „Haarschnitt“ 29 € in der Liste, 25,00 € im Formular.
- *Lösung:* genaue Namensgleichheit vor Teiltreffern, Preisliste und Buchungsleistungen zusammen ändern, bei Unklarheit nachfragen.

### Hoch

**N3. Titelfotos laden von einem fremden Server, und die Datenschutzseite verschweigt es.** Betrifft 45 von 50 Branchen.
- Beim Öffnen geht sofort eine Anfrage an `images.pexels.com`, die IP-Adresse des Besuchers wird also übertragen. Der Datenschutz-Entwurf erwähnt weder Pexels noch einen externen Dienst. Eine Einwilligung wird nicht abgefragt.
- Bewertung 24 konnte noch „keine externen Abrufe“ bescheinigen. Das gilt nicht mehr. Die rechtliche Einordnung (DSGVO, Drittanbieter) bitte fachlich prüfen lassen.
- *Lösung:* Foto beim Export einbetten oder neben die Seite legen. Das behebt auch N4 und das Risiko, dass ein Bild bei Pexels verschwindet.

**N4. Rückfall greift nur bei einem Fehler, nicht bei langsamem oder hängendem Bild.**
- Blockiert und 404: funktioniert, die Zeichnung erscheint ohne Layoutsprung.
- Antwort bleibt aus: Nach gut 6 Sekunden zeigt der Kopf eine **leere gestreifte Fläche** ohne Bild und ohne Zeichnung.
- *Lösung:* Zeichnung zuerst zeigen, Foto erst nach dem Laden einblenden. `loading="lazy"` am Titelbild entfernen.

**N5. Preise im Sortiment lassen sich per Prompt nicht ändern.** Café, Blumenladen, Garten und Immobilien.
- „Käsekuchen kostet 5,10 €“: „habe ich auf der Seite nicht gefunden“, obwohl er dort steht. Ebenso „Rosenstrauß rot kostet 39,90 €“. „Das Reihenhaus mit Garten kostet jetzt 675.000 €“: „nicht verstanden“.
- „**Setze den Preis vom Käsekuchen auf 5,10 €**“ sucht nach einem Artikel namens „Setze den Preis vom Käsekuchen“. Genau dieser Satztyp war in Bewertung 24 Nr. 7 beanstandet und gilt laut Commit `c2e6d4975` als behoben. Er ist es nicht.

**N6. Reservierung außerhalb der Öffnungszeiten.** Café, Datum 16.03.2027, Uhrzeit **03:00**: „Danke! Ihre Anfrage A3001 ist eingegangen.“ Geöffnet ist ab 8 Uhr. Der Teil „Uhrzeit prüfen“ aus Bewertung 24 Nr. 2 ist weiter offen.

### Mittel

**N7. Dekostreifen liegen über den Fotos.** Schräge weiße Linien im Abstand von 18 px laufen über jedes Foto, am deutlichsten auf dunklen Flächen (Café, Barbershop, Heilpraktiker). Sie wirken wie ein Wasserzeichen. Ursache: `.hv::before` war für die Zeichnung gedacht. *Lösung:* bei `.hv.photo` abschalten, eine Zeile CSS.

**N8. Texte ragen am kleinen Handy aus dem Bild.**
- Heilpraktiker: „Naturheilkundliche“ ist in der Hauptüberschrift bei 320 px abgeschnitten („Naturheilkundli…“), bei 360 px knapp.
- Immobilien, 320 px: Der Preis klebt am rechten Bildschirmrand, der Rand der Seite fehlt.
- Steuerberater, 320 px: Preistext ragt 28 px hinaus.

**N9. Knöpfe und Menüpunkte mit falschem Ziel.**
- Blumenladen: Der **Hauptknopf „Strauß bestellen“** (oben, im Menü und am Schluss) führt zum Ablauf „So bekommst du deinen Strauß“ statt zum Formular.
- Barbershop: „Barbers“ führt zum Terminformular, obwohl es den Abschnitt „Die Barbers“ gibt.
- Garten: „Angebot“ führt zum Katalog, „Referenzen“ zu den Leistungen. Referenzen gibt es auf der Seite nicht.
- Physiotherapie: „Behandlungsarten“ führt zu den Vorteilen. Die Behandlungen stehen nur in der Auswahlliste des Formulars. Wird „Team“ entfernt, bleibt der Menüpunkt stehen und führt zu „Therapie, die zu Ihnen passt“.
- Immobilien: Schluss-Aufruf „Sprechen wir über Ihr Anliegen“ mit dem Knopf „Objekte ansehen“.
- `test_ziele.js` kann solche Fälle nicht finden, weil der Test für die meisten Beschriftungen nur prüft, ob es irgendein Ziel gibt.

**N10. Mehrere Fotos passen nicht oder nur halb** (Einzelheiten unten).

**N11. Weitere alltägliche Prompt-Wünsche scheitern.** Nicht verstanden: „Samstag nur noch bis 14 Uhr geöffnet“, „Montag geschlossen“, „Mach die Seite heller“, „Neue Leistung: …“, „Ändere den Namen in …“, „Ändere die E-Mail auf …“, Urlaub, sowie jeder Wunsch zum Foto („Ändere das Titelfoto“, „Entferne das Foto oben“). Von 35 Wünschen aus 8 Branchen wurden 13 angenommen, davon 6 mit falschem oder widersprüchlichem Ergebnis (N1, N2).

### Niedrig

- **N12.** Telefon „abc“ wird in allen Formularen angenommen.
- **N13.** Fehlermeldung ohne Sprung und ohne Markierung des Feldes (weiter offen aus Bewertung 24).
- **N14.** Karfreitag, 26.03.2027, ist bei Barbershop, Physiotherapie und Steuerberater buchbar (D20 weiter offen). Neujahr ist gesperrt.
- **N15.** Icons: Ortsnadel bei „Selbst gebacken“, Messer und Gabel beim Käsekuchen neben einer Torte bei der Möhrentorte, Uhr bei „Verkauf“ und „Bewertung“ (Immobilien), Herz bei „Laufende Betreuung“ (Steuer), sechsmal dieselbe Tulpe im Blumenladen, auch bei Trauerfloristik.
- **N16.** Preisformat: „465.000,00 €“ mit Cent bei Immobilien, „6,00 €“ ohne „pro m²“ am Preis beim Garten, „ab 120 € / Monat“ und „nach Beratung“ zweizeilig in Riesenschrift.
- **N17.** Garten: zwei Abschnitte „Unser Leistungskatalog“ und „Leistungskatalog“. „Gewünschter Zeitraum“ ist ein einzelnes Datum. Immobilien: „Ich möchte“ ist ein Pflichtfeld als Freitext statt Auswahl (Kauf, Miete, Bewertung).
- **N18.** Café: „Bohnen kommen aus einer kleinen Rösterei“, aber die Inhaberin „röstet gern selbst“.
- **N19.** Lücken im Desktop-Formular neben „Telefon“ (Garten), „Objekt oder Adresse“ (Immobilien), „Lieferadresse“ (Blumen).
- **N20.** Keine Meta-Beschreibung, kein Vorschaubild für geteilte Links. Mit Foto läge ein Vorschaubild jetzt nahe.

## Titelfotos im Einzelnen

**Insgesamt ein klarer Gewinn.** Mit Foto wirken Café, Barbershop und Physiotherapie deutlich glaubwürdiger als mit der Zeichnung.

| Branche | Passung | Befund |
|---|---|---|
| cafe | gut | Stimmungsvoll, passt zu Text und Farben. Am Handy wird die Untertasse abgeschnitten. |
| barbershop | gut | Passender Stuhl. Bild links, leicht gedreht, wirkt gewollt. Steckdose und Technik im Hintergrund etwas unaufgeräumt. |
| physiotherapie | mittel | Pilates-Studio mit Reformer, keine Behandlungsliege. Für Laien glaubwürdig, für Fachleute falsch. |
| immobilienmakler | gut | Modernes Haus. Kiefernwald passt eher nicht zu „Hamburg“, stört aber wenig. |
| garten-landschaftsbau | **schlecht** | Luftbild einer ostasiatisch wirkenden Anlage mit roten Pavillondächern, grell übersättigt, am Handy kaum zu entziffern. Schlechter als die Zeichnung. |
| heilpraktiker | **schlecht** | Zutaten der chinesischen Medizin. Das Angebot nennt Gespräch, Akupunktur, Ernährung und Entspannung, keine Kräutermischungen. Weckt eine falsche Erwartung. |
| blumenladen | mittel | Farbenfroh, aber viele Folien, gefärbte Blüten und ein unruhiges Bild. Text verspricht handgebundene, saisonale Sträuße. |
| steuerberater | ohne Foto | Zeichnung ist sauber und passt. Neben Foto-Branchen wirkt sie einfacher. |

**Auffällig in der Übersicht der übrigen Fotos:**
- *gebaeudereinigung:* groß lesbar „POWERFUL CLEANING ACTION“, Putzmittel im Eimer statt Dienstleistung.
- *baeckerei:* englische Schildchen, überbelichtet.
- Beide widersprechen der eigenen Regel, nach der fünf Bilder wegen fremdsprachiger Texte entfernt wurden.
- *nagelstudio:* bunte Stifte, wirkt wie ein Basteltisch. *sportverein:* leerer Rasen ohne Menschen.

**Layout:** Am Desktop sitzen alle Fotos sauber, ohne Verzerrung. Am Handy ist das Bild bei sechs der acht Templates nur 346 × 170 px groß, das kostet rund ein Viertel der Bildhöhe. Fünf Branchen ohne Foto sind Dachdecker, Taxi, Fahrschule, Steuer und Versicherung.

**Größe:** im Schnitt 165 KB, Ausreißer Garten 561 KB und Immobilien 401 KB (per curl). Für ein 420 px breites Bild sind 1400 px Breite zu viel. Am Handy wird dieselbe Datei geladen.

**Admin:** Foto entfernen klappt, danach erscheint die Zeichnung.

## Was funktioniert, auch gegenüber Bewertung 24

- Kein JavaScript-Fehler, kein waagerechtes Scrollen der Seite von 320 bis 1280 px.
- **Behoben:** Navigation am Tablet im Bild (Nr. 1), Datum in der Vergangenheit und negative Zahlen werden abgelehnt (Nr. 2, ohne Uhrzeit), Admin am Handy mit Karten, „Bestätigen“ und „Absagen“ direkt sichtbar (Nr. 6), Überschriften ohne Silbentrennung (Teil von Nr. 9).
- Terminbuchung im Auslieferungszustand hält Öffnungszeiten ein, auch am kürzeren Freitag und Samstag. Ein 45-Minuten-Termin sperrt auch den folgenden halbstündigen Platz.
- Prompt: Telefonnummer, Adresse, Überschrift, Farbe und das Entfernen eines Bausteins funktionieren.
- Falsche PIN wird abgelehnt.

## Empfohlene Reihenfolge

1. **N1 und N2 sofort.** Bis dahin besser „nicht verstanden“ melden als falsch ändern. Dazu Tests, die danach die Kundenseite und die buchbaren Zeiten prüfen, nicht nur die Meldung.
2. **N3 und N4 gemeinsam** lösen: Fotos beim Export in passender Größe einbetten oder mitliefern.
3. **N7** (eine Zeile), **N9** (Blumenladen zuerst) und **N8**.
4. **N5, N6**, dann Fotos für Garten, Heilpraktiker, Gebäudereinigung und Bäckerei tauschen.

**Einschätzung:** Mit N1 bis N9 behoben halte ich rund 7,0 bis 7,3 für realistisch (Schätzung). Für mehr fehlen Bilder unterhalb des Titelbereichs: Sortiment, Objekte und Team bestehen weiter nur aus Icons und Initialen. Gerade bei Immobilien und Blumen verkauft das Bild.

## Nicht geprüft

Echte Geräte, Safari, Firefox, echte KI, E-Mail-Versand, Server, Social Media, Foto-Upload, Studio und Editor, die drei jeweils anderen Stile je Branche. „mm/dd/yyyy“, „Choose Files“ und die Ersatz-Serife bei „minimal“ kommen vom Prüfbrowser und wurden nicht gewertet. Der automatische Test `test_ziele.js` wurde gelesen, nicht ausgeführt.
