"use client";

import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { useEffect } from "react";

import { themeColors } from "@/config/site";

/** The browser's own bars only know the OS's theme, so this tells them which one is showing. */
function BrowserBars() {
	const { resolvedTheme } = useTheme();

	useEffect(() => {
		const color = themeColors[resolvedTheme === "dark" ? "dark" : "light"];
		document
			.querySelectorAll('meta[name="theme-color"]')
			.forEach((meta) => meta.setAttribute("content", color));
	}, [resolvedTheme]);

	return null;
}

/** Follows the OS until the visitor picks a theme, then remembers it. Sets `data-theme`. */
function ThemeProvider({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<NextThemesProvider
			attribute="data-theme"
			defaultTheme="system"
			enableSystem
			disableTransitionOnChange
		>
			<BrowserBars />
			{children}
		</NextThemesProvider>
	);
}

export { ThemeProvider };
