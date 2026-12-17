import type { Metadata } from "next";
import Link from "next/link";

import { EdgeStyleDemo } from "@/components/demos/edge-style-demo";
import { ProgressiveDemo } from "@/components/demos/progressive-demo";
import { CodeBlock } from "@/components/docs/code-block";
import { DocHeading } from "@/components/docs/doc-heading";
import { DocPage } from "@/components/docs/doc-page";
import { PropList } from "@/components/docs/prop-list";

const lead = "Blurs what's behind it, strongest at one edge. For headers and tab bars.";

const metadata: Metadata = { title: "ProgressiveBlurView", description: lead };

function ProgressiveBlurViewPage() {
	return (
		<DocPage href="/docs/progressive-blur-view" title="ProgressiveBlurView" lead={lead}>
			<EdgeStyleDemo />

			<DocHeading id="usage">Usage</DocHeading>
			<CodeBlock
				code={`import { ProgressiveBlurView } from 'expo-backdrop';

<ProgressiveBlurView
  edge="top"
  style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 120, pointerEvents: 'none' }}
/>`}
			/>
			<p>
				Render it after the scroll view it covers, and set{" "}
				<code>pointerEvents: &apos;none&apos;</code> so touches reach the content underneath.
			</p>

			<DocHeading id="scrolling">While scrolling</DocHeading>
			<ul>
				<li>
					It finds the scroll view behind it by itself. The blur stays hidden until content goes
					under its edge, then fades in.
				</li>
				<li>
					During a fast scroll it swaps to a plain gradient, then returns to the blur as the list
					slows. Set <code>scrollFallback</code> to <code>false</code> to keep the blur on.
				</li>
			</ul>

			<DocHeading id="hard-edge">Hard edge</DocHeading>
			<p>
				With <code>edgeStyle=&quot;hard&quot;</code> the view ends at a hairline instead of fading
				out, like the hard scroll edge on iOS 27. The blur grows from that line towards the edge,
				under an even wash of color. <code>scrollFallback</code> and <code>fallbackColor</code> have
				no effect.
			</p>

			<DocHeading id="try-it">Try it</DocHeading>
			<p>Scroll the photo, and change the props to see what each one does.</p>
			<div className="mt-5">
				<ProgressiveDemo />
			</div>

			<DocHeading id="props">Props</DocHeading>
			<PropList
				props={[
					{
						name: "edge",
						type: "'top' | 'bottom' | 'left' | 'right'",
						default: "'top'",
						description: "Where the blur is strongest.",
					},
					{
						name: "edgeStyle",
						type: "'soft' | 'hard'",
						default: "'soft'",
						description: "How the blur ends: fading out, or cut off at a hairline.",
					},
					{
						name: "intensity",
						type: "number",
						default: "25 iOS, 50 Android",
						description: (
							<>
								Strength at the blurred edge, from 0 to 100. With a hard edge the default is 25 on
								both platforms, and it looks the same on each.
							</>
						),
					},
					{
						name: "startOffset",
						type: "number",
						default: "0",
						description:
							"How much of the view stays at full strength before the fade begins, from 0 to 1, measured from the blurred edge.",
					},
					{
						name: "tint",
						type: "BlurTint",
						default: "'systemUltraThinMaterial'",
						description: (
							<>
								The material the blur is made of. See <Link href="/docs/tints">all the tints</Link>.
							</>
						),
					},
					{
						name: "tintColor",
						type: "ColorValue",
						description: (
							<>
								A wash over the blur. A soft edge uses the page background at 85%; a hard edge uses
								near-white or near-black at 80%. Pass <code>&apos;transparent&apos;</code> to turn
								it off.
							</>
						),
					},
					{
						name: "scrollFallback",
						type: "boolean",
						default: "true",
						description: "Swap to a gradient while the list behind scrolls fast.",
					},
					{
						name: "fallbackColor",
						type: "ColorValue",
						description: "The color of that gradient. Uses the page background unless you set it.",
					},
				]}
			/>
			<p>
				For a full screen with a header, read <Link href="/docs/scroll-edges">Scroll edges</Link>.
			</p>
		</DocPage>
	);
}

export { metadata };
export default ProgressiveBlurViewPage;
