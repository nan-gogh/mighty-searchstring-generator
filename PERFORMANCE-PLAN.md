# Plan: Performance und Stabilität

Stand: 22. November 2026 · Ausgangspunkt: Commit `6444a2f`

## Ziel und Umfang

Die Seite soll auch auf Mobilgeräten flüssig laufen und in unsichtbaren Tabs möglichst wenig Arbeit verursachen. Goldene Farbgebung, Krone, Energiewellen und die Bedienung bleiben erkennbar erhalten. Kleine Änderungen an Glühen, Partikeldichte und Bewegungsabläufen sind erlaubt, wenn sie einen nachvollziehbaren Nutzen bringen.

Dieser Plan basiert auf einer Codeanalyse der eigenständigen `index.html`. Er enthält noch keine Umsetzung. Texte, Pokémon-Daten und Suchlogik bleiben außerhalb dieses Refactors. Kein Frameworkwechsel, kein neuer Buildprozess, kein Commit und kein Push sind für die Planung vorgesehen.

**Messgrenze:** Es liegt noch kein belastbares CPU-, GPU- oder Bildratenprofil vor. Die lokale Browserprüfung im vorherigen Arbeitsschritt scheiterte an einem Verbindungsfehler. Die folgenden Leistungsgewinne sind deshalb Erwartungen, keine Messergebnisse. Die elf bisherigen Node-Tests prüfen Logik und Teile des Lebenszyklus, aber keine echte Browserdarstellung.

## Bereits umgesetzt

- CSS-Animationen pausieren über `page-hidden` in unsichtbaren Dokumenten.
- Die kleinen Kronenpartikel bündeln Positionsmessungen pro Bild und verwenden `translate` anstelle wiederholter Änderungen an `left` und `top`.
- Änderungen des Zoom-/Pixeldichtefaktors werden über eine Media Query erkannt; die vorherige Abfrage alle 250 ms entfällt.
- Beim Verbergen werden der Mitternachtstimer, ein ausstehender Resize-Timer und geplante Partikelaktualisierungen abgebrochen.

Diese Maßnahmen bleiben bestehen. Insbesondere bedeutet „pausiert“ nicht, dass sämtliche Ereignisse, einmaligen Timer oder Browserarbeiten bereits ausgeschlossen sind.

## Prioritäten

| Reihenfolge | Maßnahme | Erwarteter Nutzen | Optischer Einfluss | Aufwand |
| --- | --- | --- | --- | --- |
| 0 | Vergleichsmessung und Referenzaufnahmen | Verhindert Optimierung an der falschen Stelle | Keiner | Klein–mittel |
| 1 | Initialisierung, Clipboard und Tabwechsel absichern | Hoher Nutzen für Zuverlässigkeit | Keiner beabsichtigt | Klein–mittel |
| 2 | Lichtschein ohne animierte Höhe | Potenziell großer Nutzen bei dauerhaft sichtbarer Seite | Gering; Unschärfe kann sich ändern | Mittel |
| 3 | Kronenpartikel vereinfachen | Weniger laufendes JavaScript und Renderarbeit | Gering bis mittel; weniger hektische Funken | Mittel |
| 4 | Resize, Textmessung und Schriftladen bündeln | Weniger Ruckler bei Größen-/Sprachwechsel | Keiner beabsichtigt | Mittel |
| 5 | Große Grafikflächen und Filter reduzieren | Potenziell weniger Raster-/GPU-Arbeit | Gering, einzeln abzugleichen | Mittel |
| 6 | Bewegungsreduktion und Effekt-Lebenszyklus vervollständigen | Ruhiger Betrieb, vorhersehbares Aufräumen | Bewusst ruhiger bei Bewegungsreduktion | Mittel |
| 7 | Doppelte Regeln und ungenutzten Code bereinigen | Bessere Wartbarkeit | Keiner | Klein |

## 0. Erst eine vergleichbare Ausgangslage schaffen

