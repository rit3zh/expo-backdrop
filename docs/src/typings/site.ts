import type { ReactNode } from "react";

import type { navGlyphs } from "@/config/glyphs";

type NavGlyph = keyof typeof navGlyphs;

interface NavItem {
	label: string;
	href: string;
	icon: NavGlyph;
}

interface NavIconProps {
	name: NavGlyph;
	active: boolean;
}

interface SiteConfig {
	name: string;
	/** The home page's title, and the fallback for pages without one. */
	title: string;
	description: string;
	/** Where the site is deployed. Link previews need it to find the image. */
	url?: string;
	repo: string;
	npm: string;
	nav: NavItem[];
}

type Theme = "light" | "dark";

interface SiteChromeProps {
	className?: string;
}

interface LeadParagraphProps {
	/** The opening sentence, in ink. */
	lead: ReactNode;
	children: ReactNode;
	/** Make the lead sentence the page's `h1`. */
	heading?: boolean;
	className?: string;
}

export type { LeadParagraphProps, NavIconProps, NavItem, SiteChromeProps, SiteConfig, Theme };
