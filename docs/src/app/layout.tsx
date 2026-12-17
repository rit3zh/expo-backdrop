import type { Metadata, Viewport } from "next";

import { ClickSounds } from "@/components/layout/click-sounds";
import { MotionProvider } from "@/components/layout/motion-provider";
import { PageEdge } from "@/components/layout/page-edge";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { siteConfig, themeColors } from "@/config/site";

import "allo-font";
import "./globals.css";

const metadata: Metadata = {
	metadataBase: siteConfig.url ? new URL(siteConfig.url) : undefined,
	title: { default: siteConfig.title, template: `%s · ${siteConfig.name}` },
	description: siteConfig.description,
	applicationName: siteConfig.name,
	authors: [{ name: "Ritesh", url: "https://github.com/rit3zh" }],
	keywords: ["expo", "react native", "blur", "progressive blur", "backdrop", "ios", "android"],
	// Titles, descriptions and the image are filled in from each page and `opengraph-image.png`.
	openGraph: { type: "website", siteName: siteConfig.name, locale: "en_US" },
	twitter: { card: "summary_large_image" },
};

const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: themeColors.light },
		{ media: "(prefers-color-scheme: dark)", color: themeColors.dark },
	],
};

function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		// next-themes sets `data-theme` before React sees the page, so the two differ on purpose.
		<html lang="en" suppressHydrationWarning>
			<body className="min-h-dvh">
				<ThemeProvider>
					<MotionProvider>{children}</MotionProvider>
					<PageEdge />
					<ClickSounds />
				</ThemeProvider>
			</body>
		</html>
	);
}

export { metadata, viewport };
export default RootLayout;
