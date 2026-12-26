# E2E-Durchspiel 3: Abläufe über mehrere Schritte

- **Datum:** 26.12.2026 (UTC)
- **Geprüfter Stand:** `index.html`, md5 `d734bf8b3c1b1998e9d06fb975b9db1f`, Commit `081f0b8c8`. Am Ende des Tests unverändert.
- **Werkzeug:** Playwright, Chromium headless, 1300 px und 390 px (Touch). Eigene Skripte, die vorhandenen Tests wurden nicht benutzt.
- **Skripte, Protokolle, Bilder:** `/tmp/claude-0/s/251313456093/scratchpad/e2e3/` (`a.js` bis `i.js`, `*.log`, `ziele.txt`, `img/`). Der Ordner ist flüchtig.
- Am Projekt wurde außer diesem Bericht nichts geändert.

## Ergebnis

**Deutlich stabiler als in Durchspiel 2, aber noch nicht reif für echte Kunden.** Gefunden: 2 kritische, 14 mittlere und 10 geringe neue Fehler. Kein JS-Fehler in allen Läufen. Einfache Abläufe (buchen, absagen, neu vergeben, löschen) funktionieren. Fehler entstehen vor allem, wenn zwei Funktionen zusammenkommen: Prompt und „Website bearbeiten“, Admin und Kundenseite gleichzeitig offen, Öffnungszeiten und Terminzeiten.

**Durchgespielte Branchen:**

| Art | Branchen |
|---|---|
| Termin | Kosmetikstudio, Nagelstudio, Friseur, Musikschule |
| Anfrage | Maler (mit Fotos), Fahrschule (ohne Fotos) |
| Shop | Buchhandlung |
| Angebotsliste | Bäckerei |
| Kurs | Yoga-Studio |
| Mietwagen | Mietwagen |

Dazu am Handy (Layout, Menü, Admin-Reiter): Bar und Hochzeitsplaner. Automatisch über alle 50 Branchen: Knopf- und Menüziele. Über 17 Terminbranchen: Uhrzeiten gegen Öffnungszeiten.

## Kritisch

**D1. Termine sind buchbar, wenn der Betrieb laut eigener Seite geschlossen ist (13 von 17 Terminbranchen)**
1. Kosmetikstudio exportieren, „Intensivpflege Gesicht“ (90 Minuten), Samstag 13.03.2027, 17:00 Uhr buchen.
- **Ist:** „Danke! Termin T5001 …“. Auf derselben Seite steht „Sa 9–14 Uhr“.
- **Beginn außerhalb der Öffnungszeit (11 Branchen):** Barbershop, Juwelier, Kosmetik, Massage, Musikschule, Nagelstudio, Optiker, Physiotherapie, Steuerberater, Tierarzt, Zahnarzt. Beispiele: Zahnarzt freitags 14 bis 16 Uhr (schließt 13 Uhr). Bei der Musikschule liegen samstags **alle** angebotenen Zeiten nach Schluss.
- **Ende nach Schluss:** zusätzlich Friseur (Balayage, 180 Minuten, um 16:30 Uhr, schließt 18 Uhr) und Heilpraktiker.
- **Ursache:** Der Terminblock hat eine Zeitliste für alle Tage. Das „!“ nimmt nur das ganze Wochenende aus, die Dauer wird nicht gegen den Ladenschluss geprüft. Beleg: `d.log`.

**D2. Mietwagen bestätigt Buchungen, die nicht gespeichert wurden**
1. Mietwagen-Seite, Browserspeicher füllen, Fahrzeug buchen.
- **Ist:** „Danke! Buchungsnummer B1006 …“. Nach dem Neuladen ist die Buchung nicht da.
- **Tritt auch ohne vollen Speicher auf:** Editor als lokale Datei öffnen, Mehr, „Live testen“, buchen. Dort ist der Speicher gesperrt, die Buchung wird trotzdem bestätigt.
- **Ursache:** `st.buchungen.push(b);save()` prüft das Ergebnis nicht. Termin, Anfrage und Bestellung prüfen es richtig.
- **Ebenso im Admin:** „Stornieren“ zeigt bei vollem Speicher „storniert“, nach dem Neuladen steht wieder „offen“.
- Der Auslöser ist selten. Die Folge wiegt schwer, weil der Kunde eine Nummer hat und der Betreiber nichts sieht.

## Mittel

### Admin: Änderungen und Verlauf

