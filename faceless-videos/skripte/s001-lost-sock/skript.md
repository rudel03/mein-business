# s001 „Lost Sock“ (42,5 s, Pilot Surreal-Kino)
**❌ v1 (alles unten) vom Inhaber abgelehnt, 26.12.2026:** nicht scharf genug, bewegt sich nicht wie ein Cartoon. Geschichte und Text bleiben.
**🆕 v2, Stilprobe (20 s, 3 Szenen) wartet auf Freigabe:** `v2/prompts.json` + Stimm-Pläne `v2/p_*.json`. Clips (MiniMax H3): Auftakt `2a9e416e-5c1a-4d31-89f4-226170b9c1d7`, Sockenland `372302a7-126b-4e6d-9907-2686271e1a1e`, Rückkehr `3635a2e3-c247-4639-acd0-b72acca8f81c`. Nach Freigabe fehlen: Fall durch die Trommel, Dorf, Veranda, Familie, Abschied, Schluss-Socke (Gary vorher als v2-Figur).

| Zeit | Bild | Text |
|---|---|---|
| 0,0 | Waschsalon, Dex steckt kopfüber in der Maschine | ODETTE: You climbed in there… for one sock? · DEX: It's my good sock. |
| 5–8,7 | wird eingesogen, fällt durch die Trommel | – |
| 8,8 | landet im Sockenland, blaue Socke auf dem Kopf | DEX: Huh. So this is where they all go. |
| 13,9 | als Riese im Sockendorf, zeigt seinen Fuß | DEX: Excuse me. Have you seen this guy? |
| 18,1 | Veranda, Gary mit Frau und Kindern | DEX: Gary? · GARY: Oh no. Dex. I have a family now. · KID: Daddy? Is that the foot? |
| 28,2 | Träne, Gary umarmt den Finger | DEX: You look happy, Gary. · GARY: Go home, big man. |
| 33,0 | zurück im Waschsalon | ODETTE: So? Did you find it? · DEX: He's got kids now. |
| 38,2 | die übrige Socke öffnet die Augen | LINKS: You told me… he was dead. |

## Post (Entwurf)
- **Titel:** He Went Into the Washing Machine for One Sock
- **Beschreibung:** Dex just wanted his good sock back. Which sock did you never see again? · Made with AI. #shorts #surreal #aifilm
- KI-Label an, keine Musik, kein Aufruf im Video. Die Frage auch als angepinnten Kommentar.

## Prüfung
Alle 15 Sätze in der fertigen Datei von Whisper richtig erkannt · −14,1 LUFS · keine Schwarzbilder, keine stummen Lücken · `shorts_check.py`: zwei Hinweise (längste Einstellung 6,2 s; Sekunde 3–10 bis 3,0 s statt 2,5 s). Bewusst so, weil die Vorlage von langen, trockenen Pausen lebt.

## Neu erzeugen
`prompts.json` (alle Higgsfield-Aufträge) → Clips laden → `stimmtausch.py` mit `plan_*.json` aus diesem Ordner → `ecken_fuellen.py` für das Dorf → `schnitt.py`.

| Teil | Higgsfield-Job | Plan |
|---|---|---|
| Dex / Odette / Waschsalon / Sockenland / Garys Familie | 8f9b3856-59d2-4980-9954-eb722dcb0884 / 15b02cbb-2ab7-489e-80fc-03846ae2006b / 3c688d98-27c5-478f-9280-d2b0c8dcba03 / d601acb5-2d66-409f-ad66-21639ad94338 / dccbb456-5c9b-4468-841d-43a9c54c61ed | – |
| a1 Waschsalon + Trommel | 45b89c37-1007-4507-93f6-8f47496a6930 | plan_a |
| a4 Landung | d5f40be7-087f-44cd-9840-a7ddc05344c0 | plan_landung |
| d4/d5 Dorf | 6bf62c67-5ccc-4388-a5d1-52e6bb331a12 | plan_dorf |
| b1 Veranda (ab 4,8 s) | 840ca6bc-0e94-42fb-9a92-8e5949ba5b8c | plan_b |
| g4 Abschied | 3ff999db-1ea2-46b4-88f1-5526028041a3 | plan_abschied |
| c1 Schluss (ab 4,9 s) | 64605d67-41ba-46ee-af84-6cb12eb4d979 | plan_c |
