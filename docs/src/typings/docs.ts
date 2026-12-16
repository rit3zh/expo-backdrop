import type { ReactNode } from "react";

import type { glyphs } from "@/config/glyphs";

interface DocsPageLink {
	title: string;
	href: string;
}

/** A group of pages in the docs rail. */
interface DocsSection {
	title: string;
	icon: keyof typeof glyphs;
	pages: DocsPageLink[];
}

interface DocPageProps {
	/** The page's own href: it finds the previous and next pages from it. */
	href: string;
	title: string;
	lead: string;
	children: ReactNode;
}

/** A section heading: `id` is the anchor the table of contents links to. */
interface DocHeadingProps {
	id: string;
	children: ReactNode;
}

type CodeLanguage = "tsx" | "sh";

interface CodeBlockProps {
	code: string;
	lang?: CodeLanguage;
	/** A file name shown faint above the code. */
	filename?: string;
}

interface CodeTab {
	label: string;
	code: string;
}

interface CodeTabsProps {
	tabs: CodeTab[];
}

interface DocTableProps {
	columns: string[];
	rows: ReactNode[][];
}

interface DocNoteProps {
	children: ReactNode;
}

interface PropDefinition {
	name: string;
	type: string;
	/** Left out when the prop has no default. */
	default?: string;
	description: ReactNode;
}

interface PropListProps {
	props: PropDefinition[];
}

export type {
	CodeBlockProps,
	CodeLanguage,
	CodeTab,
	CodeTabsProps,
	DocHeadingProps,
	DocNoteProps,
	DocPageProps,
	DocsPageLink,
	DocsSection,
	DocTableProps,
	PropDefinition,
	PropListProps,
};
