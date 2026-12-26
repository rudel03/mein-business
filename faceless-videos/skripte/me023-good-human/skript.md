# me023 – Good Human (Rise Again Club, EN)
Stand 26.12.2026: **geplant in Postiz**, 27.12.2026 11:00 UTC (12:00 Uhr), `cmy4rd0q708alpi07lo93y86e`. Erste Folge(n) nach §00 „klar und ruhig“.

- **Idee:** Dein Hund nimmt dich an die Leine, weil er gesehen hat, wie du lebst: Wasser statt fünftem Kaffee, raus in den Regen, dem Nachbarn Hallo sagen, spielen. Sei zu dir so gut wie zu deinem Hund.
- **Bogen:** Bild 0: Der Hund zieht den Menschen an der Leine. Schluss: Vor dem Spiegel willst du dich beschimpfen, der Hund knurrt, also: „Who's a good human?“
- **Fassung:** `me023-good-human-kurz.mp4`, 44,3 s, 18 Einstellungen, von vorn nach hinten erzählt, ohne Musik, kein Aufruf am Ende.
- **Prüfung:** `shorts_check.py` ohne ❌, −14,4 LUFS, keine Schwarz- oder Standbilder, Spracherkennung vollständig, Kontaktbogen angesehen.
- **Klarheits-Test (`klar_test.py`):** klar 9,5 mit Ton / 9,0 ohne Ton, überreizt 2,0 / 3,0. Offener Punkt: Ein Teil der Tester beschrieb das erste Bild trotz Umbau als „Mensch hält Hund an der Leine“; ihre Nacherzählung der Geschichte stimmt. Der Sprung zu Paul (18 s) kam einem Tester je Runde plötzlich vor.
- **Aussagen:** Erfundene Geschichte, keine Studie, keine Heil- oder Erfolgsversprechen.
- **Bausteine:** `hund()` (aufrechter Hund: `maul`, `zunge`, `wed` = Schwanz, `kopf`), `napf()`, `tasse()`, `regen()`, `stadt()`, `stock()`, `sofa()`, `spiegel()` in `engine2d/szenen/good_human.py`.
- **Stimme:** Higgsfield `seed_audio_1_5`, Referenz `8a726044-8ca5-4f77-acee-2885312ad573`, `speech_rate` 10, `pitch_rate` -1 (251 Hz). Job `b6e61d35-4e71-424e-81b3-7a3871bd06c4`, natürliches Tempo.
- **Neu bauen:** Aufnahme nach `sound/stimme.wav`, dann `CRF=14 python3 engine2d/fertig.py good_human skripte/me023-good-human/sound/stimme.wav ausgabe me023-good-human --kurz 44.3`

## Posttext
**Titel (unter 100 Zeichen):** Your dog just put you on a leash 🐶 #motivation #shorts
**Beschreibung:** Fresh water. A walk in the rain. Saying hi to the neighbor. Your dog already knows how to live, so today he's holding the leash. / Be as good to yourself as you are to your dog. / What would your dog make you do today? / Animated story, AI voice. / #motivation #selfcare #dog #goodhabits #shorts

**Postiz:** 27.12.2026 11:00 UTC (12:00 Uhr), `cmy4rd0q708alpi07lo93y86e`, YouTube RiseAgainClub, öffentlich, KI-Label an.
