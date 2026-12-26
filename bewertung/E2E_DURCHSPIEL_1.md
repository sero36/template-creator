# E2E-Durchspiel 1: Template Creator als echter Nutzer

- **Datum:** 26.12.2026 (UTC)
- **Geprüfter Stand:** `index.html`, md5 `271250a93bee2cd6da30cb71ba044f9a`, Commit `a5a868331`. Am Ende des Tests war die Datei unverändert.
- **Werkzeug:** Playwright, Chromium headless, 1300 px und 390 px.
- **Skripte und Bilder:** `/tmp/claude-0/s/251313456093/scratchpad/e2e/` (`s1.js` bis `s6.js`, `img/`). Der Ordner ist flüchtig.
- Am Projekt wurde außer diesem Bericht nichts geändert.

## Ergebnis

**Nicht reif für echte Kunden.** Die Grundwege laufen, in keinem Lauf gab es einen JS-Fehler in der Konsole. Beim Durchspielen fallen aber 2 kritische und 9 schwere Fehler auf.

| Szenario | Ergebnis |
|---|---|
| 1 Studio, Vorlagen, Editor, Handy-Vorschau | teilweise: Laden und Bearbeiten gehen am Desktop, am Handy keine Textbearbeitung, Kopfzeile ragt aus dem Fenster |
| 2 Wunschfeld, Assistent, Rückgängig | **nicht bestanden:** einfache Textwünsche hängen eine komplette zweite Seite an |
| 3 Export, Formular, Admin | **nicht bestanden:** nach dem Löschen trifft „Löschen“ die falsche Anfrage |
| 4 Prompt, Social, Website im Admin | teilweise: Social und Website gehen, Prompt zerstört beim Umbenennen die Fußzeile |
| 5 390 px und 1300 px | **nicht bestanden:** Menü-Knopf tot, Editor bei 1300 px seitlich scrollbar |

## Fehlerliste

### Kritisch

**K1. Doppelte Anfragenummern, „Löschen“ und „Erledigt“ treffen den falschen Kunden**
1. Exportierte Seite (z. B. Kfz-Gutachter): Anfragen von ANNA (A3001) und BERT (A3002) senden.
2. `#admin`: A3001 löschen.
3. Anfrage von CARLA senden. Sie bekommt ebenfalls **A3002**.
4. Im Admin bei der obersten Zeile (CARLA) „Löschen“ klicken.
- **Ist:** BERTs Anfrage ist weg, CARLA bleibt. „Erledigt“ ändert ebenso die falsche Zeile.
- **Ursache:** Nummer = `3001 + Anzahl der Anfragen`, Aktion nimmt den ersten Treffer mit dieser Nummer.
- **Verschärfend:** Löschen fragt nicht nach und ist nicht rückgängig zu machen.
- Geprüft bei Kfz-Gutachter, Restaurant und Elektriker.

**K2. Textwünsche im Wunschfeld hängen eine komplette zweite Seite an**
1. Im Assistenten „Ich habe eine Bäckerei in Bremen und möchte Torten vorbestellen lassen“, Seite bauen.
2. Unten eingeben: „Ändere die Überschrift auf „Frische Torten aus Bremen““.
- **Ist:** Meldung „7 Bausteine hinzugefügt“. Navigation, Hero, Katalog, Formular und Footer stehen doppelt auf der Seite, die Überschrift ist unverändert.
- Ebenso bei „Ändere den Namen in Bäckerei Janssen“, „Telefonnummer auf der Seite ändern in 0421 123456“ und „schreibe die Seite auf Englisch“. Bei den letzten beiden wird auch der Seitenname zu „Entwurf“.
- **Ursache:** Enthält der Wunsch ein Branchenwort oder „Seite“, baut `ki()` eine neue Seite und hängt sie an.
- Rückgängig stellt den alten Stand her.

### Schwer

**S1. Menü-Knopf der Kundenseite ist auf dem Handy tot.** Exportierte Seite bei 390 px, „☰“ antippen: nichts passiert. Das Element ist ein `<span>` ohne Klickfunktion, die Menülinks sind ausgeblendet. Geprüft bei allen 7 exportierten Vorlagen.