**D3. „Website bearbeiten“ macht Prompt-Änderungen still rückgängig**
1. Admin, einmal „Website bearbeiten“ öffnen, dann „Änderung per Prompt“: Überschrift auf „Neu per Prompt“, übernehmen.
2. Zurück zu „Website bearbeiten“, einen anderen Text ändern, „Veröffentlichen“.
- **Ist:** Die alte Überschrift ist wieder da, ohne Hinweis. Rettung nur über den Verlauf.
- **Ursache:** Nach einer Prompt-Übernahme wird der Entwurf (`draft`) nicht verworfen, nach Wiederherstellen und Support schon.

**D4. Prompt löscht Bausteine, obwohl das nicht gewünscht war**
- „Überschrift auf „Schnitt ohne Termin, faire Preise““ (Friseur) ändert die Überschrift **und entfernt die Preise**.
- „Entferne das Team, die Preise sollen bleiben“ entfernt die Preise und lässt das Team stehen.
- „Entferne nicht das FAQ, ändere nur die Farbe auf blau“ (Bäckerei) entfernt das FAQ.
- „Überschrift auf „Rot, warm, frisch: unsere Seite mit Farbe““ stellt zusätzlich Farbe und Farbschema um.
- **Ursache:** Wörter wie „ohne“ und „Preise“ werden auch innerhalb des neuen Textes als Befehl gelesen. Die Vorschau zeigt es an, der Nutzer muss es dort aber bemerken.

**D5. Lange Texte werden ohne Hinweis abgeschnitten**
1. „Website bearbeiten“, FAQ mit 14 Fragen (2286 Zeichen) eintragen, „Veröffentlichen“.
- **Ist:** „Veröffentlicht.“, auf der Seite stehen 8 Fragen, die letzte Antwort endet mitten im Satz. Grenze: 1200 Zeichen je Feld.

**D6. Der Reiter „Angebot“ hat kein Rückgängig**
- „Löschen“ entfernt Artikel sofort und ohne Rückfrage. „Hinzufügen“, „Löschen“ und Preisänderungen stehen nicht im Verlauf, obwohl dort „Jede Änderung wird als Version gespeichert“ steht. „Auslieferung“ wiederherstellen bringt gelöschte Artikel nicht zurück (Bäckerei: 6 statt 7).
- Ein leerer Artikelname wird angenommen, die Seite zeigt dann eine Karte ohne Titel.
- In der Flotte wird ein Fahrzeug ebenfalls ohne Rückfrage gelöscht.

**D7. Wiederherstellen bringt Farbe und Stil nicht immer zurück**
1. Studio, Startvorlage „Bäckerei“ (nicht der Katalog), exportieren. Prompt „Farbe rot“, dann „Design minimal“. Verlauf, „Auslieferung“ wiederherstellen.
- **Ist:** „Version wiederhergestellt.“, die Seite bleibt rot und minimal. Bei Katalogseiten klappt es.
- **Ursache:** Fehlt im alten Stand Farbe oder Stil, übernimmt `clean()` den aktuellen Wert.

### Buchungen

**D8. Kundenseite und Admin gleichzeitig offen: Daten überschreiben sich**
1. Editor über http, „Live testen“ und „Admin testen“ öffnen. Auf der Seite einen Termin buchen.
2. Im Admin-Fenster den Reiter wechseln: „Noch keine Termine“. Einen Tag sperren.
- **Ist:** Der Kundentermin ist endgültig weg.
- Zwei Seitenfenster können dieselbe Uhrzeit buchen, beide bekommen „T5001“, nur der zweite bleibt gespeichert. Im Shop wird eine neue Bestellung durch „Versendet“ im Admin-Fenster gelöscht und eine Preisänderung (99 €) durch eine Kundenbestellung zurückgesetzt.
- Es betrifft nur Fenster im selben Browser. Genau so führt man das Produkt aber vor.
- **Ursache:** Der Stand wird nur beim Laden gelesen und immer komplett zurückgeschrieben.

**D9. Umbenannter Kurs verliert seine Belegung**
1. Yoga: „Vinyasa Flow“ am 09.03.2027 mit 12 Personen füllen (richtig gesperrt).
2. Kurs in „Website bearbeiten“ in „Vinyasa Flow (Mittelstufe)“ umbenennen.
- **Ist:** Derselbe Kurs zeigt wieder „12 frei“, 24 Personen wären möglich. Die Belegung hängt am Namen.

**D10. Mietwagen: Auto wird vergeben, bevor es zurück ist**
1. Citi Mini 10.04. bis 12.04.2027, Rückgabe 20:00 Uhr. Zweiter Kunde: Abholung 12.04., 08:00 Uhr.
- **Ist:** Beide werden bestätigt. Uhrzeiten werden abgefragt und angezeigt, aber nicht geprüft.

