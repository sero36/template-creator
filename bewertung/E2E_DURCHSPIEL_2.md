# E2E-Durchspiel 2: Nachprüfung und neue Szenarien

- **Datum:** 26.12.2026 (UTC)
- **Geprüfter Stand:** `index.html`, md5 `121df30cb1c1f0f8b84d8d10bbb90aae`, Commit `3849dbe5e`. Am Ende des Tests unverändert.
- **Werkzeug:** Playwright, Chromium headless, 390 px und 1300 px. Eigene Skripte, `test_e2e_fixes.js` wurde nicht benutzt.
- **Skripte, Protokolle, Bilder:** `/tmp/claude-0/s/251313456093/scratchpad/e2e2/` (`a.js`, `b1.js` bis `b4.js`, `c.js`, `d.js`, `*.log`, `img/`). Der Ordner ist flüchtig.
- Am Projekt wurde außer diesem Bericht nichts geändert.

## Ergebnis

**Noch nicht reif für echte Kunden.** Von den 11 Fehlern aus Bericht 1 sind 6 behoben (K1, S2, S4, S7, S8, S9) und 5 nur teilweise (K2, S1, S3, S5, S6). Neu gefunden: 3 kritische und 7 schwere Fehler. Der auffälligste: **Die großen Knöpfe wie „Termin buchen“ tun auf allen 50 Branchenseiten nichts.** Es gab in keinem Lauf einen JS-Fehler.

## Teil A: Nachprüfung

| Punkt | Urteil | Beleg |
|---|---|---|
| K1 doppelte Nummern | **behoben** | Catering: A3001 gelöscht, nächste Anfrage bekam A3003. „Erledigt“ und „Löschen“ trafen die richtige Zeile. |
| K2 zweite Seite angehängt | **teilweise** | Überschrift wird geändert, es bleibt bei 13 Bausteinen. Name, Telefon und „auf Englisch“ hängen nichts mehr an, werden aber mit „Das habe ich nicht verstanden“ abgelehnt. „Erstelle eine neue Seite für meine Bäckerei“ hängt weiter eine zweite Seite an (13 → 20 Bausteine). |
| S1 Handy-Menü tot | **teilweise** | Menü öffnet, schließt und scrollt (Tierarzt, Catering, Mode-Shop). Viele Einträge haben aber kein Ziel, siehe N4. |
| S2 „Zur Website“ im Panel | **behoben** | Springt in den Reiter „Kundenwebseite“, kein Editor im Editor. |
| S3 Panel zeigt alten Stand | **teilweise** | Editor → Panel geht, auch bei Branchenwechsel mit gleichem Firmennamen. Panel → Editor geht nicht: Titel im Panel geändert, Editor und Export behalten den alten. Siehe N6. |
| S4 neue Auslieferung | **behoben** | Neuer Titel und neue Preise erscheinen, Anfragen bleiben erhalten. Nebenwirkung siehe N3 und N6. |
| S5 Umbenennen löscht Fußzeile | **teilweise** | Telefon, E-Mail, Impressum, Datenschutz und Anruf-Knopf bleiben. Admin-Kopf und Browsertitel zeigen weiter den alten Namen. |
| S6 Verlust beim Neuladen | **teilweise** | Editor-Entwurf ist wiederherstellbar, mit Titel, Stil und Farbe. Die Social-Ideen gehen verloren (N8). Der unveröffentlichte Entwurf in „Website bearbeiten“ geht weiter ohne Warnung verloren. |
| S7 Texte am Handy | **behoben** | Inspektor erscheint bei 390 px, Eingabe ändert die Seite. Er lässt sich nicht schließen, siehe Gering. |
| S8 Kopfzeile zu breit | **behoben** | 1200, 1300, 1440, 1600 px: kein seitliches Scrollen, alle Knöpfe im Bild. Bei 1024 px liegen „Studio“, Rückgängig und Wiederholen außerhalb und sind nur durch Scrollen in der Kopfzeile erreichbar. |
| S9 Größen zusammengelegt | **behoben** | S und XL sind getrennte Zeilen, „−“ trifft die richtige. Bestellung im Admin: „2× Oversize-Hemd Leinen (Gr. XL)“. |

## Teil B: Neue Fehler

### Kritisch

