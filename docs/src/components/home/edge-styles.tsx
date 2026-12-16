import Link from "next/link";

import { ProgressiveCanvas } from "@/components/demos/progressive-canvas";
import { CodeBlock } from "@/components/docs/code-block";
import type { EdgeStyle } from "@/typings";

import { LeadParagraph } from "./lead-paragraph";

const styles: { value: EdgeStyle; title: string; detail: string }[] = [
	{ value: "soft", title: "Soft", detail: "Fades out, like iOS 26." },
	{ value: "hard", title: "Hard", detail: "Stops at a hairline, like iOS 27." },
];

const example = `<ProgressiveBlurView
  edge="top"
  edgeStyle="hard"
  style={[styles.blur, { height: headerHeight }]}
/>`;

/** The two ways a progressive blur can end, side by side, and the code for one. */
function EdgeStyles() {
	return (
		<section aria-label="Soft and hard edges">
			<LeadParagraph lead="Two edges.">
				Put a <code className="font-mono text-[0.86em] text-foreground">ProgressiveBlurView</code>{" "}
				over a scroll view and choose how it ends. Scroll either one to compare.
			</LeadParagraph>
			<div className="mt-8 grid gap-x-4 gap-y-8 sm:grid-cols-2">
				{styles.map((style) => (
					<div key={style.value}>
						<div className="h-96 overflow-hidden rounded-[28px] border border-border">
							<ProgressiveCanvas
								photo="cat"
								edge="top"
								edgeStyle={style.value}
								intensity={25}
								startOffset={0}
							/>
						</div>
						<p className="mt-3 px-1 text-sm text-muted-foreground">
							<span className="font-medium text-foreground">{style.title}</span> {style.detail}
						</p>
					</div>
				))}
			</div>
			<div className="doc-body mt-8!">
				<CodeBlock code={example} />
				<p>
					The <Link href="/docs/scroll-edges">scroll edges guide</Link> has the whole screen, header
					included.
				</p>
			</div>
		</section>
	);
}

export { EdgeStyles };
