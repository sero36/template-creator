# Branchen-Spezifikation (Schema v1)

Eine Datei je Branche: `katalog/branchen/<id>.json`. Aus jeder Branche entstehen 4 Template-Varianten
(klassisch, bold, minimal, glas), insgesamt 4 × Branchenzahl Templates. Nur Inhalt schreiben, kein Code.

## Pflichtfelder
| Feld | Inhalt |
|---|---|
| `id` | a–z, 0–9, `-`; gleich Dateiname ohne `.json` |
| `name` | Branchenname, z. B. „Zahnarztpraxis“ |
| `gruppe` | eine von: Handwerk, Gesundheit, Beauty, Gastronomie, Handel, Mobilität, Dienstleistung, Bildung & Sport, Technik, Freizeit & Reisen |
| `erkennung` | Stichwörter für Branchenerkennung, klein geschrieben, mit `\|` getrennt, mindestens 6, keine Wörter unter 4 Zeichen |
| `marke` | ERFUNDENER Firmenname (keine reale Firma, keine Marke) |
| `titel`, `unter` | Hero-Überschrift (max. 70 Zeichen), Unterzeile (max. 150) |
| `links` | Menü, 3–5 Punkte mit `;` getrennt, je max. 18 Zeichen |
| `navButton` | Knopf im Menü, max. 22 Zeichen |
| `heroButtons` | genau 2 Texte, max. 26 Zeichen |
| `akzent` | genau 2 Farben `#rrggbb`: Weiß darauf mindestens Kontrast 4,5:1 und auf `#0e1117` mindestens 3:1 |
| `features` | `{titel, items}`; `items` = `Titel\|Text;…` mit 3 oder 6 Einträgen |
| `kern` | 1–3 Funktionsbausteine der Branche, siehe unten (das ist das Wichtigste: echte Branchenfunktion) |
| `zusatz` | optionale Inhalte, siehe unten |
| `adminAufgaben` | 3–6 Aufgaben, die der Betreiber im Admin-Bereich erledigt |
| `regeln` | 2–5 Geschäftsregeln, die die Funktion einhalten muss |
| `postIdeen` | 5–8 Ideen für Social-Media-Beiträge dieser Branche (Text, ohne Hashtags) |
| `hashtags` | 6–10 Hashtags ohne `#` |
| `motiv` | optional: Slug eines vorhandenen Motivs (katalog/motive), überschreibt das Gruppenmotiv |
| `bildmotive` | 3–5 Beschreibungen für Bildplätze (Alt-Texte) |
| `rechtshinweis` | 1 Satz zu branchentypischen Rechtspflichten (z. B. Heilmittelwerbegesetz, Impressum, Widerruf) |

## Funktionsbausteine in `kern` (`[typ, props]`)
- `anfrage`: `{titel, typ, felder, button}`. `felder` = `Label*\|feldtyp;…`, `*` = Pflicht, Feldtypen: `text,email,tel,date,time,number,area,datei` sowie `wahl:Option1,Option2,…` (Auswahlliste). Mindestens Name, Kontakt (E-Mail oder Telefon).
- `termin`: `{titel, button, hinweis, leistungen, tage, zeiten}`. `leistungen` = `Name\|Minuten\|Preis in €[\|Mo 09:00,Mi 09:00];…` (optionale 4. Spalte = feste Kurstage mit Uhrzeiten, dann gelten nur diese Termine) (Preis `0` = auf Anfrage), `tage` = z. B. `Mo,Di,Mi,Do,Fr`, `zeiten` = Uhrzeiten `HH:MM` mit `,` (Slots); ein angehängtes `!` (z. B. `16:30!`) gilt nur Mo–Fr. Doppelbuchungen werden automatisch verhindert.
- `katalog`: `{titel, modus, items}`. `modus` = `anzeige` oder `shop`. `items` = `Name\|Kategorie\|Preis\|Beschreibung;…` (4–8 Einträge, Preis als Zahl mit Komma, `0` = ohne Preis).
- `flotte` + `buchung`: nur für Fahrzeug-/Geräte-Vermietung (feste Beispieldaten, keine Props nötig: `{}`).

## `zusatz` (alle optional, aber 4 oder mehr ausfüllen)
`ablauf` `{titel, schritte}` (`Titel\|Text;…`, 3–5) · `team` `{titel, personen}` (`Name\|Rolle\|Satz;…`, 2–4, erfundene Namen) ·
`kennzahlen` `{titel, werte}` (`Zahl\|Beschriftung;…`, 3–4, nur plausible Beispielwerte) · `preise` `{titel, tarife}` (`Name\|Preis\|Beschreibung;…`, 3) ·
`faq` `{titel, fragen}` (`Frage\|Antwort;…`, 4–6, echte Branchenfragen) · `zitat` `{text, autor}` (erfundene Person, klar als Beispiel plausibel) ·
`oeffnung` `{titel, zeiten, adresse}` · `text` `{titel, text}` (Über uns, max. 300 Zeichen).

## Regeln für Inhalte
- Deutsch, du-/Sie-Ansprache einheitlich je Branche, konkret statt Floskeln, kein „Lorem ipsum“, keine „Platzhalter“.
- Keine realen Firmen, Marken, Personen. Keine Heilversprechen, keine Garantien, keine erfundenen Auszeichnungen/Zertifikate.
- Preise und Zahlen sind klar plausible Beispielwerte (der Betreiber ersetzt sie im Admin).
- Texte kurz halten (Handy!): Titel ≤ 40 Zeichen, Beschreibungen ≤ 110 Zeichen.
- Keine `;` und keine `\|` innerhalb eines Textes (sie sind Trennzeichen).

Prüfen: `node tools/pruefe_branche.mjs katalog/branchen/<id>.json` (muss `OK` melden).
