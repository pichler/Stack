# Stacks – Spiellogik

Der Schriftzug **STΛCKS** ist direkt in der HTML-Datei eingebettet. [Logo](stack-logo.svg) und [App-Symbol](stack-icon.svg) liegen zusätzlich als skalierbare Vektorgrafiken vor.

[Stack.html](Stack.html) enthält das gesamte Spiel für Desktop, Tablet und Smartphone und funktioniert offline. Das Layout passt sich an Fenstergröße und Touch-Unterstützung an. Ein Wechsel zwischen Hoch- und Querformat erhält den Spielstand.

## Spielmodi

Wähle beim Start, nach dem Spielende oder im Editor einen Modus.

- **Klassisch** startet mit einem leeren Spielfeld.
- **10 Reihen** füllt die unteren zehn Reihen bei jeder neuen Partie zufällig mit je vier bis sechs farbigen Blöcken (im Mittel 50 % belegt und 50 % frei). Die oberen zwölf Reihen bleiben frei. Die Startblöcke verhalten sich wie festgesetzte Steine. Sie bringen beim Start keine Punkte und zählen erst beim Auflösen als entfernte Reihen.

Beide Modi beginnen auf Level 1 mit null Punkten und verwenden dieselben Spielregeln. Jeder Modus hat einen eigenen Rekord. Vor der ersten Moduswahl zeigt das Startbild den klassischen Rekord.

## Ziel und Spielablauf

Fülle auf einem **10 Spalten breiten und 22 Reihen hohen** Spielfeld möglichst viele horizontale Reihen. Jede vollständig gefüllte Reihe verschwindet. Die darüberliegenden Reihen rücken nach unten. Die Partie endet, sobald ein neuer Stein an seiner Startposition keinen Platz hat.

1. Beim ersten Start verschwinden die Beispielblöcke. Der angezeigte Stein beginnt oben auf dem gewählten Startfeld. Die Vorschau zeigt die nächsten drei Steine.
2. Der aktive Stein fällt automatisch um jeweils eine Reihe. Währenddessen kannst du ihn bewegen, drehen, beschleunigen, ablegen oder mit der Reserve tauschen. Es gibt keine Landevorschau.
3. Scheitert ein automatischer oder manuell ausgelöster Schritt nach unten, setzt das Spiel den Stein fest. Bis zu diesem Versuch kannst du ihn bei Bodenkontakt noch bewegen. **Drop** setzt ihn sofort fest.
4. Das Spiel entfernt alle vollen Reihen gleichzeitig, vergibt Punkte und fügt oben entsprechend viele leere Reihen ein. Anschließend erscheint der nächste Stein.

## Steuerung

| Aktion | Tastatur | Touchsteuerung |
| --- | --- | --- |
| Seitlich bewegen | ← / → | Seitlich wischen oder Pfeiltaste halten |
| Bis zum Rand oder nächsten Hindernis bewegen | Y links, X rechts | – |
| 90° im Uhrzeigersinn drehen | ↑ | Spielfeld antippen oder ↻ |
| Schneller fallen | ↓ | Nach unten wischen oder ↓ halten |
| Sofort ablegen | Leertaste | „Drop“ |
| Stein zurücklegen oder tauschen | C | „Reserve“ |
| Pausieren und fortsetzen | P | Ⅱ oder ▶ |

Links liegt **Drop** über den drei Pfeilen. Halte einen Pfeil gedrückt, um die Bewegung zu wiederholen. Rechts liegt **Reserve** über der großen runden Drehtaste.

Die Touchsteuerung übersetzt Wischbewegungen anhand der angezeigten Blockgröße in einzelne Schritte. Eine schnelle Wischbewegung nach unten löst keinen Sofortabwurf aus.

### Gamepad

Drücke bei geöffneter Spielseite eine Taste am verbundenen Controller. Das grüne Symbol neben dem Logo zeigt an, dass der Browser ein Gamepad mit Standardbelegung erkannt hat. Wähle den Modus mit dem Steuerkreuz oder dem linken Stick und bestätige mit Kreuz oder Options (Xbox: A oder Start).

| PS4 | Xbox | Aktion |
| --- | --- | --- |
| Steuerkreuz oder linker Stick | Steuerkreuz oder linker Stick | Links und rechts bewegen, unten beschleunigen, oben nur zur Modusauswahl |
| ✕ Kreuz | A | Drop |
| ○ Kreis | B | Im Uhrzeigersinn drehen |
| □ Quadrat | X | Reserve |
| △ Dreieck oder Options | Y oder Start | Pause oder Fortsetzen |
| L1 | LB | Ganz nach links bis zum ersten Hindernis oder Rand |
| R1 | RB | Ganz nach rechts bis zum ersten Hindernis oder Rand |
| R2 | RT | Gegen den Uhrzeigersinn drehen |

