# Template Creator: Websites für jede Branche, mit Handy-Ansicht, Admin-Panel und denkender KI (v0.3)

Eigenständiges Projekt (nicht Teil von Football City, liegt nur vorläufig in diesem Repo). Status: **Prototyp läuft und ist getestet (Browser, Playwright); keine unabhängige Prüfung, kein echter Server.**

## Produktidee
1. **Eingabe:** Eine bestehende Website (Quelltext/URL) oder nur eine Branchenbeschreibung.
2. **KI versteht** die Seite, erkennt das Geschäft, übernimmt **Logo und Texte** und baut daraus ein modernes, mobiloptimiertes Template **mit den Funktionen, die diese Branche braucht** (Buchung, Reservierung, Warenkorb, Anfrage mit Foto, Admin).
3. **Verkauf:** Der Kunde erhält die Seite als Baukasten mit Admin-Panel: Texte ändern, **Bilder hochladen**, Bausteine verschieben/hinzufügen, Angebot/Preise pflegen, Buchungen/Anfragen/Bestellungen bearbeiten, Versionen wiederherstellen.
4. **Support-Zugang bleibt:** Wir können die Seite des Kunden jederzeit per KI bearbeiten, jede Änderung steht im Verlauf und ist zurücknehmbar.

## Architektur
- **Bausteine** (JSON-Baum, `schema/template.schema.json`): Navigation, Hero, Features, Bild, Text, Preise, Zitat, FAQ, CTA, Footer + **Funktionsmodule**: Katalog (Sortiment/Speisekarte/Produkte, optional Shop mit Warenkorb), Anfrageformular (frei konfigurierbare Felder, Foto-Upload), Öffnungszeiten, Buchungsmaske, Fahrzeug-Flotte.
- **Responsive über Container-Queries:** Desktop/Tablet/Handy-Vorschau im Editor entspricht dem Export.
- **Export:** eine HTML-Datei (Seite + Laufzeit + Admin unter `#admin`). Inhalt (Seite) und Daten (Buchungen, Anfragen, Bestellungen, Angebot) sind getrennt: Inhaltsänderungen berühren nie Kundendaten.
- **Eine Schemaprüfung für alle Änderer** (Kunde, Support, KI): unbekannte Bausteine/Felder werden verworfen, Bild-URLs nur `http(s)`/`data:image`, alle Ausgaben werden maskiert.