**N1. Alle Aufruf-Knöpfe der Kundenseiten sind tot (50 von 50 Branchen)**
1. Beliebige Vorlage exportieren, z. B. Zahnarzt.
2. „Termin buchen“ im Kopfbereich, in der Navigation oder im Abschnitt am Seitenende anklicken.
- **Ist:** nichts passiert. Die Knöpfe sind `<span class="btn1">` ohne Link und ohne Klickfunktion.
- **Umfang:** Bauweise bei allen 50 Branchen automatisch gefunden, bei 16 Branchen in beiden Breiten wirklich geklickt, jedes Mal ohne Wirkung. Mit der Tastatur sind sie ebenfalls nicht erreichbar.
- Das ist der wichtigste Weg zum Kunden. Wer nicht selbst nach unten scrollt, findet das Formular nicht.

**N2. Tagessperre sperrt nicht den ganzen Tag**
1. Friseur, Admin, Termine, 10.03.2027 (Mittwoch) sperren. Meldung: „Tag gesperrt“.
2. Auf der Seite diesen Tag wählen.
- **Ist:** 15:00, 15:45 und 16:30 bleiben frei. Buchung um 15:00 wird bestätigt („Termin T5003“).
- Beim Yoga-Studio ebenso: Vinyasa um 19:00 am gesperrten Donnerstag 11.03.2027 ist buchbar.
- **Ursache:** Zeiten mit „!“ (nur werktags) werden als „15:00!“ gespeichert und nie als belegt erkannt. Das „!“ steht auch sichtbar in der Admin-Liste. Betroffen sind Friseur und Yoga-Studio.
- **Zusätzlich:** War ein Termin schon gebucht und wird nach der Sperre abgesagt, wird seine Uhrzeit am gesperrten Tag wieder frei (geprüft: 09:00).

**N3. Neue Auslieferung ordnet Mietwagen-Buchungen dem falschen Auto zu**
1. Mietwagen: „Citi Mini“ buchen, im Admin „Bus Neu“ zur Flotte hinzufügen und buchen.
2. Im Editor die Reihenfolge der Flotte umdrehen, neu ausliefern.
- **Ist:** Die bestätigte Buchung „Citi Mini“ (117 €) steht jetzt als „Cargo Transporter“ im Admin. „Bus Neu“ ist weg, seine Buchung zeigt „(gelöscht)“.
- **Ursache:** Autos heißen nach ihrer Position (a1, a2 …), die Flotte wird bei neuer Auslieferung ersetzt.

### Schwer

**N4. 84 von 200 Menüpunkten führen nirgendwohin, weitere an die falsche Stelle**
- „Kontakt“ ist bei 45 von 50 Branchen ohne Wirkung. Dazu „Ablauf“ (11), „Leistungen“ (10), „Preise“ (5) und andere.
- Falsche Ziele, Beispiele: Mietwagen „Buchung“ und „Preise“ → „Darauf können Sie bauen“; Bäckerei „Vorbestellen“ → „Häufige Fragen“; Autowerkstatt „Termin“ → Seitenanfang, „Preise“ → „Unsere Werkstatt“; Massage „Termin“ → eine Kundenstimme.
- **Ursache:** Das Ziel wird über Textsuche geraten statt fest verknüpft. Gilt für Handy und Desktop. Vollständige Liste: `b3.log`.

**N5. Termine überschneiden sich, die Dauer wird ignoriert**
1. Friseur: „Balayage“ (180 Minuten) um 09:00 buchen.
2. Zweiter Kunde bucht am selben Tag 09:45. **Ist:** wird bestätigt.
- Betrifft jede Leistung, die länger dauert als der Abstand der Uhrzeiten. Das Studio wirbt mit „keine Doppelbuchung“. Mehrere Mitarbeiter sind nicht vorgesehen, die Überschneidung ist also nicht als gewollt erkennbar.

**N6. Neue Auslieferung löscht die Änderungen des Betreibers ohne Warnung**
1. Restaurant: Betreiber ändert im Reiter „Angebot“ einen Preis auf 99 €.
2. Studio ändert nur den Seitentitel und liefert neu aus.
- **Ist:** Der Preis steht wieder auf 7,50 €, der Verlauf enthält nur noch „Auslieferung“. Wiederherstellen ist nicht möglich.
- Das Studio merkt davon nichts, weil Änderungen aus dem Panel nie in den Editor zurückkommen.