Die Stick-Totzone beträgt 50 % pro Achse. Seitliche Bewegung und Abwärtsbewegung wiederholen sich nach 235 ms alle 75 ms. Die übrigen Aktionen werden einmal pro Druck ausgelöst. Beim Trennen des aktiven Controllers pausiert das Spiel. Im Editor sind Gamepad-Eingaben deaktiviert. Tastatur und Touch bleiben verfügbar.

## Steinauswahl und Reserve

Beim Partiestart übernimmt `reset()` alle aktivierten Bibliothekseinträge in den Vorrat `pool`. Die Funktion `take()` zieht zufällig aus einer Kopie dieses Vorrats und entfernt den gezogenen Eintrag daraus. Erst wenn die Kopie leer ist, wird sie neu gefüllt. So kommt jeder aktive Eintrag pro Durchgang einmal vor. An der Grenze zwischen zwei Durchgängen kann derselbe Stein zweimal hintereinander erscheinen.

Die **Reserve** lässt sich einmal pro gesetztem Stein nutzen. Beim ersten Einsatz wandert der aktive Stein in die leere Reserve und der erste Stein der Vorschau rückt nach. Bei belegter Reserve tauschen die beiden Steine ihre Plätze, die Vorschau bleibt unverändert. Der reservierte Stein behält seine Drehung und erscheint beim Zurückholen oben in der Mitte. Auch dieser Tausch kann die Partie beenden, wenn der Stein dort nicht hineinpasst.

## Punkte, Kombos und Geschwindigkeit

| Ereignis | Punkte |
| --- | ---: |
| Automatischer Fallschritt | 0 |
| Erfolgreicher manueller Schritt nach unten | 1 |
| Sofortiges Ablegen | 2 pro überwundener Reihe |
| 1 / 2 / 3 / 4 / 5 gleichzeitig entfernte Reihen | 100 / 400 / 900 / 1.600 / 2.500 vor Kombo und Level |

Eine **Kombo** zählt aufeinanderfolgende Steine, die jeweils mindestens eine Reihe entfernen. Der erste zählt als 1. Ein Stein ohne gelöschte Reihe setzt den Zähler auf 0. Mehrere gleichzeitig gelöschte Reihen erhöhen die Kombo nur einmal.

Für einen Stein, der mindestens eine Reihe entfernt, gilt folgende Formel.

```text
Reihenpunkte = (100 × entfernte Reihen² + 50 × (Kombo − 1)) × bisheriges Level
```

Die Fallpunkte kommen separat hinzu. Sie werden weder mit dem Level multipliziert noch durch die Kombo erhöht.

Auf Level 1 sind zum Beispiel bereits sieben Reihen entfernt. Der vorige Stein hat keine Reihe gelöscht. Der nächste Stein entfernt zwei Reihen und bringt 400 Punkte. Mit insgesamt neun Reihen beginnt Level 2. Entfernt der unmittelbar folgende Stein eine weitere Reihe, erhältst du dafür (100 + 50) × 2 = 300 Punkte.

Das Level beginnt bei 1 und steigt alle acht entfernten Reihen. Die Funktion `schedule()` plant jeweils den nächsten automatischen Fallschritt.

```text
Level = 1 + floor(insgesamt entfernte Reihen ÷ 8)
Fallintervall in Millisekunden = max(95, 850 × 0,84^(Level − 1))
```

Auf Level 1 fällt der Stein alle 850 ms, auf Level 2 alle 714 ms. Ab Level 14 bleibt das Intervall bei 95 ms.

## Stein-Editor

Auf einem 5 × 5-Raster kannst du Formen aus **drei bis fünf Feldern** zeichnen und eine von sieben Farben wählen. Alle Felder müssen über gemeinsame Kanten erreichbar sein. Eine rein diagonale Berührung genügt nicht. Beim Speichern entfernt `normalize()` den leeren Rand oben und links.

- **Neu** leert die Zeichenfläche. **Hinzufügen** speichert einen neuen, aktiven Eintrag.
- Tippe auf einen vorhandenen Stein, um ihn zu bearbeiten. **Speichern** ersetzt diesen Eintrag und erhält seinen Aktivierungsstatus.
- Die Häkchen bestimmen, welche Steine in der nächsten Partie vorkommen. Mindestens ein Eintrag muss aktiv bleiben. Löschst du den letzten aktiven Stein, aktiviert das Spiel den ersten verbleibenden Eintrag. Der letzte Bibliothekseintrag lässt sich nicht löschen.
- Das Öffnen des Editors pausiert eine laufende Partie. **Fertig** schließt den Editor. Mit **Weiter** spielst du mit der bisherigen Auswahl weiter. **Neue Partie mit Auswahl** verwirft den laufenden Spielstand und übernimmt die Änderungen sofort.

