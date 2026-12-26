# 044 Fußpflege (Business Bruder, Knet-Look) – v6, erste ruhige Folge

26.12.2026, Folge 9 von 20. Neu gebaut nach „alles so unklar und undeutlich, geh das ruhiger und klarer an“ (`PRODUKTIONSREGELN.md` §00). Ohne Musik, ohne Aufruf, 47 s.

## Text
1. **Erzähler**: Das sieht aus wie Parmesan. Aber du raspelst gerade Opas Fuß!
2. **Erzähler**: Das ist Opa. Seine Hornhaut ist dick wie ein Schnitzel.
3. **Erzähler**: Den Job gibt’s wirklich: Fußpflege bei den Leuten zu Hause.
4. **Erzähler**: Der linke Fuß ist fertig. Und alles landet in einem Eimer.
5. **Erzähler**: 35 Euro pro Kunde, sechs am Tag: Das sind 210 Euro.
6. **Erzähler**: Aber abends ist der Eimer voll. Und du stellst ihn kurz vor einem Restaurant ab.
7. **Erzähler**: Dem Koch ist gerade der Parmesan ausgegangen.
8. **Koch**: Oh! Parmesan!
9. **Du**: Halt! Das ist kein verfickter Käse!
10. **Erzähler**: Zu spät. Er streut den Scheiß schon auf die Nudeln.
11. **Erzähler**: Und die Frau an Tisch eins probiert.
12. **Kundin**: Himmlisch! Von welchem Tier ist dieser Käse?
13. **Du**: Ach du Scheiße. Äh, also, der ist von…
14. **Opa (Nebentisch)**: Von mir! Der rechte ist noch frisch!

## Roter Faden
Raspeln sieht aus wie Parmesan → Opa → echter Job → linker Fuß fertig, Eimer → Opa bezahlt 35 €, sechs am Tag → Eimer vor dem Restaurant → Koch ohne Parmesan nimmt ihn → streut → Frau probiert (Opa sitzt schon sichtbar nebenan) → „Von welchem Tier?“ → „Von mir!“ → Schnitt.

## Einstieg, verglichen (Blindtest, nötig rund 42)
„Du kriegst 35 Euro, wenn du diesen Scheißfuß anfasst.“ 19 ❌ · „Du reibst Opas Fuß wie Parmesan. Und kriegst 35 Euro dafür.“ 29 ❌ · „Der Koch hält Opas Hornhaut für Parmesan. Und du bist schuld.“ 37 ❌ · „… Und gleich isst das jemand!“ 47 / 44 / 39 ❌ · **„Das sieht aus wie Parmesan. Aber du raspelst gerade Opas Fuß!“ 46 / 56 / 62 ✅** Ruhiges Bild mit 7 % Bewegung: Die Verwechslung trägt, nicht das Gewackel.

## Zahlen (abgerufen 25.12.2026, nur Auszüge aus der Suche gelesen; im Bild als „Beispiel“, Umsatz)
- 15–35 € je Behandlung, aufwendige Hornhautentfernung über 50 €: https://www.11880.com/preisvergleich/fusspflege
- 15–35 € je kosmetischer Sitzung: https://www.verivox.de/krankenversicherung/themen/fusspflege/
- Aufpreis für Hausbesuche nicht geprüft. 35 € = oberes Ende der Spanne; 6 × 35 € = 210 € ist eine Beispielrechnung.

## Texte
**Titel:** Das ist kein Parmesan 🧀🦶 #shorts #lustig #business
**Beschreibung:** Fußpflege bei den Leuten zu Hause ist ein echter Job. Hättest du die Nudeln probiert?
KI-animiert, Geschichte frei erfunden, Preise sind Beispiele (Umsatz, kein Gewinn), kein Einkommensversprechen.
#shorts #lustig #business #geschäftsidee #fußpflege #parmesan #animation #businessbruder

## Technik
v5 → v6: Die Rechentafel mit sechs Füßen auf lila Grund wirkte im Klarheits-Test wie ein Bruch („Plötzliche Geldberechnung“). Jetzt bezahlt Opa im selben Zimmer. Lehre: Zahlen in der Szene zeigen, nicht auf einer Tafel.
`stimmen.py --neu [Nr.]` nimmt über ElevenLabs auf (Ben, Basti Boom, Captain Comedy, Klara, Simon Deep), `stimmen.py 1.0` schneidet, dann `plan.py`, `ton.py`, `render.sh`. Szenen `engine/scenes/fuss_knete.js` mit `export const ruhig = true` (kein Weißblitz, kein Zoom-Ruck, Untertitel in Satzteilen).

# Ältere Fassungen (nicht veröffentlicht)
## v2 (25.12.2026 abends)
v1 („Der Käsefuß klebt dir im Gesicht“) war schon geplant, hatte aber denselben Fehler wie 043 (36,4 % geblieben): Figur steckt still im Ekel, 10 % Bewegung am Anfang. Im Blindtest 26 gegen Oma 63, Klo 33, Haufen 26. Neuer Einstieg: 44 gegen Oma 58, Klo 29, Haufen 21. Getestete Sätze: „Fremde Leute fressen Opas Hornhaut! Und du kassierst!“ (45, gleichauf, aber ohne Schockwort), „Auf deinen Nudeln liegt gerade Opas Fuß!“ (27, durchgefallen).

## v3 (25.12.2026 spätabends, Inhaber: „nicht nur die visuals müssen gut sein sondern auch das script“)
Skript-Test Satz für Satz (`pipeline/skript_test.py`): „Jeder Mensch hat zwei davon“ wollten in jedem Lauf mehrere streichen → raus. Der alte Schluss (Du stammelt nur) brachte keinen einzigen Lacher, die neue Zeile von Opa bei 9 von 9. Verworfen: Koch-Zeilen zusammenlegen (kein Unterschied), noch ein Satz der Kritikerin danach (fiel ab). Abweichung vom Muster „Schnitt vor der Antwort“: Die Frage nach dem Tier wird jetzt beantwortet, offen bleibt, was die Kritikerin tut.
Bewusst behalten: „Das war erst der linke“ (wird im reinen Text oft gestrichen, ist aber der zweite Knall in Sekunde 4 und bereitet „Der rechte ist noch frisch“ vor) und „bis es schneit“ (gestrichen und belacht, macht aus Hornhaut den Käse).

## v4 (25.12.2026, ersetzt durch v6): neuer Einstieg
Der v2-Einstieg („Die Leute fressen Opas Hornhaut“) bestand den Blindtest zweimal (44, 43) und fiel dann dreimal durch (32, 36, 33): Schnitt 37,6 bei nötigen 42,9. Drei Alternativen getestet: **Koch schwärmt vom „Parmesan“ im Hornhaut-Eimer 46 / 55 / 43 = 48 bei nötigen 44 ✅**, „Der Koch streut Opas Hornhaut auf deine Nudeln“ 41 / 23 ❌, „Das auf deinen Nudeln ist kein Parmesan“ 31 ❌. Die Verwechslung trägt, nicht der Ekel. Der Satz „Oh! Parmesan!“ steht dafür nicht mehr in der Mitte.