**N7. Studio: Änderungen an einer Kundenseite lassen sich nicht beim Kunden speichern**
1. Kunde „Praxis Müller & Söhne“ anlegen, „Im Editor öffnen“, Titel ändern.
2. Im Studio denselben Kunden erneut öffnen. **Ist:** alter Titel.
- Es gibt im Editor keinen Knopf „beim Kunden speichern“. Der geänderte Stand überlebt nur als Entwurf in der Wiederherstellen-Leiste, als Export oder als JSON.

**N8. „Wiederherstellen“ verliert die Social-Media-Ideen**
1. Bäckerei laden, eine Sekunde warten, neu laden, „Wiederherstellen“, exportieren, Admin, Social Media.
- **Ist:** Statt „Brot des Tages frisch aus dem Ofen“ und sieben Hashtags stehen dort Ersatztexte aus der Seite, der einzige Hashtag ist `#Ofenfrisch`. Ohne Meldung.
- **Ursache:** Der Knopf übergibt Name, Stil, Farbe und Bausteine, aber nicht `marketing`.

**N9. Fotos verschwinden still**
- PDF, beschädigtes JPG, HEIC-Datei und Bild über 8 MB (Kfz-Gutachter): Der Kunde liest „Danke! Ihre Anfrage … ist eingegangen“, im Admin sind 0 Fotos und kein Hinweis. Bei 6 Bildern kommen 4 an, ebenfalls ohne Hinweis.
- HEIC ist das übliche iPhone-Format. Ob Safari es beim Hochladen umwandelt, war hier nicht prüfbar. Die HEIC-Datei war eine umbenannte Testdatei, abgelehnt wird schon der Dateityp.

**N10. Bestellbestätigung ist nicht zu sehen**
1. Mode-Shop, 3 Artikel, Bestellung absenden.
- **Ist:** Der Warenkorb klappt zusammen, die Meldung liegt oberhalb des Bildschirms. Bei 390 px komplett (102 px über dem oberen Rand), bei 1300 px bis auf 6 px. Der Kunde sieht einen anderen Abschnitt ohne Rückmeldung und bestellt womöglich nochmal.

### Mittel

- **N11. Gelöschte Nummer wird neu vergeben,** wenn es die höchste war: A3003 gelöscht, nächste Anfrage heißt wieder A3003. Der erste Kunde hat dieselbe Nummer in seiner Bestätigung.
- **N12. Löschen ohne Rückfrage** im Admin (Anfrage), nicht umkehrbar. War schon in Bericht 1 genannt.
- **N13. Kurse haben nur einen Platz.** Yoga: Nach einer Buchung von „Vinyasa Flow“ ist der Kurs für alle anderen gesperrt.
- **N14. Kein „Tag freigeben“.** Ein gesperrter Friseurtag ergibt 10 Zeilen, jede einzeln freizugeben. Erneutes Sperren meldet „Tag gesperrt (0 Zeitfenster)“. Auch ein Ruhetag (Montag) wird mit 10 Zeilen gesperrt.
- **N15. Rückgängig wird nicht gesichert.** Baustein löschen, rückgängig, 1,2 s warten, neu laden, wiederherstellen: 12 statt 13 Bausteine.
- **N16. Leiste bleibt nach dem Laden einer neuen Seite stehen.** Ein Klick ersetzt dann die aktuelle Seite durch den alten Entwurf. Rückgängig hilft. Außerdem gibt es nur einen Speicherplatz: Eine neue Vorlage überschreibt den alten Entwurf.
- **N17. Leiste verdeckt bei 390 px den Knopf „Bauen“,** der Text bricht auf 8 Zeilen um.
- **N18. Social: eigener Beitragstext geht beim Formatwechsel verloren.** Text eintippen, Format wechseln: Vorgabetext ist zurück. Laut Code gilt das auch beim Wechsel der Idee.
- **N19. Social: langer Firmenname ist auf Bild und Video abgeschnitten** („BÄCKEREI GRÖSSE & SÖHNE MIT EINEM ZIEML“), in allen drei Formaten.
- **N20. Speicher ist nach wenigen Fotoanfragen voll.** Bei detailreichen Testbildern lehnte die Seite nach zwei Anfragen mit je 4 Fotos (plus kleineren) weitere ab: „Speicher voll“. Bekannte Grenze ohne Server. Es waren Rauschbilder, echte Fotos sind meist kleiner.
- **N21. Fotos im Admin nur als Miniatur** (61 bis 69 px breit), Anklicken vergrößert nicht. Für Schadensfotos zu klein.
- **N22. Funktionsupdate: „An alle“ ist ohne vorherigen Test möglich,** obwohl der Text „erst an Testseiten“ verspricht. Eine Rückfrage kommt nicht. Eigene Kunden lassen sich nicht als Testseite markieren.

