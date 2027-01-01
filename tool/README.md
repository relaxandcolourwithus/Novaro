# Novaro: Werkzeug für Blockwelt-Videos (@novaro446)

Kurze, lustige 3D-Geschichten auf **Englisch** (1080x1920, 15–18 s). Hauptfigur ist **Bonk** (türkis, lila Pulli, Verkehrshütchen).
Zielgruppe: Roblox-Fans ab 13, Inhalte familienfreundlich.

## Ablauf
0. **Pflicht jeden Tag:** `tool/learnings.md` lesen, den täglichen Ablauf darin ausführen (messen, vergleichen, eine Sache testen) und fortschreiben
1. `sh tool/setup.sh` (einmal pro Sitzung)
2. `tool/episodes/<name>/script.json` und `shots.js` anlegen. Vorlage: `episodes/red_button_1` (weitere Szenen: `scenes.js`, `episodes/first_five/script.json`)
3. `python3 tool/build.py <name> audio` erzeugt Stimme, Musik, Töne, Zeitplan
4. `python3 tool/build.py <name> stills .45,.93` erzeugt `tool/work/<name>.jpg`: ANSEHEN und Fehler beheben (Gesichter verdeckt? abgeschnitten? Untertitel lesbar?). Einzelne Zeilen: drittes Argument `0,4`
5. `python3 tool/build.py <name> video` erzeugt `tool/work/<name>.mp4` (ca. 4–6 Minuten; länger als 10 Minuten im Hintergrund laufen lassen)
6. Nach `videos/JJJJ-MM-TT-1-<name>.mp4` kopieren (1 morgens, 2 mittags, 3 abends)

## Aufbau einer Folge
- `script.json`: `title` (2 Zeilen), `badge` ("PART 1/3", nur Serien), `outro` (2 Zeilen Ankündigung, nur Serien), `bpm`, `key`, `lines`. Schlüssel = Name der Folge.
- Zeile: `t` Text, `pause` danach (s), `sfx` [[Ton, Position 0–1 in der Szene]], für mehrere Sprecher statt `t` besser `segs`: [[Figur, Satz], ...]. Töne: siehe `S` in `audio.py`. Zahlen ausschreiben.
- `shots.js`: `export default {<name>: [Szene, ...]}`, genau eine Szene pro Zeile. Szene = `g => { aufbauen; return (p,t,A) => {...} }`; p 0–1, t Sekunden. Kein Zustand zwischen Bildern, keine Zufallszahlen außer `rnd(i)`.
- `A.cam(x,y,z, zielx,ziely,zielz, fov)`, `A.label(text,x,y,größe,farbe,drehung,skala)`, `A.shake`, `A.speak(wer)`, `A.sky/sunI/hemi`.
- Bildbreite bei Abstand 11 etwa 4,5 Einheiten: Figuren bei x ±1,2, Kamera 10–13 weg.
- Untertitel liegen bei y 1395, Titel oben bis 470, Serien-Abzeichen bei 215. Gesichter dort frei halten.

## Stimmen (vom Nutzer ausgesucht, feste Besetzung in `V` in audio.py)
Bonk = Puck, Erzähler (`narrator`) und Bäcker = Michael, Pro = Fenrir, Bürgermeisterin = Bella, Oma und Huhn (`hen`) = Heart, Frosch = Fable, zweiter Bonk (`bonk2`, Serie 2) = Puck etwas höher, Blau = Michael, Pink und Kinderfiguren (`kid`) = Bella, Grün = Fable.
Der Nutzer will abwechselnde Stimmen: In jeder Folge mindestens 2 bis 3 kurze Sätze von anderen Figuren, passend im Bild. Mund bewegen: `q.face(A.speak('pro')?'talk':'smile')`. `A.seg(k)` ist wahr, sobald Satz k der Zeile beginnt. Neue Figuren in `V` ergänzen und hier eintragen.

**Deutsch-Test (Ja des Nutzers am 30.12.2026):** Die Mittagsvideos am 31.12.2026, 1.1. und 2.1.2027 sind komplett deutsch: Stimmen, Untertitel, Titel, alle `A.label`-Texte, Schilder und die Beschreibung. Morgens und abends bleibt Englisch. Ab 3.1. mittags wieder Englisch, bis der Nutzer nach der Auswertung entscheidet.
In script.json `"lang": "de"` setzen, dann nimmt audio.py die Besetzung `V_DE` (Supertonic 3, gleiche Figurennamen). Umlaute und ß normal schreiben, Zahlen ausschreiben. Kein Wort-für-Wort-Deutsch, sondern locker wie Jugendliche es sagen würden. Titel kurz halten, sonst wird die Schrift klein.

## Regeln für gute Folgen
- **Anfang (vom Nutzer am 29.12.2026 bestätigt):** Mitten im Chaos beginnen. Schon im ersten Bild geht etwas sichtbar schief und bewegt sich, kein ruhiges Hinstellen und Erklären. Grund: Bei den ersten Videos waren nach 3 Sekunden nur noch 18–30 % der Zuschauer da.
- **Länge (durch eigene Messwerte bestätigt, 1.1.2027):** 15–18 s, etwa 8 Szenen, kurze Sätze, jede Szene mit genau einer klaren Aktion, die den Satz zeigt. Gilt auch für neue Serienteile. Vorlagen: `episodes/copy_teddy`, `episodes/outfit_contest`, `episodes/runaway_chair` (lebender Stuhl), `episodes/stuck_clock_de` (Turmuhr, Babys, Bart), `episodes/moving_house` (Haus auf Anhänger, Auto mit Fahrer, Topf), `episodes/wishes_de` (Stern mit Gesicht, Schnee, Schneemann, Kohle), `episodes/two_bonks_1` (Tür, Schloss, ME/HIM-Schilder), `episodes/gift_machine` (Geschenke, Schleifen, Maschine mit Gesicht, Papierbahn), `episodes/resolutions_de` (Laufband, Torte, Bett bei Nacht, Huhn mit Sonnenbrille).
- Gern ein kleiner Wettkampf („Wer gewinnt?“) und eine Frage in der Beschreibung. Orte, Tageszeit und Kamera abwechseln, nicht immer dieselbe Straße.
- Drei Steigerungen, eine Wendung, ein richtiges Ende. Lustig, nicht hektisch: keine Reizüberflutung, kein Blitzen/Stroboskop, keine plötzlich lauten Töne, kein Horror.
- Eigene Figuren und Welten. Keine fremden Figuren, Logos, Musik oder nachgebauten Spiele. Keine Robux-Versprechen, keine Kaufaufrufe, nichts Gefährliches zum Nachmachen.
- Neue nützliche Bausteine in `lib.js` ergänzen, bestehende nicht verändern.

## Schon gemacht
no jumping town · steal one egg · noob vs pro house · 100 trees · floor is lava · red button (Serie, siehe series.md) · copy the teddy · outfit contest (noob vs pro) · runaway chair (Reise nach Jerusalem) · stuck clock (deutsch, Silvester, Zeit läuft zu schnell) · moving house (Haus auf Anhänger, Omas Suppe) · wishes (deutsch, Neujahrswünsche wörtlich genommen) · two bonks (Serie, siehe series.md) · gift machine (Maschine packt alle ein, in welcher Kiste ist Oma?) · resolutions (deutsch, Vorsätze gehen schief, Laufband, Torte)
