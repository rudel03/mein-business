# 044 Fußpflege / „Käsefuß“ (Business Bruder, Knet-Look)

26.12.2026, Folge 9 von 20. **Erster Test mit 40–50 s** nach den zwei kurzen (042, 043), ohne Musik, ohne Aufruf.

## Text
1. **Koch**: Oh! Parmesan!
2. **Du**: Halt, du Idiot! Das ist Opas Hornhaut!
3. **Erzähler**: Scheiße! Und du bist schuld!
4. **Kunde**: Warte! Das war erst der linke!
5. **Erzähler**: Den Job gibt’s wirklich: Du fährst zu den Leuten nach Hause und machst ihre Füße!
6. **Erzähler**: Du hobelst die Hornhaut runter, bis es schneit!
7. **Erzähler**: Sechs Kunden am Tag, 210 Euro!
8. **Du**: Her mit den Scheißfüßen!
9. **Erzähler**: Abends schleppst du einen ganzen Eimer Hornhaut heim.
10. **Erzähler**: Da kommt der Koch von nebenan.
11. **Du**: Halt! Das ist kein verfickter Käse!
12. **Erzähler**: Zu spät. Liegt schon auf den Nudeln.
13. **Erzähler**: Und die Gäste rasten komplett aus!
14. **Erzähler**: Drei Sterne! Die Schlange geht bis zur Autobahn!
15. **Kritikerin**: Himmlisch! Von welchem Tier ist dieser Käse?
16. **Du**: Ach du Scheiße. Äh, also, der ist von…
17. **Opa**: Von mir! Der rechte ist noch frisch!

## Roter Faden
Koch springt in den Eimer HORNHAUT und schwärmt vom „Parmesan“ → „Das ist Opas Hornhaut!“, der Fuß wird über den Nudeln gerieben → Du bist schuld → Opa knallt den zweiten Fuß hin → wie kam es dazu? → echter Job, 6 × 35 € → Reibe hobelt Hornhaut wie Käse → Eimer voll → Koch schnappt sich den Eimer (Anschluss an den Einstieg) → Gäste begeistert, drei Sterne → Kritikerin fragt nach dem Tier → Du stammelst → Opa: „Von mir! Der rechte ist noch frisch!“ → sein rechter Fuß knallt wie im ersten Bild über die Nudeln → Schnitt, bevor die Kritikerin reagiert. Letztes Bild führt ins erste.

## Zahlen (abgerufen 25.12.2026, nur Auszüge aus der Suche gelesen; im Bild als „Beispiel“, Umsatz)
- 15–35 € je Behandlung, aufwendige Hornhautentfernung über 50 €: https://www.11880.com/preisvergleich/fusspflege
- 15–35 € je kosmetischer Sitzung: https://www.verivox.de/krankenversicherung/themen/fusspflege/
- Aufpreis für Hausbesuche nicht geprüft. 35 € = oberes Ende der Spanne; 6 × 35 € = 210 € ist eine Beispielrechnung.

## Texte
**Titel:** Das ist kein Parmesan 🧀🦶 #shorts #lustig #business
**Beschreibung:** Fußpflege bei den Leuten zu Hause ist ein echter Job. Hättest du die Nudeln probiert?
KI-animiert, Geschichte frei erfunden, Preise sind Beispiele (Umsatz, kein Gewinn), kein Einkommensversprechen.
#shorts #lustig #business #geschäftsidee #fußpflege #füße #animation #businessbruder

## Technik
Ben + Basti Boom (Regie-Tags in `G`), Kunde = Simon Deep, Koch = Captain Comedy, Kritikerin = Klara (`nebenrollen.py`). Tempo 1,08. Szenen `engine/scenes/fuss_knete.js`, Ton `ton.py`, nur vorhandene Sounds.

## v2 (25.12.2026 abends)
v1 („Der Käsefuß klebt dir im Gesicht“) war schon geplant, hatte aber denselben Fehler wie 043 (36,4 % geblieben): Figur steckt still im Ekel, 10 % Bewegung am Anfang. Im Blindtest 26 gegen Oma 63, Klo 33, Haufen 26. Neuer Einstieg: 44 gegen Oma 58, Klo 29, Haufen 21. Getestete Sätze: „Fremde Leute fressen Opas Hornhaut! Und du kassierst!“ (45, gleichauf, aber ohne Schockwort), „Auf deinen Nudeln liegt gerade Opas Fuß!“ (27, durchgefallen).

## v3 (25.12.2026 spätabends, Inhaber: „nicht nur die visuals müssen gut sein sondern auch das script“)
Skript-Test Satz für Satz (`pipeline/skript_test.py`): „Jeder Mensch hat zwei davon“ wollten in jedem Lauf mehrere streichen → raus. Der alte Schluss (Du stammelt nur) brachte keinen einzigen Lacher, die neue Zeile von Opa bei 9 von 9. Verworfen: Koch-Zeilen zusammenlegen (kein Unterschied), noch ein Satz der Kritikerin danach (fiel ab). Abweichung vom Muster „Schnitt vor der Antwort“: Die Frage nach dem Tier wird jetzt beantwortet, offen bleibt, was die Kritikerin tut.
Bewusst behalten: „Das war erst der linke“ (wird im reinen Text oft gestrichen, ist aber der zweite Knall in Sekunde 4 und bereitet „Der rechte ist noch frisch“ vor) und „bis es schneit“ (gestrichen und belacht, macht aus Hornhaut den Käse).

## v4 (25.12.2026, veröffentlichte Fassung): neuer Einstieg
Der v2-Einstieg („Die Leute fressen Opas Hornhaut“) bestand den Blindtest zweimal (44, 43) und fiel dann dreimal durch (32, 36, 33): Schnitt 37,6 bei nötigen 42,9. Drei Alternativen getestet: **Koch schwärmt vom „Parmesan“ im Hornhaut-Eimer 46 / 55 / 43 = 48 bei nötigen 44 ✅**, „Der Koch streut Opas Hornhaut auf deine Nudeln“ 41 / 23 ❌, „Das auf deinen Nudeln ist kein Parmesan“ 31 ❌. Die Verwechslung trägt, nicht der Ekel. Der Satz „Oh! Parmesan!“ steht dafür nicht mehr in der Mitte.
