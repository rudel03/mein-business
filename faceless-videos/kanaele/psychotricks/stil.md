# Stil – psychotricks

Wird aus Referenzvideos des Inhabers abgeleitet (`referenzen/<nr>/analyse.md` + Kontaktbögen). Stil nachbauen heißt: Rhythmus, Aufbau, Bildsprache, Untertitel, Tempo, Ton übernehmen – **nie** Inhalte, Texte, Figuren, Logos, Musik oder Stimme der Vorlage kopieren.

## Referenzen
| Nr | Datei/Kanal der Vorlage | Was dem Inhaber daran gefällt | Analyse |
|---|---|---|---|
| 01 | `referenzen/01-spielautomat-knapp` | Du-Schmerzpunkt, Sidekick, Aufbrechen-Szene, sehr schnelle Schnitte | `referenzen/01-spielautomat-knapp/ZUSAMMENFASSUNG.md` |

## Stil „Cracked Open“ (seit 22.12.2026, wartet auf Freigabe des Inhabers)
Aus Referenz 01 übernommen sind Rhythmus, Du-Ansprache, der Moment des Aufbrechens und der Satz-Loop. Figuren, Welt, Farben und Texte sind eigene.
- **Erkennungszeichen:** Ein Kopf klappt auf. Drinnen arbeitet ein winziger Wächter mit Schnurrbart und zeigt, was dort gerade passiert. In jeder Folge, bis etwa Sekunde 12.
- **Länge / Tempo:** 50–57 s, etwa 165 Wörter pro Minute, Pausen auf 0,3 s gekürzt.
- **Hook:** ein Satz, den jeder kennt, sofort als Selbsttest oder mit „Stop“.
- **Schnitt:** 30 bis 32 Einstellungen, im Schnitt 1,8 s, jede beginnt auf einem Wort. Kurzer Zoom-Ruck bei jedem Schnitt, Kamera steht nie.
- **Look:** 2D, dicke dunkle Konturen, Pflaume, Koralle, Senf, Mint. Große Augen, Mimik trägt den Witz. Feste Figuren: Du im korallroten Hoodie, Crush im mintgrünen Pulli, der Wächter.
- **Untertitel:** ein Wort, unteres Drittel, Schlüsselwörter gelb. Kein Text ganz oben oder ganz unten.
- **Etiketten:** kurze Schilder im Bild, höchstens eins bis zwei pro Einstellung, Zahlen nur aus der Studie.
- **Ton:** Stimme Quinn, trocken und frech. Leise eigene Geräusche, keine Musik, −14 LUFS.
- **Schluss:** zurück zum Hook, dann eine Frage für die Kommentare.

## Umsetzung
`engine_kopf/` (Python + Skia, 0 Credits, etwa 40 s Rechenzeit pro Video): `malen.py` Figuren, Requisiten, Hintergründe · `szenen/pe….py` eine Funktion pro Einstellung + `PLAN` · `geraeusche.py` · `bauen.py plan | bogen | video`. Neue Folge: Skript, Stimme nach `audio/voice.mp3`, neue Szenen-Datei, Bogen ansehen, rendern, `qa_check.py`.
