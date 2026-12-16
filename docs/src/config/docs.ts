import type { DocsPageLink, DocsSection } from "@/typings";

/** The docs rail, top to bottom. The pager walks the pages in this order. */
const docsSections: DocsSection[] = [
	{
		title: "Begin",
		icon: "rocket",
		pages: [
			{ title: "Overview", href: "/docs" },
			{ title: "Install", href: "/docs/installation" },
		],
	},
	{
		title: "Components",
		icon: "stack",
		pages: [
			{ title: "BlurView", href: "/docs/blur-view" },
			{ title: "GaussianBlurView", href: "/docs/gaussian-blur-view" },
			{ title: "ProgressiveBlurView", href: "/docs/progressive-blur-view" },
			{ title: "ComposeProgressiveBlurView", href: "/docs/compose-progressive-blur-view" },
		],
	},
	{
		title: "Guides",
		icon: "map",
		pages: [
			{ title: "Scroll edges", href: "/docs/scroll-edges" },
			{ title: "Matching platforms", href: "/docs/matching-platforms" },
		],
	},
	{
		title: "Reference",
		icon: "book",
		pages: [
			{ title: "Tints", href: "/docs/tints" },
			{ title: "Types", href: "/docs/types" },
			{ title: "Platform support", href: "/docs/platforms" },
		],
	},
];

/** Every docs page in reading order. */
const docsPages: DocsPageLink[] = docsSections.flatMap((section) => section.pages);

export { docsPages, docsSections };
