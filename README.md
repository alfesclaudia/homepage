# Claudia Alfes · Homepage

Die fertige Website liegt unter `docs/`. Öffne `docs/index.html` direkt im Browser. Es sind weder eine Installation noch ein Build erforderlich.

## Inhalte ändern

- Die englischen Texte und alle angezeigten Publikationen stehen in `docs/index.html`. Die deutschen Kommentare im Quelltext markieren die Abschnitte.
- Für einen neuen Artikel den ersten vollständigen Block `<article class="paper">…</article>` unter `id="papers"` kopieren und oberhalb der bisherigen Einträge einsetzen. Datum im `time`-Element, Titel, Autoren, Quelle, arXiv-Nummer und Linkziele anpassen. Jahresfilter und Trefferzahl entstehen automatisch. Gib jeweils das Jahr der Publikation bzw. der Vorabfassung an.
- Vorhandene Tagungsadressen liegen unter `docs/home/`. Die frühere Google-Sites-Startadresse `/home` führt zur Hauptseite.
- `docs/assets/` enthält das Porträt und die beiden SVG-Grafiken. Bei einem Bildwechsel bitte auch die Bildnachweise in der Hauptseite und in `docs/impressum.html` ändern.
- `docs/style.css` regelt das Layout. `docs/main.js` steuert die Filter und das Menü. Die Inhalte bleiben ohne JavaScript lesbar.

## GitHub Pages

In den Repository-Einstellungen unter **Pages** die Option **Deploy from a branch** wählen, anschließend **main** und **/docs** speichern. GitHub zeigt die Adresse der Website an. Eine eigene Domain erst nach dem erfolgreichen Test verknüpfen. Die von GitHub erzeugte CNAME-Datei beim nächsten Pull übernehmen und beibehalten.

Vor jeder Änderung in GitHub Desktop **Fetch origin** und ggf. **Pull origin** wählen. Änderungen lokal prüfen, dann **Commit to main** und **Push origin**. Nur Material einchecken, das veröffentlicht werden darf.

Das Porträt stammt von der bisherigen Homepage. Bildnachweis © Universität Bielefeld / Michael Adamski.