**D11. Doppelklick auf „Absenden“ zeigt nach Erfolg eine Fehlermeldung**
- Fahrschule: Die Anfrage ist einmal gespeichert, der Kunde liest „Bitte „Name“ ausfüllen.“. Maler mit 4 Fotos: „Bitte den Datenschutzhinweisen zustimmen.“.
- Der Kunde hält die Anfrage für gescheitert und schickt sie vermutlich noch einmal.

### Kundenseite

**D12. Langer Firmenname schiebt den Menü-Knopf aus dem Handybild**
- Bei 390 px und „Müller & Großmann Meisterbetrieb GmbH“ (37 Zeichen) liegt „☰“ bei 404 bis 426 px. Das Menü ist nicht erreichbar, der Name ragt aus der Leiste. 32 Zeichen passen noch.
- Im Shop kommt der Warenkorb-Knopf dazu, dort liegt „☰“ mit diesem Namen noch weiter außen.
- Bei 360 px passiert es schon mit den Vorgabenamen von Buchhandlung und Versicherungsmakler. Bilder: `img/nav_37.png`, `img/m_*.png`.

**D13. Einige Hauptknöpfe führen an die falsche Stelle (N1/N4 nicht vollständig behoben)**

Alle Knöpfe reagieren jetzt. Falsche Ziele (50 Branchen × 4 Stile, `ziele.txt`):

| Branche | Knopf | landet bei |
|---|---|---|
| Online-Shop Mode | Hauptknopf „Jetzt shoppen“, „Neue Kollektion“ | „Darum bei uns“ statt Produkte |
| Buchhandlung | Hauptknopf „Bücher entdecken“ | Werbeband am Seitenende, an den Büchern vorbei |
| Buchhandlung | Navigation „Zum Bücherregal“ | „Mehr als ein Regal“ statt Bücher |
| Blumenladen | Hauptknopf „Strauß bestellen“ | „So bekommst du deinen Strauß“ statt Formular |
| Bar | Navigation „Platz sichern“ | „Was dich erwartet“ statt Reservierung |
| Sanitär | Menü „Termin“ | Notdienst-Formular statt Terminbuchung |
| Mietwagen (Kraftvoll) | „Flotte ansehen“ | „Flotte in Zahlen“ statt Fahrzeuge |
| Online-Shop Mode (Kraftvoll) | „Zum Shop“ | „Shop in Zahlen“ statt Produkte |

- **Ursache:** Das Ziel wird weiter über Wortähnlichkeit geraten.

### Editor und Studio

**D14. Kopfzeile am Desktop: „HTML exportieren“ verdeckt andere Knöpfe**
- Mit geladener Seite bei 1300 px: „Live testen“ und „Was möchtest du?“ fast ganz verdeckt, „Studio“, Rückgängig und Wiederholen nicht zu sehen. Bei 1440 px ähnlich. Bei 1600 px sind „Studio“, Rückgängig und Wiederholen verdeckt.
- Die Knöpfe sind nur durch seitliches Scrollen in der Kopfzeile erreichbar. Folge der S8-Behebung, der vorhandene Test prüft nur „Export“ und „Mehr“. Bild: `img/kopf.png`.

**D15. Automatische Sicherung verliert das meiste vom getippten Text**
1. Überschrift anklicken, langsam „Mein neuer langer Titel, der in Ruhe getippt wird“ tippen, 1,5 s warten, neu laden, „Wiederherstellen“.
- **Ist:** Es kommt „Mein neuer la“ zurück.
- **Ursache:** Gesichert wird nur einmal, 0,8 s nach dem ersten Tastendruck.

**D16. Zwei Kunden mit gleichem Namen teilen sich Adresse und Daten**
- Studio: „Weiß & Söhne“, „Salon Anna“, „Salon Anna“ anlegen, „Weiß & Söhne“ entfernen, noch einmal „Salon Anna“: zwei Kunden mit `/salon-anna-6`. „Als Kunde anlegen“ aus der Analyse vergibt den Kurznamen ohne Prüfung doppelt.
- Der Export nimmt den Kurznamen gar nicht aus der Kundenliste, sondern aus dem Seitennamen: beide „Salon Anna“ exportieren als `salon-anna`. Auf derselben Adresse sieht das Nagelstudio die Termine des Friseurs.
- Mit getrennten Domains trifft der zweite Teil nicht zu.

## Gering

