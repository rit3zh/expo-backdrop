import type { Metadata, Viewport } from "next";

import { ClickSounds } from "@/components/layout/click-sounds";
import { MotionProvider } from "@/components/layout/motion-provider";
import { PageEdge } from "@/components/layout/page-edge";
import { siteConfig } from "@/config/site";

import "allo-font";
import "./globals.css";

const title = `${siteConfig.name} · Native blur for Expo`;

const metadata: Metadata = {
	title: { default: title, template: `%s · ${siteConfig.name}` },
	description: siteConfig.description,
	icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
	openGraph: {
		type: "website",
		siteName: siteConfig.name,
		title,
		description: siteConfig.description,
	},
};

const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#ffffff" },
		{ media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
	],
};

function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en">
			<body className="min-h-dvh">
				<MotionProvider>{children}</MotionProvider>
				<PageEdge />
				<ClickSounds />
			</body>
		</html>
	);
}

export { metadata, viewport };
export default RootLayout;
