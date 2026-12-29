# AOG Field Editor

Editor im Browser für Felder von AgOpenGPS. Reines HTML, CSS und JavaScript ohne Build, Karte mit Leaflet. Der Ordner heißt noch `aog-feldeditor`, das Repository `aog-field-editor`.

- Anforderungen und offene Punkte: `docs/ANFORDERUNGEN.md`
- Funktionen und Aufbau des Codes: `README.md`, deutsch `README.de.md`

## Befehle

- `node tools/build-single.js <Ziel.html>`: alles in eine Datei, auch als Testkopie für den Nutzer
- `node tools/stamp.js`: vor jedem Commit, der auf `main` geht, sonst laden Browser alte Dateien
- Es gibt keine Tests im Projekt. Geprüft wird im unsichtbaren Edge: Einzeldatei bauen, Prüfskript einfügen, Ergebnis mit `--dump-dom` lesen, dazu Bildschirmfotos.

## Projektregeln

- Mit dem Nutzer Deutsch, Code und Commits Englisch, Oberfläche und README immer Deutsch und Englisch.
- `Dokumente\AgOpenGPS` enthält die echten Felder des Nutzers: nur lesen, nie schreiben. Tests, die speichern, laufen mit einer Kopie im temporären Ordner.
- Das Repository ist öffentlich: keine echten Felddaten, Koordinaten oder privaten Angaben.
- Gearbeitet wird auf dem Branch `flags`. Ein Push auf `main` veröffentlicht sofort die Webseite: `git push origin flags:main`, danach `git branch -f main flags`.
- Die Dateien in `js/` werden der Reihe nach geladen und teilen sich ihre Funktionen.
- Berechnungen und Dateiformate richten sich nach dem Quellcode von AgOpenGPS.
- Texte für das Forum auf Englisch, kurz und im Ton des Nutzers.

## Arbeitsweise

Eine Session plant und entwickelt. Die Abnahme macht immer der Subagent `abnahme`.

1. **Planen:** Bei größeren Aufgaben zuerst die Anforderungen ergänzen und einen kurzen Plan nennen, dann direkt loslegen. Nachfragen nur, wenn eine Entscheidung schwer rückgängig zu machen ist oder die Anforderung zwei Deutungen zulässt.
2. **Entwickeln:** In kleinen Schritten. Vor der Abnahme die neue Funktion und die berührten Funktionen im unsichtbaren Browser prüfen, ohne Fehler in der Konsole.
3. **Abnehmen:** Nach jeder fertigen Funktion und vor jeder Veröffentlichung `abnahme` starten.
   - Zusammengehörige Schritte als ein Paket abnehmen lassen, nicht jeden Commit einzeln.
   - Kleine, eindeutige Korrekturen (höchstens 2 Dateien und etwa 30 Zeilen, keine neue Funktion, nichts an Bedienablauf, Datenformat, Schaltverhalten oder Sicherheit) sammeln und spätestens vor der Veröffentlichung gemeinsam abnehmen lassen. Reine Textänderungen brauchen keine Abnahme.
   - Im Auftrag stehen nur: was abzunehmen ist, die Nummern der Anforderungen und der Stand in git. Keine Einschätzung, keine Begründung, kein Hinweis auf bekannte Schwächen des Tests.
   - Jede Abnahme ist ein neuer Subagent, nie ein fortgesetzter.
4. **Nachbessern:** Blockierende und wichtige Mängel beheben, dann neu abnehmen lassen: die behobenen Mängel und was die Korrektur berührt. Nach drei erfolglosen Runden anhalten und den Stand berichten.
5. **Berichten:** Das Ergebnis der Abnahme unverändert weitergeben, auch "nicht geprüft". Hältst du einen Mangel für falsch, sag es dazu, statt ihn wegzulassen.
6. **Abschließen:** Nach einem fertigen Paket offene Punkte in `docs/ANFORDERUNGEN.md` eintragen und dem Nutzer sagen, dass er `/clear` ausführen kann.

Nur mit ausdrücklichem Okay des Nutzers: Push, Veröffentlichung, Beiträge im Forum, Anlegen oder Löschen von Repositorys, Schreiben in `Dokumente\AgOpenGPS`. Der Subagent arbeitet nur mit kopierten oder erfundenen Feldern. Tests in AgOpenGPS selbst macht der Nutzer, sie werden getrennt berichtet.

Skills:

- Vor größeren Aufgaben kurz prüfen, ob ein installierter Skill passt, und ihn dann verwenden. In einem Satz sagen, welcher. Passt keiner, ohne Kommentar weitermachen.
- Einen fehlenden Skill nur bei echtem Bedarf vorschlagen, höchstens einmal: Name, Quelle, Nutzen. Fremde Skills nie ohne Zustimmung installieren, vorher Inhalt und Skripte lesen.
- Wiederholt sich ein Ablauf immer wieder, einen eigenen Skill dafür vorschlagen.

Anforderungen und diese Datei:

- Anforderungen konkret und prüfbar schreiben. Nicht "schnell", sondern "lädt in unter 2 Sekunden". Ist etwas schwammig, nachfragen oder als Annahme kennzeichnen.
- Anforderungen werden nicht abgeschwächt, damit eine Abnahme besteht. Das entscheidet der Nutzer.
- Diese Datei kurz halten: nur Regeln, die in jeder Session gelten. Veraltetes nach Rückfrage entfernen.
