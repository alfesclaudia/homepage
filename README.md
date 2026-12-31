# Claudia Alfes · Homepage

Die fertige Website liegt unter `docs/`. Öffne `docs/index.html` direkt im Browser. Es sind weder eine Installation noch ein Build erforderlich.

## Inhalte ändern

- Die englischen Texte und alle angezeigten Publikationen stehen in `docs/index.html`. Die deutschen Kommentare im Quelltext markieren die Abschnitte.
- Für einen neuen Artikel den ersten vollständigen Block `<article class="paper">…</article>` unter `id="papers"` kopieren und oberhalb der bisherigen Einträge einsetzen. Datum im `time`-Element, Titel, Autoren, Quelle, arXiv-Nummer und Linkziele anpassen. Gib jeweils das Jahr der Publikation bzw. der Vorabfassung an.
- Vorhandene Tagungsadressen liegen unter `docs/home/`. Die frühere Google-Sites-Startadresse `/home` führt zur Hauptseite.
- `docs/assets/` enthält das Porträt und das Logo. Bei einem Bildwechsel bitte auch die Bildnachweise in der Hauptseite und in `docs/impressum.html` ändern.
- `docs/style.css` regelt das Layout. `docs/main.js` steuert das Menü und ergänzt die Linkbeschriftungen für Screenreader. Die Inhalte bleiben ohne JavaScript lesbar.

## Mathematisches Motiv

Das Logo auf der Poincaré-Scheibe zeigt den modular invarianten Betrag \(y^6 |\Delta(\tau)|\) für \(y=\operatorname{Im}\tau\). Die Berechnung verwendet die Produktformel der normierten Spitzenform vom Gewicht 12 und die Abbildung \(\tau=1/2+(i\sqrt{3}/2)(1-iw)/(1+iw)\). Die vier Farbstufen reichen von Weiß für die niedrigsten Werte über zwei Blautöne bis zu Himmelblau für die höchsten Werte.

Das Logo liegt als fertige PNG-Datei vor. Die Startseite verwendet zusätzlich die Favicons `docs/favicon.svg` und `docs/favicon.ico`. Der optionale Befehl `node tools/delta.mjs` im Projektordner berechnet das Logo mit Node.js ab Version 22.2 neu. Für die Anzeige und für GitHub Pages ist dieser Schritt nicht nötig.

## GitHub Pages

In den Repository-Einstellungen unter **Pages** die Option **Deploy from a branch** wählen, anschließend **main** und **/docs** speichern. GitHub zeigt die Adresse der Website an. Eine eigene Domain erst nach dem erfolgreichen Test verknüpfen. Die von GitHub erzeugte CNAME-Datei beim nächsten Pull übernehmen und beibehalten.

Vor jeder Änderung in GitHub Desktop **Fetch origin** und ggf. **Pull origin** wählen. Änderungen lokal prüfen, dann **Commit to main** und **Push origin**. Nur Material einchecken, das veröffentlicht werden darf.

Das Porträt stammt von der bisherigen Homepage. Bildnachweis © Universität Bielefeld / Michael Adamski.