## Technische Umsetzung

### Koordinaten und Kollisionen

Das Feld `grid[y][x]` beginnt links oben bei (0, 0) und endet rechts unten bei (9, 21). Ein leeres Feld enthält `null`, ein belegtes Feld einen Farbindex. Der aktive Stein bleibt bis zum Festsetzen separat. Seine Zellen sind relative Paare `[x, y]`, zu denen die Position des Steins addiert wird.

- `spawn()` setzt den Stein in Reihe 0. Die linke Spalte ist die abgerundete Hälfte der Differenz zwischen Feldbreite und Steinbreite.
- `fits()` akzeptiert eine Position nur, wenn jede Zielzelle existiert und leer ist. `move()` übernimmt ausschließlich gültige Positionen.
- Bei einer Drehung bildet `action()` jedes Paar im Uhrzeigersinn auf `[-y, x]` und gegen den Uhrzeigersinn auf `[y, -x]` ab und normalisiert die Form. Ragt sie unten hinaus, verschiebt das Spiel sie gerade weit genug nach oben. Danach prüft es horizontale Versätze in der Reihenfolge `0, −1, +1, −2, +2, −3, +3, −4, +4`. Der erste gültige Versuch gewinnt. Scheitern alle, bleibt der Stein unverändert.
- `lock()` überträgt den Stein ins Raster, entfernt volle Reihen, berechnet Punkte und Kombo, gibt die Reserve wieder frei und ruft `spawn()` auf.

### Spielzustände und Speicherung

| Zustand | Verhalten |
| --- | --- |
| `ready` | Startbild mit Beispielblöcken. Der Falltimer steht. |
| `play` | Der Timer läuft und das Spiel verarbeitet Eingaben. |
| `paused` | Der Timer steht. Beim Fortsetzen beginnt ein volles Fallintervall. |
| `over` | Der nächste Stein passt nicht. Eine neue Partie setzt Punkte, Reihen, Kombo und Reserve zurück. |

Wird der Browser-Tab ausgeblendet, pausiert eine laufende Partie automatisch.

Der Browser speichert die Rekorde unter `gridshiftBest` (Klassisch) und `stackBestTenRows` (10 Reihen) und die Bibliothek mit Formen, Farben und Aktivierung unter `gridshiftPieces` im `localStorage`. Der Rekord gilt für alle Steinauswahlen desselben Speicherbereichs. Beim direkten Öffnen lokaler HTML-Dateien kann der Browser jeder Datei einen eigenen Speicherbereich zuweisen. Die laufende Partie wird beim Neuladen verworfen.

### Rekordfeuerwerk

Sobald der Punktestand den zu Beginn der Partie vorhandenen positiven Rekord übersteigt, erscheint einmal pro Partie ein 1,45 Sekunden langes Feuerwerk mit dem Schriftzug „Neuer Rekord!“. Bei Gleichstand oder ohne bisherigen Rekord bleibt es aus. Anzeige und gespeicherter Rekord bleiben während der Partie unverändert. Erst bei „Spiel vorbei“ wird ein höherer Endstand als neuer Rekord übernommen. Abgebrochene Partien zählen nicht.

Das Spiel läuft währenddessen weiter. Ein Neustart beendet den Effekt sofort. Bei aktivierter Systemeinstellung für reduzierte Bewegung erscheint nur der Schriftzug.

## Installation und Offline-Spiel

Für eine lokale Partie genügt weiterhin `Stack.html`. Für die Installation als Web-App alle folgenden Dateien gemeinsam im selben Verzeichnis über HTTPS bereitstellen. Auf dem Entwicklungsrechner funktioniert auch `localhost`.

- `Stack.html` enthält das Spiel und die optionale Vollbildtaste.
- `manifest.webmanifest` legt Startseite, Farben und Vollbildwunsch fest.
- `icon-192.png`, `icon-512.png` und `apple-touch-icon.png` sind die App-Symbole.
- `maskable-512.png` enthält zusätzlichen Rand für zugeschnittene App-Symbole. `favicon.png` erscheint im Browser-Tab.
- `sw.js` speichert die sieben Dateien nach dem ersten erfolgreichen Online-Aufruf. Bei Änderungen am Paket die Versionsnummer in `sw.js` erhöhen.

Öffne die gehostete `Stack.html` einmal mit Internetverbindung. Wähle auf Android im Browsermenü die Installation der App. Auf dem iPhone wähle in Safari **Teilen → Zum Home-Bildschirm** und aktiviere gegebenenfalls **Als Web-App öffnen**. Starte Stacks anschließend über das Symbol. Das System bestimmt, ob Statusleiste und Navigationsleiste sichtbar bleiben.

Beim Wechsel von einer lokalen Datei zur Webadresse werden Rekorde und eigene Steine nicht automatisch übertragen.