### Gering

- Studio, „Neuen Kunden anlegen“: Auswahl „Branche“ und „Design“ ist weiße Schrift auf hellem Feld und kaum lesbar.
- Handy-Inspektor hat keinen Schließen-Knopf. Escape und Tippen auf die Seite schließen ihn nicht, er deckt fast die halbe Höhe ab.
- Warenkorb ist nach Neuladen der Seite leer.
- Mietwagen: „1 Tage“ statt „1 Tag“.
- Kurzname aus „Büro Weber“ wird bei „Als Kunde anlegen“ zu `/b-ro-weber`, im anderen Formular wird „ü“ richtig zu „ue“.
- Zwei Kunden mit gleichem Namen werden ohne Hinweis angelegt (Kurzname wird unterschieden).
- Kundenliste und Studio-Reiter sind bei 390 px nur seitlich scrollbar.

## Was funktioniert hat

- **Layout:** Alle 50 Branchen bei 390 und 1300 px, Stile reihum: kein seitliches Scrollen, kein abgeschnittener oder herausragender Text (automatische Prüfung).
- **Formulare:** 16 neue Branchen in beiden Breiten: Autowerkstatt, Barbershop, Café, Dachdecker, Fahrschule, Fotograf, Hotel, Immobilienmakler, Juwelier, Massage, Optiker, Physiotherapie, Steuerberater, Tierarzt, Umzug, Blumenladen. Leeres Absenden wird abgelehnt, ausgefüllte Anfragen und Termine stehen im Admin.
- **Mietwagen:** Überschneidung wird abgelehnt, Anschlussbuchung, Zeitumstellung, Bestätigen, Stornieren und Umsatz stimmen. Auto mit Buchung ist nicht löschbar.
- **Shop:** Pflichtfelder, Summe, „Versendet“, „Stornieren“ und Umsatz stimmen.
- **Foto-Upload:** PNG und großes JPG kommen verkleinert an, volle Speicherung wird ehrlich gemeldet.
- **Studio:** Anlegen, Status, Neuladen, Öffnen, Entfernen mit Rückfrage, Analyse des Beispiels, neue Version, Ausrollen an Test und alle, Version 1.10 nach 1.9 richtig verglichen. HTML im Firmennamen erscheint nur als Text.
- **Social:** 6 Ideen ergeben 6 verschiedene Bilder, 3 Formate, PNG 1080 × 1350 und Video (WebM, 1,2 MB) werden gespeichert.

## Nicht prüfbar oder nicht geprüft

- **Echte KI, Mikrofon, Server, E-Mail, Zahlung, Instagram:** nicht vorhanden oder nicht angebunden.
- **Funktionsupdate:** ändert nur Versionsnummern in der lokalen Liste. Ob ein Update eine echte Kundenseite erreicht, ist nicht prüfbar, laut Studio-Text noch nicht gebaut.
- **Echte Handys, Safari, Firefox, veröffentlichtes Artefakt:** nicht getestet, ebenso echte HEIC-Fotos.
- **Klicktests:** nur 16 neue Branchen, je ein Stil. Menüziele wurden bei allen 50 im Stil Klassisch geprüft, Layout bei allen 50 in je einem Stil.
- **Mittlere und geringe Punkte aus Bericht 1** (M1 bis M20) wurden nicht nachgeprüft. Wo sie nebenbei auffielen, ist es vermerkt.

## Empfohlene Reihenfolge

1. N1 und N4 zusammen: Knöpfe und Menüpunkte fest mit Abschnitten verknüpfen (echte Links).
2. N2 und N5: beim Sperren das „!“ entfernen, Sperre je Tag statt je Uhrzeit speichern, Dauer bei der Belegung beachten.
3. N3 und N6: feste Kennungen für Autos und Angebote, Betreiberänderungen bei neuer Auslieferung erhalten oder vorher warnen.
4. N10, N9, N8, N7, danach K2-Rest und die mittleren Punkte.
