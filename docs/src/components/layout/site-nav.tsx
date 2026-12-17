"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

import { NavIcon } from "./nav-icon";

/** The site's top links; the one for the current section reads as current. */
function SiteNav() {
	const pathname = usePathname();
	const [pointed, setPointed] = useState<string | null>(null);

	return (
		<nav aria-label="Site" className="flex items-center gap-1 text-sm">
			{siteConfig.nav.map((item) => {
				const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
				return (
					<Link
						key={item.label}
						href={item.href}
						aria-current={current ? "page" : undefined}
						onPointerEnter={() => setPointed(item.href)}
						onPointerLeave={() => setPointed(null)}
						onFocus={() => setPointed(item.href)}
						onBlur={() => setPointed(null)}
						className={cn(
							"flex items-center gap-1.5 rounded-full px-3 py-1.5 max-sm:px-1.5 transition-colors hover:bg-surface hover:text-foreground",
							current ? "text-foreground" : "text-muted-foreground",
						)}
					>
						<NavIcon name={item.icon} active={current || pointed === item.href} />
						<span className="max-sm:sr-only">{item.label}</span>
					</Link>
				);
			})}
		</nav>
	);
}

export { SiteNav };
