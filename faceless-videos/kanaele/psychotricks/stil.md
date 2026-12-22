# Stil – psychotricks

Wird aus Referenzvideos des Inhabers abgeleitet (`referenzen/<nr>/analyse.md` + Kontaktbögen). Stil nachbauen heißt: Rhythmus, Aufbau, Bildsprache, Untertitel, Tempo, Ton übernehmen – **nie** Inhalte, Texte, Figuren, Logos, Musik oder Stimme der Vorlage kopieren.

## Referenzen
| Nr | Datei/Kanal der Vorlage | Was dem Inhaber daran gefällt | Analyse |
|---|---|---|---|
| 01 | `referenzen/01-spielautomat-knapp` | Du-Schmerzpunkt, Sidekick, Aufbrechen-Szene, sehr schnelle Schnitte | `referenzen/01-spielautomat-knapp/ZUSAMMENFASSUNG.md` |

## Stil „Goldener Faden“ (vom Inhaber am 22.12.2026 aus drei Mustern gewählt)
- **Erkennungszeichen:** ein einziger leuchtender Faden. Er kommt aus dem Mund einer Figur und wird zu allem, was erzählt wird: Berg, Herz, Tür, Waage, Krone. Er verwandelt sich, es gibt keine harten Schnitte.
- **Figuren:** zwei dunkle Profil-Silhouetten mit Lichtkante, links kurze Haare, rechts Dutt. Kein Gesicht, keine Mimik. „Look inside“ = Fahrt auf den großen Kopf, das Bild entsteht im Kopf.
- **Farben haben Bedeutung:** Gold = Verbindung, Rot = Fehler, Hellblau = Leere oder verlorenes Interesse. Hintergrund wechselt dazu passend zwischen Petrol, Nachtblau, Glut und Goldbraun.
- **Stimme:** Sterling, tiefer warmer Erzähler. Kurze Sätze, Pausen bis 0,55 s, keine Kraftausdrücke, keine Regie-Tags.
- **Länge / Tempo:** 50–57 s, 150 bis 165 Wörter, 28 bis 29 Bilder. Jedes Bild beginnt auf seinem Wort und ist nach höchstens 0,8 s fertig verwandelt.
- **Untertitel:** ein Wort, kursive Serifenschrift, unteres Drittel, Schlüsselwörter gold. Kein Text ganz oben oder ganz unten, sonst Text im Bild nur, wenn der Satz selbst das Motiv ist.
- **Ton:** leise eigene Geräusche (Glas, Saite, Herzschlag, tiefer Ton), keine Musik, etwa −14 LUFS.
- **Schluss:** zurück zum Hook, dann eine Frage für die Kommentare.

## Abgelehnt
- „Cracked Open“ (22.12.2026): bunter 2D-Cartoon mit aufklappendem Kopf und Wächter, dazu Frauenstimme Quinn. Inhaber: „ganz anderer Stil“, „männliche weise Erzähler Psychologen stimme“. Der Code dazu liegt nur noch im Git-Verlauf (Commit 3a47eb3).
- Nicht gewählt: Papiertheater, altes Notizbuch; Stimmen Alistair und Arthur.

## Umsetzung
`engine_faden/` (Python + Skia, 0 Credits, etwa eine Minute Rechenzeit pro Video): `faden.py` Figuren (`BERG`, `HERZ`, `tuer`, `waage` …), Silhouetten, Leuchten, Verwandlung · `szenen/pe….py` eine Funktion pro Bild, gibt den Zustand zurück (`du`, `sie`, `fig`, `bg`, `f` Farbe, `z` Kamera, `vor`/`hinten` Beiwerk) + `PLAN` + `TON` · `geraeusche.py` · `bauen.py plan | bogen | video`. Neue Folge: Skript, Stimme nach `audio/voice.mp3`, neue Szenen-Datei, Bogen ansehen, rendern, `qa_check.py`.
- Fallstrick: Figuren, die mit `von(mund(…))` am Mund hängen, müssen links unten beginnen, sonst läuft der Faden quer durch die Figur.
- Fallstrick: bewegtes Bildkorn macht die Datei dreimal so groß, deshalb steht es still.