## Wie die KI bei neuen Branchen „denkt" (Kern der Anforderung)
Nicht Nachschlagen, sondern dieselbe Schrittfolge, die ein erfahrener Entwickler geht:
1. Was bietet das Unternehmen an? 2. Was wollen Besucher tun? 3. Was muss der Betreiber verwalten? 4. Welche Bausteine decken das ab? 5. Was fehlt (Lücken → **Modulwünsche** für uns)? 6. Prüfen, nachbessern.
- **Archetypen statt Branchenlisten:** Die Ziele (Anfrage/Angebot, Anmeldung/Reservierung, Termin, Angebot anzeigen, Shop, Zeiten, Dokumente, Konto, News, Zahlung, Karte, Vermietung) sind branchenunabhängig. Daraus leitet die Stufe 0 Bausteine und Lücken ab und schreibt ein **Denkprotokoll** (im Inspektor sichtbar).
- **Wissenspakete** (Mietwagen, Gastronomie, Bäckerei, Gutachter, Online-Shop, Handwerk, Praxis, Portfolio, SaaS) sind gespeicherte Ergebnisse dieser Denkarbeit. **„Als Branchenpaket merken"** speichert ein neu durchdachtes Paket; beim nächsten Mal wird es direkt genutzt. Fremde/gelernte Pakete werden streng geprüft, bevor sie aufgenommen werden.
- **Stufe 1 (lokales Modell, Ollama):** dieselbe Kette als vier JSON-Schritte (Analyse, Anforderungen, Bausteinwahl, Kritik) mit Schemaprüfung. **Ungetestet**, Modell `qwen2.5:7b` ist ein Platzhalter.
- **Messung statt Behauptung:** `benchmark.js` + `benchmark/branchen.json` (7 Branchen ohne Paket). Stufe 0 jetzt: **Bausteine 12 von 15 (80 %), Lücken 9 von 9**. Die Erwartungen schrieb Claude (nicht unabhängig), die Fälle sind klein. Bekannte Schwächen: Spielplan/Objekte/Pakete werden nicht als Katalog erkannt; Signale sind Stichwortmuster (z. B. „Tickets gibt es … online" wird nicht als Online-Zahlung erkannt). Beleg dafür, dass Stufe 1 (Sprachmodell) nötig ist, und Maßstab, an dem sie sich messen muss.
- Ehrlich: Eine Regel-KI denkt nicht „wie Claude". Sie ist eine nachvollziehbare Mindestbasis. Ob ein lokales Modell die Qualität erreicht, entscheidet der Benchmark (gleiche Fälle, Vergleich mit Claude-Referenz).

## Branchen im Prototyp (getestet)
Mietwagen (Buchung mit Verfügbarkeitsprüfung, Preisberechnung, Admin mit Buchungsübersicht, Flottenverwaltung, Beispielautos), Bäckerei (Sortiment, Vorbestellung), Gastronomie (Speisekarte, Reservierung), Kfz-Gutachter (Schadensmeldung mit Foto), Online-Shop (Warenkorb, Bestellung, Bestellverwaltung). Weitere über Pakete/Denkschleife.

## Support-Zugang: Ziel und Stand
- **Prototyp:** Admin → „Verlauf & Support": Stand kopieren, Änderung (Template-JSON) einspielen, Versionen mit Absender „Kunde/Support/Studio", Wiederherstellen. Im Builder: JSON laden (Stand des Kunden), mit der KI bearbeiten, zurückspielen.
- **Produktiv nötig (nicht gebaut):** Fernzugriff über einen Server: Support-Token pro Kunde, Einwilligung des Kunden, Zugriffsprotokoll, Änderungen als Patch mit Vorschau, Kunde sieht/widerruft jede Änderung.

## Grenzen, vor einem Verkauf zu klären (nichts davon ist gebaut)
- **Kein echtes Backend:** Daten liegen nur im Browser (localStorage). Mehrere Geräte/Besucher teilen keine Daten, Buchungen/Anfragen kommen nicht beim Betreiber an. Admin-PIN ist nur eine Vorschau und **nicht sicher**. Benötigt: Server, Datenbank, echte Anmeldung, E-Mail-Versand, Backups.
- **Zahlung:** nicht angebunden (Zahlungsanbieter, Konto, Kosten: Freigabe des Inhabers nötig).
- **Recht:** Impressum/Datenschutz/AGB/Widerruf müssen inhaltlich geliefert werden; Gesundheits- und Unfalldaten (Praxis, Gutachter) brauchen Auftragsverarbeitung und Verschlüsselung; Allergenkennzeichnung (Gastro/Bäckerei).
- **Fremde Inhalte:** Logo/Texte nur mit Erlaubnis des Seiteninhabers (Hinweis-Häkchen im Import). Laden von URLs aus dem Browser scheitert meist an CORS; ein Server-Abruf fehlt noch.
- **Speicher:** Bilder werden verkleinert (max. 1400 px), localStorage ist klein (~5 MB); bei Überlauf werden alte Versionen verworfen.

## Dateien
`index.html` (Editor + Export), `schema/`, `domains/mietwagen.json` (Beispielpaket), `benchmark/` + `benchmark.js`, Tests `test.js`, `test_mietwagen.js`, `test_branchen.js`, Beispielseiten in `testdaten/`, Screenshots.

## Nächste Schritte
1. Backend-Entscheidung (kostenarm, z. B. kleiner Node-Server + SQLite) mit Freigabe für Hosting/Konten; echte Anmeldung; Fernzugriff für Support.
2. Server-Abruf der Kundenseite (Seite lesen, Logo/Bilder laden), Zustimmung dokumentieren.
3. Stufe 1 praktisch testen (Ollama auf dem Lenovo), Benchmark erweitern (mehr Fälle, unabhängige Erwartungen), Katalog-Erkennung verbessern.
4. Fehlende Module nach Modulwünschen: Dokumenten-Upload, Zeitraum-Buchung für beliebige Objekte, Blog/Newsletter, Karte, Konten, Zahlung.
5. Design-Politur, Barrierefreiheit prüfen, Test auf echten Handys, unabhängige Prüfung.

## Offene Fragen
1. Name und eigenes Repository für das Projekt?
2. Wo soll gehostet werden (Kosten/Freigabe)? Dürfen wir ein kleines Backend bauen?
3. Preismodell (Einmalkauf + Support-Abo?).
4. Sprachen/Länder (nur Deutsch/DE-Recht?).

## Stand 26.12.2026 (Ergänzung zu v0.3)

Bauzustand des einen Artefakts (Datei `index.html`, drei Reiter):

- **Kundenwebseite**: Editor mit Bausteinen, Handy-Vorschau, Katalog mit 50 Branchen x 4 Designvarianten (200 Templates), Branchenfinder (lokal, Stichwortsuche), Wunsch- und Promptleiste (regelbasiert, keine KI).
- **Kunden-Admin-Panel**: exportierte Seite mit Admin (PIN-Demo), Branchenfunktionen (Buchung, Termine, Katalog/Shop mit Größenwahl, Anfragen), Änderung per Prompt, Social-Media-Tab (Text, Bild, 6-s-Video lokal), Verlauf.
- **Unser Admin-Panel**: Studio-Konsole mit Kundenverwaltung (anlegen, Status, Notiz, entfernen; lokal gespeichert), Funktionsversionen, Vorlagen-Galerie.

Qualitätsstand (unabhängige Bewertungen anhand echter Screenshots, `bewertung/`): Schnitt 6,1 von 10, niedrigste Note 5. Ziel 9/10 nicht erreicht.

Offen und nicht belegt: echte Fotos (nur eigene Vektormotive und Symbole), Anbindung Editor an Backend, echte Internetrecherche (nur über Backend, im Artefakt gesperrt), echte KI im Prompt, Instagram live, Zahlungen, Test auf echten Geräten, Mikrofon am Gerät.
