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
