# e002 – Why do you jerk awake right before falling asleep?

Status: Fassung 3 (24.12., weniger Detail und ruhiger, Szenen in `engine2d/scenes/hypnic.js`), **wartet auf Freigabe**. Text und Einstellungen: `video.json`. Bauen: `python3 pipeline/make_2d.py skripte/e002-hypnic-jerk/video.json` → `ausgabe/e002-hypnic-jerk.mp4` (≈ 58 s, nicht im Repository).

## Hook-Test
- Vergleich von 10 Fragen („Hast du dich das schon gefragt, weißt du die Antwort nicht?“): diese Frage **9,7/10**, Platz 1.
- `skript_check.py` (Testzuschauer lesen nur den Text): **Ø 3,3/10** für den Hook. Kritik: „In your own bed“ und „science still isn't completely sure“ kosten Tempo.
- Beide Werte kommen vom kleinsten Gemini-Modell (die besseren antworteten mit Fehler 429) und widersprechen sich. Entscheiden müssen echte Zahlen.
- Der Lauf lief vor dem neuen Schlusssatz. Der rote Punkt „Folgen fehlt“ ist mit „So follow, and tell me …“ behoben.

## Quellen
| Aussage | Quelle |
|---|---|
| „Up to seven in ten“ (60–70 %) | https://pubmed.ncbi.nlm.nih.gov/28007358/ |
| Ursache nicht sicher; vermutet: Fehlzündung im Hirnstamm, gleicher Bereich wie Schreckreaktion | https://www.sleepfoundation.org/sleep-faqs/hypnic-jerks |
| Kaffee, Stress, Schlafmangel; meist harmlos | https://www.sleepfoundation.org/sleep-faqs/hypnic-jerks |
| Gehirn deutet Entspannung als Fallen: nur eine Idee, deshalb „One idea“ | https://www.mentalfloss.com/science/health/causes-of-hypnic-jerk-during-sleep |

**Geprüft am 24.12.2026** (Sleep Foundation und Mental Floss ganz gelesen; PubMed und AASM ließen sich nicht abrufen):
- Belegt: bis 70 %, Ursache nicht sicher, meist harmlos, Kaffee/Stress/Schlafmangel (Quellen sagen „wahrscheinlicher“, wir sagen „can make it worse“).
- Nur vermutet: Fehlzündung, Hirnstamm, „Gehirn glaubt zu fallen“. Im Text deshalb „isn't completely sure“, „the best answer we have“ und „One idea“. Diese drei Einschränkungen nie herauskürzen.
- „tries to catch you“ ist unser Bild für „reagiert mit einem Zucken“, keine Aussage der Quelle.

## Stimme
Alden (Jury aus 8 Stimmen: Alden Ø 8,5 · Alistair Ø 8 · Max Ø 5). Ersatzaufnahme: `audio/full_alistair.mp3`. Musik: keine (Inhaber 24.12.: immer ohne Musik). Soundeffekte: selbst erzeugt.
