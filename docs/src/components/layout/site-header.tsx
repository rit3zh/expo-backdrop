import Link from "next/link";

import { ThemeSwitcher } from "@/components/theme-switcher";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import type { SiteChromeProps } from "@/typings";

import { SiteNav } from "./site-nav";
import { SoundToggle } from "./sound-toggle";

function SiteHeader({ className }: SiteChromeProps) {
	return (
		<header className={cn("mx-auto flex h-16 items-center justify-between px-6", className)}>
			<Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
				<span aria-hidden className="relative block h-2.5 w-4">
					<span className="absolute top-0 right-0 size-2.5 rounded-full bg-foreground opacity-60 blur-[2px]" />
					<span className="absolute top-0 left-0 size-2.5 rounded-full bg-foreground" />
				</span>
				{siteConfig.name}
			</Link>
			<div className="flex items-center gap-1">
				<SiteNav />
				<SoundToggle />
				<ThemeSwitcher className="sm:ml-2" />
			</div>
		</header>
	);
}

export { SiteHeader };
