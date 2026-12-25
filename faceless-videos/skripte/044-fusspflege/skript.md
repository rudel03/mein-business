# 044 Fußpflege / „Käsefuß“ (Business Bruder, Knet-Look)

26.12.2026, Folge 9 von 20. **Erster Test mit 40–50 s** nach den zwei kurzen (042, 043), ohne Musik, ohne Aufruf.

## Text
1. **Erzähler**: Scheiße, die Leute fressen Opas Hornhaut! Und du bist schuld!
2. **Kunde**: Warte! Das war erst der linke!
3. **Erzähler**: Den Job gibt’s wirklich: Du fährst zu den Leuten nach Hause und machst ihre Füße!
4. **Erzähler**: Du hobelst die Hornhaut runter, bis es schneit!
5. **Erzähler**: Sechs Kunden am Tag, 210 Euro!
6. **Erzähler**: Und das Geile: Jeder Mensch hat zwei davon!
7. **Du**: Her mit den Scheißfüßen!
8. **Erzähler**: Abends schleppst du einen ganzen Eimer Hornhaut heim.
9. **Erzähler**: Da kommt der Koch von nebenan.
10. **Koch**: Oh! Parmesan!
11. **Du**: Halt! Das ist kein verfickter Käse!
12. **Erzähler**: Zu spät. Liegt schon auf den Nudeln.
13. **Erzähler**: Und die Gäste rasten komplett aus!
14. **Erzähler**: Drei Sterne! Die Schlange geht bis zur Autobahn!
15. **Kritikerin**: Himmlisch! Von welchem Tier ist dieser Käse?
16. **Du**: Ach du Scheiße. Äh, also, der ist von…

## Roter Faden
Opas Fuß wird direkt über den Nudeln gerieben, der Gast schaufelt weiter → Opa knallt den zweiten Fuß hin, der Teller fliegt (Sekunde 5) → wie kam es dazu? → echter Job, 6 × 35 € → Reibe hobelt Hornhaut wie Käse → Eimer voll → Koch hält es für Parmesan → Gäste begeistert, drei Sterne → Kritikerin fragt nach dem Tier → Schnitt vor der Antwort. Der Kunde streckt dir dabei den Fuß ins Gesicht: letztes Bild führt ins erste.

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
