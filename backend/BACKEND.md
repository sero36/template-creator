# Backend – Stand, Analyse, Grenzen

Node 22, keine Abhängigkeiten, SQLite (`node:sqlite`). Start: `STUDIO_KEY=… SERVER_SECRET=… node --disable-warning=ExperimentalWarning server.mjs` (Env: PORT, DB_PATH, BASE_URL, SOCIAL_MODE=dryrun|live, GRAPH_VERSION, GRAPH_HOST, COOKIE_SECURE=1, TRUST_PROXY=1). Tests: `npm test` (19 Tests, HTTP-Ebene, Meta gemockt).

## Drei Rollen
| Rolle | Zugang | Darf |
|---|---|---|
| Besucher | keiner | Seite lesen, Buchung/Bestellung/Anfrage senden (Honeypot, Ratenbegrenzung, Einwilligung Pflicht) |
| Kunde (Admin) | Passwort → Cookie `tc_sid` (HttpOnly, SameSite=Strict) + Header `X-TC` bei Schreibzugriffen | alles an der eigenen Seite |
| Studio (wir) | `Authorization: Bearer STUDIO_KEY` | **Inhalt immer** bearbeiten (protokolliert, für den Kunden im Verlauf sichtbar); **Kundendaten nur**, solange der Kunde sie freigegeben hat (1–72 h, widerrufbar) |

Die Anforderung „wir haben immer Zugang" ist so umgesetzt, dass der Zugang zum Inhalt nie wegfällt, Personendaten Dritter (Buchungen, Anfragen, Bestellungen, Kundenfotos) aber nur mit Freigabe lesbar sind. Das ist eine Entscheidung zum Datenschutz (DSGVO, bei Gutachtern/Praxen besonders sensibel) – sie lässt sich ändern, sollte aber bewusst geschehen.

## Instagram – Analyse
- **Nur Link** (Standard): Profil-URL wird geprüft und auf der Seite angezeigt. Keine Meta-App nötig.
- **Automatisch posten (optional)**: zwei Schritte (`/media` → Status `FINISHED` → `/media_publish`). Voraussetzungen laut Meta-Doku: Instagram-Business-/Creator-Konto, **nur JPEG**, Bild unter **öffentlicher URL** (Meta ruft es ab). Das Backend prüft das vorher und meldet verständlich, warum nicht gepostet wurde.
- **Offen / nicht belegt:** Für mehrere fremde Kunden braucht die Meta-App als Tech Provider **App Review (Advanced Access)** – das ist ein Prozess bei Meta, den ich nicht ausführen kann. Das Postinglimit ist in der Doku widersprüchlich (50 vs. 100/24 h). Token-Laufzeit (~60 Tage, Verlängerung nötig) stammt aus meinem Wissen, nicht aus geprüften Quellen: **Token-Erneuerung ist noch nicht gebaut.** Die API-Version wird nicht fest eingebaut (`GRAPH_VERSION`).
- Tokens werden AES-256-GCM-verschlüsselt gespeichert (Schlüssel aus `SERVER_SECRET`) und nie ausgeliefert (getestet).
- **Ungetestet:** echter Aufruf gegen Meta. Der Ablauf ist nur gegen einen Mock geprüft (URLs, Bearer-Header, Bild-URL, Token nicht in URL/Body).

## Die „wachsende KI"
Schleife: Seite beobachten → Bedarf ableiten (`ki.mjs`: Regeln pro Branche) → dem Kunden empfehlen (`GET /api/admin/empfehlungen`: Impressum, unbeantwortete Anfragen, Instagram, Aktuelles-Bereich, Post-Pause, Datenschutz-Hinweise Gutachter/Praxis …) → Kunde entscheidet → umsetzen → messen. Lücken, die die Denkschleife beim Import findet (fehlende Module), landen in `luecken` und werden **über alle Seiten hochgezählt** (`GET /api/studio/luecken`) – das ist die Bauliste: was am häufigsten fehlt, wird als Nächstes gebaut. Neue Branchenpakete lernt die KI im Editor (`merkePaket`).
Ehrlich: Das sind heute **Regeln plus Zählung**, kein Sprachmodell. Die Ollama-Stufe (`denkenLLM`) ist ungetestet.

## Nicht gebaut / ungetestet
- Frontend spricht noch **nicht** mit dem Backend (Export nutzt weiter localStorage-Demo). Nächster Schritt.
- Kein E-Mail-Versand: Mails landen im Postausgang (`outbox`), SMTP fehlt.
- Keine Online-Zahlung, kein Impressum-/Datenschutz-Generator, kein HTTPS (Reverse-Proxy nötig), Ratenbegrenzung nur im Speicher (eine Instanz).
- Keine Lasttests, keine Penetrationstests; Sicherheitsmaßnahmen sind nur durch die 19 Tests belegt.
- Backups der SQLite-Datei sind Sache des Betriebs.

## Seite per Adresse abrufen (Studio)
Der Browser darf fremde Seiten nicht laden (CORS). Deshalb holt der **Server** die Seite: `POST /api/studio/fetch` (Studio-Schlüssel nötig). Der Editor wird vom selben Server unter **`/studio`** ausgeliefert, dort funktioniert das Feld „Seite laden“. Im Artefakt (ohne Server) bleibt nur das Einfügen des Quelltexts.
Schutz (SSRF): nur http/https, Port 80/443, keine Zugangsdaten in der Adresse, jede Zieladresse wird beim Verbinden geprüft (auch nach Weiterleitungen und gegen DNS-Rebinding), interne/Loopback/Link-Local/Cloud-Metadaten-Adressen gesperrt, max. 5 Weiterleitungen, 2 MB, 10 s, nur HTML, erkennbarer User-Agent. Kein Umgehen von Logins, Captchas oder Sperren: Seiten, die den Abruf verweigern, bleiben „Quelltext einfügen“.
Test: `ALLOW_PRIVATE_FETCH=1` erlaubt interne Ziele **nur für Tests**, nie in Betrieb setzen.
Belegt: 23 Backend-Tests (Adressprüfung, Weiterleitung, gzip, Zeichensatz, Übergröße) plus Browser-Test `test_studio_server.js`. **Nicht getestet:** Abruf echter Seiten im Internet (der Container darf keine fremden Hosts erreichen), Seiten, die nur per JavaScript Inhalte aufbauen (wir lesen nur das gelieferte HTML), Weiterleitung auf interne Adressen im echten Netz (nur die Adressprüfung ist einzeln getestet).

## Starten
`cd template-creator/backend && STUDIO_KEY=<mind. 24 Zeichen, selbst wählen> SERVER_SECRET=<mind. 32 Zeichen> node --disable-warning=ExperimentalWarning server.mjs` → im Browser `http://127.0.0.1:8787/studio` öffnen. Schlüssel nie in Dateien oder den Chat schreiben.