**S2. „Zur Website“ im Reiter „Kunden-Admin-Panel“ lädt den Editor in den Editor.** Vorlage laden, Kunden-Admin-Panel, PIN 1234, „Zur Website“. **Ist:** Im Rahmen erscheint ein zweiter, leerer Template Creator. In der direkt ausgelieferten Seite funktioniert der Link. Vermutete Ursache: `href="#"` in einem `srcdoc`-Rahmen führt zur Adresse des Editors.

**S3. Änderungen im Editor kommen im Kunden-Admin-Panel nicht an.** Vorlage laden, Panel einmal öffnen, im Editor die Katalogliste ändern, Panel erneut öffnen: Das alte Angebot steht noch da. Nach einer Prompt-Änderung im Panel bleibt auch jeder Titel alt. Umgekehrt kennt der Editor Änderungen aus dem Panel nicht. Lädt man danach eine Zahnarzt-Vorlage mit **demselben Firmennamen**, zeigt das Panel weiter die Reiter des Restaurants. Ursache: Der gespeicherte Stand (`tc-<name>`) geht immer vor. „Neu laden“ nutzt denselben Weg.

**S4. Neue Auslieferung erreicht wiederkehrende Besucher nicht vollständig.** Seite besuchen, neue Datei mit anderem Katalog ausliefern, neu laden: Der neue Titel erscheint, das Angebot samt Preisen bleibt alt. Hat der Betreiber in seinem Browser etwas geändert, sieht er auch neue Titel nicht mehr.

**S5. „Name auf „…““ im Prompt-Reiter löscht Telefon, E-Mail, Impressum und Datenschutz.** Prompt „Name auf „Hirschen Kiel““, übernehmen. Fußzeile danach nur noch „© 2026 Hirschen Kiel“ und „Hirschen Kiel“, 0 Rechtslinks, Anruf-Knopf weg. Die Vorschau erwähnt das nicht. Der Admin-Kopf zeigt weiter den alten Namen.

**S6. Editor verliert beim Neuladen alles.** Vorlage laden, Seite neu laden: 0 Bausteine, keine Warnung, keine automatische Sicherung. Nur „Als JSON sichern“ oder ein angelegter Kunde hilft. Auch der unveröffentlichte Entwurf in „Website bearbeiten“ geht beim Neuladen ohne Warnung verloren.

**S7. Texte sind am Handy im Editor nicht bearbeitbar.** Bei 390 px einen Baustein antippen: Er wird markiert, der Inspektor ist aber ausgeblendet. Übrig bleiben Verschieben und Löschen, und das Wunschfeld kann keine Texte ändern (K2).

**S8. Kopfzeile ragt am Desktop aus dem Fenster.** Mit geladener Seite ist sie 1745 px breit. Bei 1300, 1440 und 1600 px scrollt die ganze Editorseite seitlich. Bei 1300 px liegen „Studio“, „Rückgängig“, „Wiederholen“, „HTML exportieren“ und „Mehr“ komplett außerhalb. Bei 1800 px passt es.

**S9. Shop: zwei Größen eines Artikels werden zusammengelegt.** Vorlage „Online-Shop Mode“: Hemd in S, dann in XL in den Warenkorb. **Ist:** „Gr. XL, 2 Stück“, auch in der Bestellung. Der Händler verschickt falsch.

### Mittel

