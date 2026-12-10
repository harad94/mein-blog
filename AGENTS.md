# AGENTS.md – Blog „Der kultivierte Mann"

Stehender Kontext für Vibe — gilt für jede Sitzung in diesem Repo, nicht jedes Mal neu erfragen.

## Pipeline Blog → Homepage (kanonisch)

1. Blog-Texte liegen in der **Notion-Datenbank „Der kultivierte Mann"**. Entwürfe werden als Notion-Seiten angelegt; Hannes verschiebt sie selbst in die Datenbank.
2. Die Homepage wird daraus gebaut: **Astro-Projekt in `/Users/hannes/mein-blog`** (webtrotion Astro-Notion-CMS, `astro build` → `dist/`, Deploy der Homepage). Dev-Server: `npm run dev`, lokaler Build: `npm run build-local`.
3. Nach inhaltlichen Änderungen an Notion-Seiten: lokal bauen und deployen, damit die Homepage aktuell ist.

## Stimme von Hannes (Pflichtlektüre vor jedem Text)

- **Voice-Profil:** `/Users/hannes/Podcast/00_Podcast-Profil/stimme-learnings.md` — lebende Sammelstelle seiner Handschrift (Vorher-Nachher-Paare aus seinen eigenen Änderungen). Prozess-/Qualitätsregeln: `/Users/hannes/Podcast/99_Verwaltung/MISTRAL.md`.
- **Workflow:** Vor jedem neuen Text `stimme-learnings.md` lesen und den Entwurf dagegen abgleichen (Ansprache, Satzbau, Wortwahl, Zahlen, Anfänge/Schlüsse, Negativliste). Nach jeder Überarbeitung durch Hannes die Learnings mit neuem Vorher-Nachher-Paar pflegen; Lieferfassung nie überschreiben; Stand-Zeile aktualisieren.
