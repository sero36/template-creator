# Template Creator – ehrlicher Stand (27.12.)

Maßstab: unabhängige Bildbewertung (Opus-Prüfer, 8 Templates × Handy/Desktop), Ziel 9/10.

| Bewertung | Schnitt | Design |
|---|---|---|
| 14 | 7,03 | 6,38 |
| 16 | 7,22 | 6,38 |
| 18 | 7,31 | 6,38 |
| 20 | 7,31 | 6,38 |

Das Ziel ist NICHT erreicht. Design steht seit Runde 11 praktisch still. Der Prüfer sieht Fotos als größten Hebel; dafür fehlt die Freigabe einer Quelle und Lizenz (nur kostenlos, kommerziell nutzbar, ohne Konto).

## Gebaut und getestet (Playwright, 18 Testsuiten, 0 Fehler)
- 200 Branchen-Templates (50 Branchen × 4 Stile), Block-Editor, Handy-Vorschau, drei Reiter.
- Studio-Konsole (Kundenliste, Funktions-Updates nur lokal), Kunden-Admin, Wunsch-Assistent, Social-Video (Canvas, 6 s).
- Handy-Listenform für Angebote, Flotte, Vorteile, Team, Schritte, Preise; zwei Kopf-Varianten; Formulare mit Datum/Zeit-Paaren.

## Nur mit Platzhalter getestet oder nicht gebaut
- Echte KI-Recherche und KI-Prompt-Änderung: nur mit Stub getestet, nie mit echter KI.
- Sprachprompt: nicht in einem echten Browser mit Mikrofon geprüft.
- Kundenverwaltung mit Server: Backend existiert (Node, 24 Tests früher), die Artefakt-Seite erreicht es nicht (CSP). Studio-Konsole speichert nur lokal.
- KI-Videogenerierung: nicht gebaut (nur Canvas-Video).
- Instagram live, Zahlung, E-Mail-Versand, echte Geräte: nicht gebaut/geprüft.

## Werkzeuge
- `tools/desktop_vergleich.js` – Prüfsummen-Vergleich der 13 Desktop-Bilder (Basis: `bewertung/desktop_basis.json`).
- `tools/bilder.js` – Bilder je Template/Stil; Bewertungen in `bewertung/BEWERTUNG_*.md`.
