# AGENTS.md – Blog „Der kultivierte Mann"

Stehender Kontext für Vibe — gilt für jede Sitzung in diesem Repo, nicht jedes Mal neu erfragen.

## Pipeline Blog → Homepage (kanonisch)

1. Blog-Texte liegen in der **Notion-Datenbank „Der kultivierte Mann"**. Entwürfe werden als Notion-Seiten angelegt; Hannes verschiebt sie selbst in die Datenbank.
2. Die Homepage wird daraus gebaut: **Astro-Projekt in `/Users/hannes/mein-blog`** (webtrotion Astro-Notion-CMS, `astro build` → `dist/`, Deploy der Homepage). Dev-Server: `npm run dev`, lokaler Build: `npm run build-local`.
3. Nach inhaltlichen Änderungen an Notion-Seiten: lokal bauen und deployen, damit die Homepage aktuell ist.

## Bilder & Layout (verbindlich, Stand 10.12.2026)

- **Niemals Bilder eigenmächtig ändern** (Banner, Plot, Formate, Austausch) — erst Rückfrage an Hannes. Änderungen nur auf ausdrückliche Anweisung.
- **Standard-Layout Beitragsseite (Theme rendert automatisch):** Titel → Banner (FeaturedImage) → Datum (Publish Date) + Autor → Text. Nicht manuell im Content nachbauen.
- **Banner = FeaturedImage** (Property), **Graphiken im Text = Notion-Bildblöcke** (File-Uploads), nicht externe URLs.
- **Nur PNG/JPG verwenden** — SVG rendert im CMS (webtrotion/sharp) nicht zuverlässig (Banner und Plots als PNG, via `sharp` aus dem Repo konvertieren).
- **Toggles** rendern als `<details>` (per Default zugeklappt). Bei stale Anzeige: Workflow `astro_no_cache.yml` manuell laufen lassen.
- **Reihenfolge Ressort:** gepinnt zuerst, dann Serien-Box (Rank aufsteigend), dann neueste Beiträge (Datum absteigend). Neue Nicht-Serien-Beiträge: kein Rank, Pinned = NO.
- **Tabellen** in Notion als Pipe-Tabellen mit einfachen `|`-Separatorn (keine escaped Pipes `\|`), eine Tabellenzeile pro Zeile.

## Stimme von Hannes (Pflichtlektüre vor jedem Text)

- **Voice-Profil:** `/Users/hannes/Podcast/00_Podcast-Profil/stimme-learnings.md` — lebende Sammelstelle seiner Handschrift (Vorher-Nachher-Paare aus seinen eigenen Änderungen). Prozess-/Qualitätsregeln: `/Users/hannes/Podcast/99_Verwaltung/MISTRAL.md`.
- **Workflow:** Vor jedem neuen Text `stimme-learnings.md` lesen und den Entwurf dagegen abgleichen (Ansprache, Satzbau, Wortwahl, Zahlen, Anfänge/Schlüsse, Negativliste). Nach jeder Überarbeitung durch Hannes die Learnings mit neuem Vorher-Nachher-Paar pflegen; Lieferfassung nie überschreiben; Stand-Zeile aktualisieren.

## Cover-Pipeline (verbindlich ab 12.12.2026)

- **Jeder neue Beitrag bekommt direkt beim Anlegen ein Cover** (Vibe rendert es mit, bevor die Notion-Seite veröffentlicht wird).
- Pipeline: `node scripts/make-cover.mjs <slug> <symbol> "<LABEL>"` im Repo `mein-blog` rendert `public/images/covers/<slug>.svg` (Bearbeitungsquelle) und `<slug>.png` (1600×900 via sharp, für CMS/og).
- **Format: PNG als FeaturedImage/Cover** (SVG rendert im CMS nicht zuverlässig); URL-Muster wie bestehende Beiträge: `https://raw.githubusercontent.com/harad94/mein-blog/main/public/images/covers/<slug>.png` — Datei nach `main` pushen, sonst 404.
- **Bildsprache immer klar erkennbar als Bauhaus / ital. Futurismus:** Palette Creme `#F5EFE3`, Tinte `#0F172A`, Rot `#CE3A28`, Gelb `#F2B705`, Blau `#2563EB`; Canvas 800×450; gelber Kreis oben rechts, zwei Diagonalen, rote Akzentlinie oben links, Bodenleiste mit Dreieck/Quadrat/Kreis, kurzes Label unten rechts (fett, letter-spacing 3, uppercase).
- Template: `public/images/cover-template.svg`; Symbole: `scripts/covers/symbols.json` (neue Symbole erlaubt, müssen ins Raster passen: mittig ca. x 250–540, y 130–330, nicht über die Bodenleiste y>375 und nicht in den gelben Kreis oben rechts).
- **Symbolwahl orientiert sich am Inhalt des Beitrags** (z. B. Waage beim Vergleich, Allokationsbalken bei Portfolio-Gewichtungen, Münze bei Geld/ETF). **Design-Verbesserungen sind ausdrücklich erwünscht** — solange die Bildsprache (Bauhaus / ital. Futurismus) klar erkennbar bleibt.
- Bestehende Cover nicht anfassen (nur auf ausdrückliche Anweisung von Hannes).

## Interne Verlinkung eigener Beiträge (verbindlich ab 18.12.2026)

- **Regel für jeden neuen Beitrag vor Freigabe und Push:** Prüfen, ob im Fließtext andere eigene Beiträge inhaltlich passen (Serienteile, thematisch verwandte Beiträge). Diese Stellen als **unterstrichenen Link auf die öffentliche Beitrags-URL** verlinken, Notion-Syntax: `[<u>Linktext</u>](https://der-kultivierte-mann.de/posts/<slug>/)`. Den Linktext so wählen, dass der Satz unverändert weiterliest (Wortlaut von Hannes nicht ändern).
- **Wichtig (Erfahrung 18.12.2026): Keine Notion-Erwähnungen (`@`-Mention) für Fließtext-Links verwenden.** Notion erzwingt bei Erwähnungen den vollen Seitentitel als Linktext („Teil III: Das Weltportfolio“), das zerreißt den Satzfluss. Erwähnungen nur verwenden, wo der volle Titel grammatikalisch passt (z. B. Listen, Serien-Navigation).
- **Technik (kein Code-Eingriff nötig):** Der Link wird mit `annotation-underline` gerendert und vom Theme als `site-page-link` erkannt. Slugs stehen in der Notion-Property `Specific Slug`.
- **Maß halten:** nur Stellen verlinken, an denen der Verweis dem Leser wirklich weiterhilft (ca. 2–5 pro Beitrag), keine Link-Häufung. Die konkreten Stellen schlägt Vibe vor, Hannes gibt frei (Regel 11: Inhaltliches entscheidet Hannes).
- **Bestehende Beiträge** werden nur auf ausdrückliche Anweisung von Hannes nachverlinkt.