Vor Umsetzung die aktuelle Version auf mindestens einem Desktopbrowser und einem realen Mobilgerät messen. Android/Chrome und iOS/Safari sind wünschenswert; fehlende Geräte ausdrücklich dokumentieren. Die bislang blockierte lokale Vorschau zuerst wieder erreichbar machen, ohne dafür Sicherheitseinstellungen abzuschalten.

Pro Variante dieselbe Fenstergröße, Sprache, Pixeldichte und Browserkonfiguration verwenden. Nach dem Laden zehn Sekunden warten, dann drei vergleichbare Durchläufe aufnehmen. Externe Schriftladezeiten getrennt von der dauerhaft laufenden Animation betrachten.

Szenarien:

1. 30 Sekunden sichtbarer Leerlauf mit Animationen.
2. 60 Sekunden in einem anderen Tab, anschließend Rückkehr.
3. Wiederholter Wechsel zwischen Deutsch/Englisch und Info/Suchstring, Kopieren und schnelles Klicken auf den Hintergrund.
4. Fensterresize, mobile Browserleisten, Rotation und Browserzoom.
5. Längerer Betrieb von fünf Minuten mit wiederholten Interaktionen, um anwachsende DOM-Knoten oder Listener zu erkennen.

Zu erfassen: Main-Thread-Zeit für Script/Layout/Paint, Framezeiten und ausgelassene Frames, Long Tasks, Browserprozess-CPU als ergänzender Wert sowie DOM-/Heap-Verlauf nach Beruhigung. GPU-/Layerdaten nur dort auswerten, wo der Browser sie tatsächlich bereitstellt. Eine CPU-Drosselung ersetzt kein reales Mobilgerät.

Für jeden optischen Eingriff Vorher/Nachher-Aufnahmen und eine kurze Animation vergleichen. Zufällige Partikel machen pixelgenaue Screenshots allein ungeeignet; für gezielte Vergleichsläufe feste Startwerte in einer Testumgebung verwenden, ohne die Produktionszufälligkeit zu ändern.

## 1. Stabilität vor weiteren Effekten

### Browserspeicher und Clipboard

`detectLanguage()` liest `localStorage` ungeschützt; `setLanguage()` schreibt ebenfalls ungeschützt. Eine Ausnahme kann die Initialisierung bzw. den Sprachwechsel abbrechen. Speicherzugriffe absichern: Bei einem Fehler die Sprache im Arbeitsspeicher weiterführen und auf Browsersprache beziehungsweise Englisch zurückfallen. Das Speichern darf keine Voraussetzung für die Funktion der Seite sein.

`copyAndNotify()` setzt `navigator.clipboard.writeText` voraus. Fehlt diese API, entsteht schon vor der Promise-Fehlerbehandlung eine Ausnahme. Verfügbarkeit und Fehler abfangen; den Suchstring weiterhin sichtbar und manuell kopierbar halten. Keine Erfolgsmeldung ausgeben, wenn das Kopieren scheitert.

### Ansichts- und Zeitstatus erhalten

`syncPageVisibility()` ruft bei jeder Rückkehr `renderPreview()` auf. Diese Funktion schließt den Infomodus und setzt die Scrollposition zurück. Datenaktualisierung von Ansichtswechseln trennen: UTC-Alter gegebenenfalls aktualisieren, aber Infomodus und Leseposition erhalten. Dasselbe Verhalten für einen Mitternachtswechsel definieren. Der Kopierknopf muss weiterhin den aktuellen Suchstring und nicht den Erklärungstext kopieren.

Sprachwechsel verwenden zwei Zeitgeber bei 300 und 600 ms, während die CSS-Animation in unsichtbaren Tabs pausiert. Außerdem sperrt `pointer-events: none` nur Zeigereingaben, nicht jede mögliche Aktivierung. Einen klaren Zustandsübergang mit deaktiviertem Bedienelement oder gemeinsamem Schutz einführen; Rückkehr, schnelle Tastaturbedienung und reduzierte Bewegung dürfen keinen halbfertigen Flip hinterlassen. Veraltete Clipboard-Rückmeldungen nach einem Sprachwechsel vermeiden.

