import { cn } from "@/lib/cn";
import type { InstallCommandProps } from "@/typings";

import { CopyButton } from "./copy-button";

/** A shell command in a capsule, with a button that copies it. */
function InstallCommand({ command, className }: InstallCommandProps) {
	return (
		<div
			className={cn(
				"inline-flex h-11 items-center gap-3 rounded-full bg-surface pr-1.5 pl-[18px] font-mono text-[13px]",
				className,
			)}
		>
			<span aria-hidden className="text-faint select-none">
				$
			</span>
			<code>{command}</code>
			<CopyButton value={command} className="text-muted-foreground" />
		</div>
	);
}

export { InstallCommand };
