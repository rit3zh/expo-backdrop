import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import type { SiteChromeProps } from "@/typings";

function SiteFooter({ className }: SiteChromeProps) {
	return (
		<footer
			className={cn(
				"mx-auto flex h-20 items-center justify-between px-6 text-[13px] text-muted-foreground",
				className,
			)}
		>
			<span>MIT © 2026 Ritesh</span>
			<a href={siteConfig.npm} className="transition-colors hover:text-foreground">
				npm
			</a>
		</footer>
	);
}

export { SiteFooter };