Die Einführung `startFade()` gegen doppelte Aufrufe durch `load` und den 1,2-Sekunden-Fallback absichern. Bei reduzierter Bewegung auch den `opening`-Status zuverlässig beenden. Die Kernbedienung sollte selbst dann verfügbar sein, wenn die Initialisierung eines dekorativen Effekts fehlschlägt.

**Abnahme:** Blockierter Speicher und fehlendes/abgelehntes Clipboard verursachen keine unbehandelte Ausnahme; Tabwechsel und UTC-Mitternacht erhalten den Infomodus; schnelle Eingaben hinterlassen keine gesperrten Buttons oder falsche Sprache.

## 2. Den unteren Lichtschein günstiger animieren

Fundstellen: `.bottom-pulse`, `@keyframes bottom-pulse-anim`.

Der Lichtschein animiert derzeit seine Höhe zwischen 50 und 100 vh und kombiniert dies mit 14 px Blur, `mix-blend-mode: screen` und wechselnder Deckkraft. Die Höhenanimation verändert pro Schritt die Geometrie einer großen Fläche; `will-change: height` beseitigt diese Arbeit nicht.

Bevorzugter Versuch: feste Fläche mit `transform-origin: bottom`, Bewegung durch `scaleY` und Opazität. Falls das Skalieren die Unschärfe sichtbar stört, Filter und Skalierung auf getrennte Ebenen verteilen oder den weichen Verlauf ohne zusätzlichen Blur nachbilden. Compositing ist dabei zu messen und nicht allein wegen `transform` als garantiert anzunehmen.

Als einfachere Alternative eine feste Höhe mit ausschließlich pulsierender Opazität testen. Der Lichtschein würde dann weniger „atmen“, behielte aber Farbe und Rhythmus. Diese Variante nur übernehmen, wenn der visuelle Unterschied akzeptabel und der Gewinn messbar ist.

**Abnahme:** Keine laufenden Layoutänderungen durch diesen Effekt; ähnlicher Verlauf bei maximaler/minimaler Helligkeit, keine harten Ränder und keine veränderte Lesbarkeit.

## 3. Kronenpartikel mit weniger laufender Arbeit

Fundstellen: `CrownParticlesSmall`, `CrownParticles`, zugehörige Keyframes.

Acht kleine Partikel laufen jeweils nur 0,15–0,25 Sekunden. Nach ihren Startverzögerungen ergeben sich insgesamt etwa 32–53 Animationswiederholungen pro Sekunde. Die vorhandene Bündelung hilft, aber Wiederholungsereignisse und Geometriemessungen bleiben.

Bevorzugter Versuch: Die kleinen Partikel in einem zur Krone ausgerichteten, mitbewegten Container positionieren. Zufällige Ausgangspunkte, Verzögerungen und Flugbahnen einmalig bzw. bei tatsächlichen Größenänderungen erzeugen; keine neuen Positionen pro Animationsrunde berechnen. Dabei die bestehende Stapelreihenfolge und den Ursprung nahe dem oberen Kronenviertel erhalten.

Optischer Kompromiss: Die Flugbahnen wiederholen sich. Unterschiedliche Dauern und Verzögerungen sollen das unauffällig machen. Falls zusätzlich nötig, zunächst sechs statt acht kleine Partikel und eine etwas längere Flugdauer testen. Parameter einzeln ändern; Krone und Energieimpulse nicht gleichzeitig ausdünnen.

**Abnahme:** Im sichtbaren Leerlauf möglichst keine regelmäßigen JavaScript-Aufrufe für diese Partikel; Funken bleiben an der Krone und springen bei Resize/Rotation nicht sichtbar ab.

## 4. Layoutmessungen und Größenwechsel konsolidieren

`fitTextToButton()` setzt in einer binären Suche mehrfach die Schriftgröße und liest danach Layoutwerte. Die Funktion wird aus `ResizeObserver`, Sprach-/Buttonupdates und einem verzögerten Initialaufruf aufgerufen. Bei engen Breiten kann `best - margin` außerdem unter eine sinnvolle Mindestgröße fallen.