- **D17.** Lokale Datei, „Live testen“: Jede Terminbuchung endet mit „Speicher voll.“. Tatsächlich ist der Speicher gesperrt. Über http klappt es.
- **D18.** Zwischen 0 und 2 Uhr deutscher Sommerzeit gilt noch der Vortag als „heute“: Nagelstudio um 00:30 Uhr am 15.07.2027 belegt den 14.07. vor, alle Zeiten sind frei. Im Winter betrifft es 0 bis 1 Uhr.
- **D19.** Tag sperren, an dem schon Termine liegen: „Tag gesperrt (ganztägig).“ ohne Hinweis auf die bestehenden Termine.
- **D20.** Karfreitag (26.03.2027) ist buchbar. Der Code kennt nur fünf feste Feiertage.
- **D21.** Mietwagen nimmt 26.305 Tage an (bis 2099, 1.551.995 €). Eine Spaßbuchung blockiert das Auto, bis sie storniert wird.
- **D22.** Mietwagen-Bestätigung: „1 Tage“. In der Preiszeile ist es behoben, in der Bestätigung nicht.
- **D23.** Studio zeigt fest „Stand 28.12. 07:00“. Das lag beim Test zwei Tage in der Zukunft.
- **D24.** Studio, „Neuen Kunden anlegen“: Firmenname und Notiz sind ungestylte weiße Felder. „Weiß & Söhne“ wird zu `/wei-soehne`, im Export richtig zu `weiss-soehne`.
- **D25.** Funktionen & Updates: Der gesperrte Knopf „An alle“ sieht aus wie ein aktiver.
- **D26.** Bäckerei und Catering schließen mit „Ein Tisch wartet auf dich“, obwohl der Knopf „Jetzt vorbestellen“ bzw. „Angebot anfragen“ heißt.

## Was funktioniert hat

- **Termin:** Dauer sperrt Folgezeiten, Absage gibt die Zeit frei, Neuvergabe klappt, alles übersteht Neuladen. Tagessperre und Freigabe ganztägig richtig.
- **Kurs:** 12 Plätze zählen richtig herunter, danach gesperrt, die Woche darauf frei, eine Absage gibt genau einen Platz frei.
- **Mietwagen:** Überschneidung und gleicher Tag abgelehnt, Storno und Neuvergabe klappen, Auto mit Buchung nicht löschbar, Flotte bleibt beim Veröffentlichen erhalten.
- **Anfrage mit Fotos:** 4 große Fotos kommen an, Löschen fragt nach, gelöschte Nummer wird nicht neu vergeben.
- **Shop:** Mengen, Summe, Bestätigung und Versand stimmen.
- **Verlauf:** Wiederherstellen von Text, Farbe und Stil bei Katalogseiten. Ein entfernter Terminblock kommt samt gespeicherten Terminen zurück.
- **Social:** Idee, Format und Bild klappen, eigener Text bleibt beim Wechsel erhalten.
- **Studio:** Anlegen, Status, Entfernen mit Rückfrage, neue Version, Testseite, „An alle“ mit Rückfrage, alles nach Neuladen noch da.
- **Handy 390 px:** 8 Branchen, alle Admin-Reiter: kein seitliches Scrollen, keine herausragenden Felder. Einzige Ausnahme ist D12.

## Nicht geprüft

- **Bekannt offen, bewusst ausgelassen:** Beispielfotos, Speichern beim Kunden (N7), echte KI, Recherche und Video.
- **Alte Punkte:** M1 bis M20 und die geringen Punkte aus Bericht 1 und 2 wurden nicht nachgeprüft. Nebenbei noch gesehen: Verlauf nur 10 Einträge (M12), Auto wird nicht vorgewählt (M15), Zusage „Bestätigung per E-Mail“ (M16), Hashtags fremder Städte (M17), keine Meldung nach Preisänderung.
- **Technik:** Server, E-Mail, Zahlung, Mikrofon, echte Handys, Safari, Firefox, veröffentlichtes Artefakt, HEIC-Fotos vom iPhone.
- **Social-Video** in dieser Runde nicht aufgenommen, „Text kopieren“ nicht geprüft.
- **Editor:** Ziehen mit der Maus, Wunsch-Assistent, JSON-Import und Support-Einspielen nicht durchgespielt.
- **Übrige Branchen:** Formulare nur bei den 10 Branchen der Tabelle bedient, fast immer im Stil Klassisch. Bei Bar und Hochzeitsplaner nur Layout und Menü.
- **D1** wurde automatisch aus den angezeigten Öffnungszeiten ermittelt. Wirklich gebucht wurde nach Schluss nur bei Kosmetikstudio und Nagelstudio.

## Empfohlene Reihenfolge

1. D2 (Speichern prüfen) und D3 (`draft` verwerfen): vermutlich je eine kleine Änderung.
2. D1: Zeiten je Wochentag und Ende der Leistung gegen den Ladenschluss prüfen.
3. D8: vor jedem Schreiben neu lesen und auf Änderungen aus anderen Fenstern reagieren.
4. D13: feste Ziele je Knopf statt Wortsuche.
5. D14, D15, D12, D4, danach der Rest.
