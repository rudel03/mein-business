# R02 – Drei Schalter, eine Lampe (Rätsel-Kanal, Logik)

**Rätsel:** Drei Schalter im Keller, eine alte Glühbirne auf dem Dachboden. Du darfst nur einmal hochgehen. Welcher Schalter gehört zur Lampe?
**Lösung (Wärme-Trick):** Schalter 1 an, ca. 10 Minuten warten, wieder aus. Schalter 2 an, hochgehen. Brennt → 2. Aus, aber warm → 1. Aus und kalt → 3.
**Falsche Antwort zuerst:** nur an/aus probieren → nur 2 Zustände, reicht nicht für 3 Schalter.
**Ehrlicher Zusatz:** Mit LED funktioniert es nicht zuverlässig (wird kaum warm) – im Video gesagt.
**Quelle/Herkunft:** klassisches, weit verbreitetes Logikrätsel ohne bekannten Urheber (gemeinfreie Idee), eigene Erzählung + eigene Bilder.
**Musik:** „Marty Gots a Plan“ – Kevin MacLeod (incompetech.com), CC BY 4.0. **Stimme:** Sterling (seit 18.12.2026, vorher Max). **Szene:** `engine/scenes/r02_schalter.js` (Puppenhaus-Schnitt).

## Level 2 (seit 18.12.2026, für ≥ 61 s)
**Frage:** Ohne Wärme-Trick – wie oft müsstest du hochgehen, um sicher zu sein? **Lösung:** zweimal. 1. Gang: nur Schalter 1 an → brennt = 1. Sonst Schalter 1 aus, Schalter 2 an, 2. Gang: brennt = 2, sonst 3. Im ungünstigsten Fall 2 Gänge, eindeutig.