- Gemeinsame Planung pro Bild; unveränderte Kombinationen aus Text, Buttonmaßen und Schrift nicht neu messen.
- Eine gültige Mindestschriftgröße erzwingen. Alle deutschen und englischen Beschriftungen einschließlich Fehler-/Erfolgsstatus prüfen.
- Nach tatsächlichem Laden der verwendeten Webfonts einmal neu messen; der feste 100-ms-Timer ist dafür kein zuverlässiges Signal.
- `ResizeObserver`-Rückkopplungen vermeiden, indem Messung und Schreiben getrennt werden und identische Ergebnisse keine neuen Schreibzugriffe auslösen.
- `window.resize`, `visualViewport.resize`, Orientierung und Sichtbarkeit in einen gemeinsamen Aktualisierungspfad führen.
- Partikel bei Resize wiederverwenden. Ein Ein-/Ausblenden der mobilen Adressleiste soll nicht alle Partikel entfernen und neu erzeugen. Neuverteilung nur bei relevanten Geometrieänderungen.

Ein reines CSS-Schriftgrößenmodell ist eine optionale zweite Stufe, sofern alle vorhandenen Texte zuverlässig hineinpassen. Keine allgemeine Komponentenarchitektur dafür einführen.

**Abnahme:** Keine ResizeObserver-Schleifenwarnungen, keine abgeschnittenen Beschriftungen nach Schriftladen/Zoom und deutlich weniger Layoutarbeit bei Resize.

## 5. Grafikflächen, Schatten und Layer prüfen

- `body::after` legt einen unscharfen radialen Lichtschein über eine große Fläche. Prüfen, ob ein begrenztes Element um die Krone oder ein weicherer Gradient ohne `blur(8px)` gleichwertig aussieht.
- Die beiden Wellenflächen sind jeweils `200vh` hoch, bewegen sich aber nur um 160 px. Eine viewportbezogene Fläche mit ausreichendem Überstand testen. Die Texturphase explizit erhalten: Eine reine Höhenänderung kann die sichtbaren Wellen verschieben. Keine Lücken an den Rändern bei Rotation oder kurzen Fenstern.
- Doppelte Drop-Shadows an Krone/Energie und Blur an Partikeln einzeln vereinfachen. Zuerst Schatten zusammenlegen oder Blur reduzieren, nicht pauschal alle Effekte entfernen.
- `will-change` auf tatsächlich notwendige Eigenschaften begrenzen. Statische Filter nicht vorsorglich überall markieren; Layerzahl und Speicherwirkung vorher/nachher prüfen.
- `unified-glow` und animierte Schatten separat profilieren. Bei relevanter Paintlast statisches Leuchten mit einer Opazitätsanimation als Alternative erproben.

Die lokalen SVG-Dateien sind nur wenige Kilobyte groß. Ein vorsorglicher Austausch gegen große Rasterbilder oder Canvas/WebGL ist nicht gerechtfertigt. Ebenso wenig behebt das Minifizieren der HTML-Datei automatisch Ruckler im Dauerbetrieb.

## 6. Bewegungsreduktion und Aufräumen vervollständigen

Die aktuelle Reduced-Motion-Behandlung umfasst nur einen Teil der Dekoration. Krone, Energie und Partikel ebenfalls berücksichtigen. Änderungen der Systemeinstellung während einer Sitzung unterstützen. Ein statisches goldenes Leuchten soll die Gestaltung erhalten.

Die Header-Glow-Initialisierung befindet sich momentan innerhalb des Click-Effects-Blocks, der bei reduzierter Bewegung sofort zurückkehrt. Statische Positionierung vom optionalen Klick-Effekt trennen.

Ein gemeinsamer Lebenszyklus für Dekoration soll Sichtbarkeit und Bewegungspräferenz berücksichtigen. Auch später eintreffende Resize-Ereignisse dürfen im versteckten Dokument keine Partikelsysteme wieder aufbauen. Bei Rückkehr nur notwendige Geometrie nachholen. `pagehide`/`pageshow` und Wiederherstellung aus dem Browsercache prüfen; keine doppelten Listener oder Partikel erzeugen.

