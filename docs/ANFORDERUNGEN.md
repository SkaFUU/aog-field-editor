# Anforderungen

Was der AOG Field Editor können muss. Jeder Punkt ist prüfbar, die Nummern bleiben fest. Neue Punkte kommen ans Ende ihres Abschnitts. „(Annahme)“ heißt: aus Code oder README abgeleitet, vom Auftraggeber nicht ausdrücklich verlangt.

Die einzelnen Werkzeuge beschreibt die [README](../README.de.md). Sie gilt ergänzend: Was dort steht, muss so funktionieren.

## 1 Dateien und Daten

- **A1.1** Der Editor öffnet den Ordner `AgOpenGPS`, listet alle Felder mit Suche und schreibt Änderungen im Format von AgOpenGPS zurück. AgOpenGPS öffnet das gespeicherte Feld ohne Fehler.
- **A1.2** Vor jedem Speichern werden die bisherigen Dateien in einen Unterordner `Backup_<Datum-Zeit>` kopiert. (Annahme)
- **A1.3** Dateien im Feldordner, die der Editor nicht kennt, bleiben unverändert. (Annahme)
- **A1.4** Felddaten verlassen das Gerät nie. Aus dem Internet kommen nur Karten und die Kartenbibliothek. Es gibt keine Nutzungsstatistik.
- **A1.5** Ungespeicherte Änderungen gehen beim Wechsel des Feldes nicht ohne Nachfrage verloren. Ein Feld wird nur nach Nachfrage gelöscht.
- **A1.6** Ein neues Feld lässt sich anlegen, umbenennen und löschen, und AgOpenGPS kann es verwenden.
- **A1.7** Beim Verschieben des Feld-Ursprungs werden alle Dateien mit Ortskoordinaten umgerechnet. In `Elevation.txt` bleiben dabei alle 8 Spalten erhalten, auch wenn AgOpenGPS Easting oder Northing ab 1000 m mit Tausenderkomma geschrieben hat (z. B. `1,234.56` oder `-1,234.56`).

## 2 Werkzeuge

- **A2.1** Grenze: Punkte ziehen, einfügen, löschen, auf Koordinaten, den aktuellen Standort oder eine Fahne setzen. Ausdünnen und „aus Fahrspur“ mit einstellbarer Genauigkeit und Vorschau.
- **A2.2** Teilen und Kombinieren: Schnittpunkte rasten an Grenzpunkten ein und lassen sich nach dem Setzen verschieben. Grenze, Spuren, Fahnen und Fahrgassen werden mit geteilt oder übernommen.
- **A2.3** Spuren: Linie oder Kurve an der Grenze, Seiten automatisch, glätten mit Regler und Zahl, umsortieren, einzeln oder alle löschen. Beim Glätten kann die Grenze mitgehen.
- **A2.4** Vorgewende: rundum oder aus einzelnen Linien, jede mit eigenem Abstand.
- **A2.5** Fahrgassen: entlang einer Linie, zwischen zwei Linien, von der Mitte aus und als Randfahrgasse. Anzahl wird für das ganze Feld vorgeschlagen. Einzelne Stücke lassen sich abschneiden und löschen.
- **A2.6** Vorgewende und Fahrgassen stimmen mit der Berechnung von AgOpenGPS 6.8 überein, Fahrgassen bei echten Feldern auf 2 cm. (Annahme, laut README)
- **A2.7** Messen: Strecke, Fläche und Winkel zwischen zwei Linien, mit Einrasten an Punkten und im rechten Winkel zur Grenze.
- **A2.8** Export als KML, GeoJSON, Shapefile und ISOXML mit Auswahl des Inhalts. Import derselben Formate, ein Export aus dem Editor kommt mit Fahrgassen und Vorgewende richtig zurück.
- **A2.9** Ein anderes Feld oder eine Datei lässt sich überlagern und vergleichen.

## 3 Bedienung

- **A3.1** Aufbau wie in Office: Reiter oben mit den Werkzeugen, Feldliste links, Details rechts. Bearbeiten lässt sich nur, was zum gewählten Reiter gehört.
- **A3.2** Linien, Spuren und Gassen lassen sich direkt auf der Karte auswählen, nicht nur in der Liste. Der Mauszeiger zeigt, was anklickbar ist.
- **A3.3** Zwischenschritte zeigen eine Vorschau, Strg+Z macht den letzten Schritt rückgängig.
- **A3.4** Texte gibt es vollständig auf Deutsch und Englisch, umschaltbar oben.
- **A3.5** Der Umschalter m | ft stellt Anzeige und Eingabefelder um. Die Dateien für AgOpenGPS bleiben immer metrisch.
- **A3.6** Luftbilder: Esri weltweit und amtliche Orthofotos der in der README genannten Länder, dazu eigene Karten.

## 4 Betrieb und Veröffentlichung

- **A4.1** Der Editor läuft in Chrome und Edge ohne Installation, von der Webseite und als einzelne HTML-Datei. In Firefox lassen sich die Dateien von Hand wählen und herunterladen.
- **A4.2** Er lässt sich als App installieren und startet dann auch ohne Internet.
- **A4.3** Nach einer Veröffentlichung lädt der Browser die neuen Dateien ohne Strg+F5.
- **A4.4** `README.md` und `README.de.md` beschreiben jede Funktion und sind inhaltlich gleich.

## Offene Punkte

- **O1** Der ISOXML-Export (nur Grenze und Spuren) wurde noch auf keinem Terminal getestet, es fehlen Rückmeldungen.
- **O2** Im Projekt gibt es keine Tests. Die bisherigen Prüfskripte lagen nur in temporären Ordnern.
- **O3** „Grenze aus Fahrspur“: Das Ergebnis ist angenommen, der Auftraggeber will später eventuell noch bessere Einstellungen.
