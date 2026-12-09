import { getDataSource } from "@/lib/notion/client";
import type { FileObject } from "@/lib/interfaces";
import type { SiteConfig } from "@/types";
import { AUTHOR, WEBMENTION_LINK, HOME_PAGE_SLUG, CUSTOM_DOMAIN } from "@/constants";

const tl = "",
	ds = "";
const database = await getDataSource();

const siteTitle = tl ? `${tl} - ${database.Title}` : database.Title;
const siteDescription = ds ? ds : database.Description;

export const siteInfo: SiteConfig = {
	title: siteTitle,
	description: siteDescription,
	author: AUTHOR,
	lang: "de",
	homePageSlug: HOME_PAGE_SLUG,
	// Meta property, found in src/components/BaseHead.astro L:42
	ogLocale: "de_DE",
	// Date.prototype.toLocaleDateString() parameters, found in src/utils/date.ts.
	date: {
		locale: "de-DE",
		options: {
			day: "numeric",
			month: "short",
			year: "numeric",
		},
	},
	webmentions: {
		link: WEBMENTION_LINK,
		// link: "https://webmention.io/astro-cactus.chriswilliams.dev/webmention",
		// site: "https://astro-cactus.chriswilliams.dev/",
	},
	// Eigenes Logo (Zylinder + M) statt des Notion-Datenbank-Icons – absolute URL nötig für OG-Image-Generierung (satori)
	logo: {
		Type: "external",
		Url: `https://${CUSTOM_DOMAIN || "der-kultivierte-mann.de"}/logo.svg`,
	} as unknown as FileObject,
};