Klick-Effekte erzeugen pro Klick DOM-Knoten und Bereinigungstimer. Eine kleine Obergrenze für gleichzeitig aktive Bursts vorsehen; bei schnellen Klickfolgen zusätzliche Effekte auslassen. `animationend`-Bereinigung und einen robusten Fallback behalten. Verborgene oder abgebrochene Animationen dürfen keine Elemente dauerhaft zurücklassen.

Einen zusätzlichen sichtbaren „Sparmodus“ erst erwägen, wenn die vereinfachte Standarddarstellung auf realen Geräten weiterhin Probleme verursacht. Keine dauernde Leistungsüberwachung einbauen, die selbst regelmäßig Arbeit verursacht.

## 7. Kleine strukturelle Bereinigung

Die beiden nahezu identischen Z-Index-Blöcke für `.header-energy` finden im aktuellen Markup keine entsprechenden Elemente. Nach Referenzprüfung entfernen. Doppelte Regeln für Partikel/Klick-Effekte unter Wahrung der wirksamen Kaskade zusammenführen. Veraltete Kommentare wie der behauptete `uiBusy`-Schutz korrigieren.

`EnergyParticles.init()` bei wiederholter Ausführung idempotent machen, bevor es in einen gemeinsamen Lebenszyklus aufgenommen wird. Ungenutzte Hilfsfunktionen erst nach Referenzprüfung entfernen. Diese Bereinigung verbessert vor allem Wartbarkeit; sie ist kein Ersatz für die Renderoptimierung.

Die Datei kann vorerst eigenständig bleiben. Ein Aufteilen in mehrere Dateien lohnt sich nur, wenn die Umsetzung sonst schwer prüfbar wird; ein umfassender Architekturrefactor ist aktuell nicht erforderlich.

## Umsetzung und Abnahme

In kleinen, getrennt prüfbaren Schritten vorgehen:

1. Ausgangsmessung und Stabilitätskorrekturen.
2. Lichtschein umstellen und isoliert vergleichen.
3. Kronenpartikel vereinfachen und erneut vergleichen.
4. Resize/Textmessung bündeln, danach nur bei weiterem Bedarf Grafikflächen/Filter reduzieren.
5. Reduced Motion, Lebenszyklus und Bereinigung abschließen.

Nach jedem funktionalen Schritt `node --test tests/*.test.cjs` ausführen. Gezielt Tests für Speicher-/Clipboard-Ausfälle, erhaltenen Infomodus, UTC-Tageswechsel, wiederholte Initialisierung und abgebrochene Sprachwechsel ergänzen. Für Renderverhalten sind Browserprüfungen erforderlich; Node-Mocks reichen dafür nicht aus.

**Abschlusskriterien:**

- Suchstrings bleiben für dieselbe Sprache und denselben Zeitpunkt identisch; die bestehenden Suchtests bestehen.
- Keine unbehandelten Ausnahmen bei den beschriebenen Fehler- und Interaktionsfällen.
- Unsichtbare Dokumente betreiben keine wiederkehrende dekorative JavaScript-Arbeit; Rückkehr und Datumsaktualisierung funktionieren.
- Keine dauerhaft anwachsende Zahl von Effektknoten oder Listenern nach wiederholten Interaktionen und Ruhephasen.
- Als Messziel mindestens 20 % weniger Main-Thread-Arbeit im sichtbaren Leerlauf auf dem Referenzgerät, ohne schlechtere Framezeiten. Bei überwiegend GPU-limitierter Ausgangslage stattdessen eine reproduzierbare Verbesserung der ausgelassenen Frames nachweisen und die abweichende Metrik begründen. Diese Werte sind Ziele, keine Zusagen.
- Farbe, Lesbarkeit, Krone und grundlegender Animationscharakter bleiben erhalten. Einzelne optische Kompromisse anhand von Vorher/Nachher-Aufnahmen bewerten; Varianten ohne nachvollziehbaren Nutzen verwerfen.

Empfohlener erster Umsetzungsschritt nach Freigabe dieses Plans: Stabilitätskorrekturen und der feste Lichtschein mit Transform-/Opazitätsanimation. Das bietet einen klar begrenzten Eingriff und eine gut messbare erste Vergleichsstufe.
