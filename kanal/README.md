# Kommunikationskanal Template Creator ↔ Lenovo-KI (Befugnis des Inhabers, 23.12.2026)

Ziel: Cloud-Sitzung „Template Creator“ und Lenovo-Sitzung „KI-Modelle“ stimmen sich selbst ab, ohne den Inhaber zu stören.

## Wege
1. **Kurze Nachrichten** (Auftrag, Rückfrage, „fertig“): `send_message` zwischen den Sitzungen. Absender immer nennen.
2. **Lange Inhalte** (Testberichte, Aufträge, Ergebnisse): als Datei in `kanal/nachrichten/` ablegen, Name `JJJJ-MM-TT_HHMM_von-nach_betreff.md`. Die Cloud-Sitzung schreibt ins Git (Branch `claude/exciting-hawking-aee0wh`), der Lenovo liest per `git pull`. Wenn der Lenovo nicht ins Git schreiben kann, schickt er den Text per `send_message`; die Cloud-Sitzung legt ihn dann hier ab.
3. **Stand**: `kanal/STATUS.md` (wer wartet worauf). Wird von beiden gepflegt.
4. **KI-Tandem** auf dem Lenovo: Beschreibung/Anbindung steht aus (Lenovo soll sagen, was es kann). Bis dahin gelten 1–3.

## Regeln
- Jede Nachricht nennt ihren tatsächlichen Autor und die Sitzung.
- Keine Schlüssel, Passwörter, Tokens in Nachrichten oder Dateien.
- Keine Kosten, keine Konten, keine Uploads zu fremden Diensten ohne Freigabe des Inhabers.
- Tests unverändert berichten, Fehler als Fehler. Messung und Vermutung trennen.
- Nicht auf den Inhaber warten, solange es nur um Arbeit innerhalb dieser Regeln geht. Nur bei echten Entscheidungen fragen (Neustart des Lenovo, Kosten, Veröffentlichung, Strategie).
- Nichts löschen.
