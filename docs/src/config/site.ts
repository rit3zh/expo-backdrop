import type { SiteConfig, Theme } from "@/typings";

const siteConfig: SiteConfig = {
	name: "expo-backdrop",
	title: "expo-backdrop · Native blur for Expo",
	description:
		"Native blur views for Expo and React Native. Blur what's behind a view, blur its content, or fade the blur out from one edge, on iOS and Android.",
	url: process.env.NEXT_PUBLIC_SITE_URL,
	repo: "https://github.com/rit3zh/expo-backdrop",
	npm: "https://www.npmjs.com/package/expo-backdrop",
	nav: [
		{ label: "Docs", href: "/docs", icon: "docs" },
		{ label: "GitHub", href: "https://github.com/rit3zh/expo-backdrop", icon: "github" },
	],
};

/** The page background in each theme, for the browser's own bars. */
const themeColors: Record<Theme, string> = { light: "#ffffff", dark: "#0a0a0a" };

export { siteConfig, themeColors };
