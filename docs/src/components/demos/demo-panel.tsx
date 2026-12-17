import { CopyButton } from "@/components/ui/copy-button";
import { cn } from "@/lib/cn";
import { demoSource } from "@/lib/demo-code";
import type { DemoPanelProps } from "@/typings";

import { LiveCode } from "./live-code";

/** A live demo: the effect, its controls, and the JSX that makes it. */
function DemoPanel({
	canvas,
	canvasClassName,
	controls,
	code,
	matches = "iOS",
	caption = `Your browser draws this to match ${matches}. On a device, the native views do the blurring.`,
}: DemoPanelProps) {
	return (
		<figure>
			<div className="overflow-hidden rounded-[24px] bg-surface [--glass-surface:var(--surface)]">
				<div className={cn("h-[22rem] overflow-hidden rounded-[24px]", canvasClassName)}>
					{canvas}
				</div>
				<div className="flex flex-col gap-1 px-5 py-3.5">{controls}</div>
				<div className="group relative mx-5 border-t border-border">
					<pre className="overflow-x-auto py-4 font-mono text-[13px] leading-[1.7] tracking-[-0.01em] text-foreground">
						<LiveCode {...code} />
					</pre>
					<CopyButton
						reveal
						value={demoSource(code)}
						className="absolute top-2.5 -right-2.5 bg-surface"
					/>
				</div>
			</div>
			<figcaption className="mt-2.5 px-1 text-[13px] text-faint">{caption}</figcaption>
		</figure>
	);
}

export { DemoPanel };