- **M1. Assistent kennt die Katalogbranchen nicht.** „Ich bin Friseur und möchte Online-Termine“, „Rechtsanwältin für Familienrecht“ und eine Fahrschule: „Diese Branche kenne ich noch nicht“, Ergebnis ist eine Seite aus 4 Bausteinen. Der Katalog hat für alle drei Vorlagen. Prüft man nur die Branchennamen, erkennt der Assistent 16 von 50.
- **M2. Assistent zeigt Interna.** Bei freier Beschreibung erscheint „Noch nicht gebaut: Seite nur teilweise gelesen (kein Menü …“. Auch „asdfgh“ wird ohne Rückfrage zur Seite.
- **M3. Doppelter Katalog.** Die Bäckerei aus K2 zeigt dieselben vier Produkte zweimal, einmal als Liste und einmal als Shop.
- **M4. „füge Terminbuchung hinzu“ ergänzt auch Fahrzeugflotte und Mietwagen-Buchung,** hier auf der Bäckerei-Seite (das Wort „buchung“ gilt als Vermietung).
- **M5. Team, Galerie, Text und Footer versteht das Wunschfeld nicht,** obwohl es Bausteine für Team, Text und Footer gibt.
- **M6. Rückgängig hat Leerschritte.** Auch folgenlose Wünsche („Entferne die Preise“ ohne Preise) belegen einen Schritt, der Knopf wirkt dann defekt. Insgesamt kam man mit Rückgängig sauber bis zur leeren Seite zurück.
- **M7. Meldungen verschwinden zu früh.** Zwei Wünsche im Abstand von 3,7 s: Die zweite Meldung war nach 0,6 s weg. Der alte Zeitgeber löscht die neue Meldung.
- **M8. Prompt-Reiter setzt nur den ersten von zwei Wünschen um, ohne Hinweis.** „Entferne Team und FAQ“ entfernt nur Team, „Füge Preise und Neuigkeiten hinzu“ ergänzt nur Neuigkeiten.
- **M9. Prompt ohne Anführungszeichen übernimmt zu viel.** „Überschrift auf Willkommen im Hirschen und die Farbe auf blau“ schreibt den ganzen Satz in die Überschrift.
- **M10. Vorschau und Übernahme passen nicht zusammen.** Vorschau „Farbe rot“, Text auf „Farbe blau“ ändern, „Übernehmen“: Die Seite wird rot, im Verlauf steht „Farbe blau“.
- **M11. Übliche Prompt-Wünsche scheitern ohne KI:** Telefonnummer, Öffnungszeiten, Preis eines Gerichts, „Mach die Seite bitte heller“.
- **M12. Auslieferungsstand geht verloren.** Der Verlauf hält 10 Einträge. Nach 10 Änderungen ist „Auslieferung“ weg, obwohl der Text „jederzeit“ verspricht.
- **M13. Formulare nehmen unsinnige Angaben an.** Tischreservierung für den 01.01.2020 um 03:00 Uhr mit Telefon „abc“ wird bestätigt, ein Unfalldatum in der Zukunft ebenso.
- **M14. Warenkorb verliert Eingaben.** Name eintragen, dann „+“ klicken: Das Bestellformular ist leer.
- **M15. Mietwagen: „Anfragen“ an einem Auto wählt es im Formular nicht vor.**
- **M16. Falsche Zusage.** Termin, Buchung und Bestellung melden „Die Bestätigung folgt per E-Mail“. Laut `STAND.md` ist E-Mail-Versand nicht gebaut.
- **M17. Beispieldaten bleiben trotz eigenem Firmennamen.** Hashtags wie `#nuernberg` und die Beispieladresse sind übernommen. Fremde Beispielmarken stehen noch im Text bei Immobilienmakler, Kosmetikstudio, Nagelstudio, Online-Shop Mode und SaaS-Startup.
- **M18. Assistent übernimmt Reste der vorigen Seite.** Nach „Autowerkstatt, Glas“ hat eine neue Gutachter-Seite noch Stil, Farben und Social-Ideen der Werkstatt.
- **M19. Neue Bausteine landen unter dem Footer,** im Editor (Palette) und in „Website bearbeiten“.
- **M20. Studio-Texte am Handy abgeschnitten.** Erklärtexte enden bei 390 px mit „…“, auch der Datenschutzhinweis bei „Mit KI recherchieren“. Er ist dort nicht vollständig lesbar.

### Gering

- „Tablet“ und „Desktop“ sehen bei 1300 px gleich aus (beide 774 px breit).
- Palette: „Katalog / Angebot“ und „Aktuelles / Beiträge“ sind abgeschnitten, andere Namen schrumpfen auf sehr kleine Schrift.
- Studio, Vorlagen: „Alle Gruppen“ ist helle Schrift auf hellem Feld, kaum lesbar. Die Felder dort sind ungestylt.
- Kopfzeile zeigt ein Etikett „X“ ohne erkennbaren Sinn.
- Escape schließt den Assistenten nicht.
- Admin bei 390 px: Tabellen nur seitlich scrollbar, „Löschen“ liegt außerhalb des Bilds. Das Dateifeld in „Website bearbeiten“ ragt 19 px aus der Karte.
- Preisänderung im Reiter „Angebot“ wird gespeichert, aber ohne sofortige Meldung.
- Nach einer Terminbuchung sind Datum und Uhrzeiten leer statt wieder vorbelegt.
- Alle entfernten Bausteine veröffentlichen: Meldung „Keine gültigen Bausteine gefunden“ ist für Laien unklar.
- Formatwechsel während der Videoaufnahme bricht sie ohne Meldung ab.
- „Anrufen“ überdeckt bei 390 px Inhalt am unteren Rand.

## Was funktioniert hat

- **Szenario 1:** Zahnarzt klassisch, Mietwagen kraftvoll, Yoga klassisch und Restaurant kraftvoll laden mit Firmennamen, Handy-Vorschau ohne seitliches Scrollen. Am Desktop gehen Titeländerung, Verschieben, Löschen und Rückgängig. Eingegebenes HTML erscheint nur als Text.
- **Szenario 2:** Farbe, Hell, FAQ, Kundenstimmen, Entfernen und Verschieben klappen.
- **Szenario 3:** Pflichtfelder, Foto-Upload, falsche PIN, Anfrageliste, Terminbestätigung, Tagessperre, Mietpreis und Bestellstatus klappen. Impressum und Datenschutz öffnen sich als gekennzeichnete Entwürfe.
- **Szenario 4:** Farbe, Schema, Stil, Überschrift, Adresse und Knopftext per Prompt klappen, ebenso das Wiederherstellen. Social-Bild wird als PNG gespeichert, Video ist 6 s lang (1080 × 1920). „Website bearbeiten“ mit Bild und Veröffentlichen klappt.
- **Szenario 5:** Keine der 7 exportierten Seiten scrollt seitlich, weder bei 390 noch bei 1300 px. Keine toten Sprunglinks und keine Überlappungen im sichtbaren Seitenfluss gefunden (automatische Prüfung).

## Nicht prüfbar oder nicht geprüft

- **Echte KI:** nicht vorhanden. Prompt und Recherche liefen nur mit den festen Regeln.
- **Spracheingabe:** kein Mikrofon. Es erschien „Ich höre zu …“, ein Ergebnis war nicht prüfbar.
- **Text kopieren:** Die Testadresse ist unverschlüsselt, der Browser sperrt dort die Zwischenablage. Kein Beleg für einen Fehler.
- **Server, E-Mail, Zahlung, Instagram:** nicht getestet, laut `STAND.md` nicht angebunden.
- **Mehrere Geräte:** Ein zweiter Browser sah im Admin 0 Anfragen und die alte Seite. Das ist die bekannte Prototyp-Grenze (nur lokale Speicherung), bedeutet aber: Ohne Server erreicht keine Anfrage den Betreiber.
- **Echte Handys, Safari, Firefox und das veröffentlichte Artefakt:** nicht getestet. S2 und S3 wurden mit der lokal geöffneten Datei gefunden.
- **Vorlagen:** nur 7 von 50 Branchen exportiert und je ein Stil. Ziehen mit der Maus und Website-Import wurden nicht durchgespielt.

## Empfohlene Reihenfolge

1. K1: eindeutige Nummern (fortlaufender Zähler oder Zeitstempel), Löschen mit Nachfrage. Termine, Buchungen und Bestellungen zählen gleich, dort wird aber nur storniert statt gelöscht. Ausnahme: „Freigeben“ entfernt gesperrte Zeiten und kann so ebenfalls doppelte Terminnummern erzeugen (aus dem Code gelesen, nicht getestet).
2. K2: im Wunschfeld nie anhängen, wenn schon eine Seite da ist. Überschrift, Name und Telefon als Textänderung umsetzen.
3. S1 und S5: Handy-Menü bauen, Fußzeile beim Umbenennen erhalten.
4. S2, S3, S4: Panel-Link und Vorrang des gespeicherten Stands klären.
5. S6 bis S9, danach die mittleren Punkte.
