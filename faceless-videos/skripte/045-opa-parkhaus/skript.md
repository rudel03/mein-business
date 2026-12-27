# 045 „Opa als Parkhaus“ (Business Bruder, Folge 10 von 20, 44 s, ohne Musik)
Geschäft: private Einfahrt an Spieltagen als Parkplatz vermieten. Bauweise aus `wissen/nischen-vergleich-2026-12-26.md`: Kette „Aber → Also“, ein Ziel, ein Ort, Rückgriff im Schluss auf Satz 1 (Opa als Parkhaus → du als Fahrradständer).

1. **Erzähler**: Du vermietest deinen Opa. Als Parkhaus!
2. **Erzähler**: Am Stadion findet kein Arsch einen Parkplatz. Außer in Papas Einfahrt: 20 Euro pro Auto!
3. **Erzähler**: Zwei Autos, und die Einfahrt ist voll. Also parkst du den Nächsten auf Mamas Blumen.
4. **Erzähler**: Aber es kommen immer mehr. Also hält Opa die Scheißkarren einfach hoch.
5. **Erzähler**: Zwölf Autos sind 240 Euro. Aber Opa kriegt langsam Rücken!
6. **Erzähler**: Aber dann kommt Papa. Und er sieht nur noch Autos.
7. **Papa**: Wo ist meine verdammte Einfahrt?
8. **Du**: Unter Opa. Macht 20 Euro!
9. **Erzähler**: Aber Papa ist nicht sauer. Er klaut nur deine Idee.
10. **Erzähler**: So geht Business, Bruder: Jetzt vermietet Papa dich. Als Fahrradständer!
11. **Opa**: Hey! Rücken gerade, Junge!

## Einstieg, verglichen (Blindtest, je Lauf 10–12 Testzuschauer)
| Bild | Satz | bleibt | Urteil |
|---|---|---|---|
| Auto fährt ein, Schild | Du vermietest heimlich Papas Einfahrt. Und gleich kommt er nach Hause! | 44 / 33 | ❌ |
| Auto fährt ein, Schild | Fremde Leute parken in Papas Einfahrt. Und du kassierst heimlich! | 45 / 28 | ❌ |
| Papa vor 12 Autos | derselbe Satz / „Du hast Papas Einfahrt vermietet …“ | 34 / 39 | ❌ |
| Auto liegt neben Papa im Bett | Du vermietest Papas Bett. An ein Auto! | 41 / 35 / 28 / 19 / 27 | ❌ „null Sinn“ |
| Papa kuschelt mit Auto | Dein Papa kuschelt mit einem Auto. Er denkt, das ist Mama! | 33 | ❌ |
| **Opa hält Autos hoch, neue fallen drauf** | **Du vermietest deinen Opa. Als Parkhaus!** | **37 / 50 / 50 = 46 bei nötigen 39** | **✅ dreimal von drei** |

**Lehre:** Der **Mensch als Ding** trägt (Oma im Automaten, Opa als Parkhaus), solange das Ding zum echten Geschäft passt. Ein absurdes Bild ohne Geschäftssinn (Auto im Bett) heißt „null Sinn“. Sechs Wörter reichen. In den ersten 1,7 s fällt wirklich etwas herunter.
Verworfen, obwohl gutes Bild: fremder Mann neben dem Jungen im Bett (wirkt falsch, nie bauen).
**Grenze:** Es wurden mehrere Einstiege nacheinander getestet. Der Sieger hat alle drei Läufe bestanden, trotzdem kann ein Teil davon Glück sein. Zahl aus YouTube Studio nachtragen.

## Skript-Test
Fassung mit 13 Zeilen, zwei volle Läufe: Lacher 6/6 bei „Also hält Opa die Scheißkarren einfach hoch“, 6 und 5 von 6 bei „Fahrradständer“, 4/6 bei „Rücken gerade, Junge!“, nichts unklar. „Zwölf Autos. Das sind 240 Euro an einem Nachmittag!“ strichen 6/6 → „Aber Opa kriegt langsam Rücken!“ (0 gestrichen, bereitet den Schluss vor). Aufbau zu lang → vier Sätze auf zwei gekürzt. Die gekürzte Fassung lief wegen des leeren Gemini-Kontingents nicht noch einmal durch den Text-Test, nur durch den Klarheits-Test.

## Klarheits-Test
1. Fassung: mit Ton klar 8, überreizt 5; ohne Ton klar 8, überreizt 8 (Autos flogen gleichzeitig ins Bild, Geld sah aus, als zahle Papa, Fahrradständer kam aus dem Nichts). 2. Fassung: Autos stehen schon, kein Geld neben Papa, ein Fahrrad kündigt den Schluss an.
**Geplant YouTube 27.12., 12:00 Uhr, Postiz `cmy5l2jv90ldgoy07uh9rj89v` (QUEUE geprüft).** Klarheits-Test der Endfassung mit 8 Testzuschauern: mit Ton klar 8,5, überreizt 4,8; ohne Ton klar 8,8, überreizt 4,0 (Fassung vom 26.12.: ohne Ton überreizt 8). Geholfen hat: Opa steht von Anfang an im Bild, Haus und Stadion sind in EINEM Bild, Autos landen einzeln, der Turm hat ruhige Farben und nur Opas Stapel ist bunt.
`ton.m4a` = fertiger Ton-Mix, falls neu gerendert werden muss.

## Zahlen (abgerufen 26.12.2026, nur Auszug aus der Suche gelesen; im Bild als „Beispiel“, Umsatz)
- Anwohner am Dortmunder Stadion vermieten Parkplätze an Spieltagen, ein Preis: 20 €: https://www.ruhrnachrichten.de/dortmund/bvb-parkplaetze-anwohner-vermieten-tankstelle-dortmund-w1270531-2002288857/
- 12 × 20 € = 240 € ist eine Beispielrechnung.

## Texte
**Titel:** Opa ist jetzt ein Parkhaus 🚗👴 #shorts #lustig #business
**Beschreibung:** Am Stadion die eigene Einfahrt als Parkplatz vermieten, das machen Anwohner wirklich. Was würdest du für einen Platz zahlen?
KI-animiert, Geschichte frei erfunden, Preise sind Beispiele (Umsatz, kein Gewinn), kein Einkommensversprechen.
#shorts #lustig #business #geschäftsidee #parkplatz #stadion #opa #animation #businessbruder

## Technik
Szenen `engine/scenes/opa_parkhaus_knete.js` (wiederverwendbar: `auto()`, `schild()`, `rad()`, `turm()`, Zimmer mit Bett, Stadion), gemeinsame Helfer `engine/scenes/_knet_hilfe.js`.
