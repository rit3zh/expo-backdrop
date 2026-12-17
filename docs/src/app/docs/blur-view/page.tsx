import type { Metadata } from "next";
import Link from "next/link";

import { BlurViewDemo } from "@/components/demos/blur-view-demo";
import { CodeBlock } from "@/components/docs/code-block";
import { DocHeading } from "@/components/docs/doc-heading";
import { DocPage } from "@/components/docs/doc-page";
import { PropList } from "@/components/docs/prop-list";

const lead = "Blurs what's behind it, evenly. For cards, bars, sheets and buttons.";

const metadata: Metadata = { title: "BlurView", description: lead };

function BlurViewPage() {
	return (
		<DocPage href="/docs/blur-view" title="BlurView" lead={lead}>
			<BlurViewDemo />

			<DocHeading id="usage">Usage</DocHeading>
			<CodeBlock
				code={`import { BlurView } from 'expo-backdrop';

<BlurView intensity={80} tint="systemThinMaterialDark" cornerRadius={24}>
  <Text style={{ color: 'white' }}>Now playing</Text>
</BlurView>`}
			/>
			<p>
				Children are drawn sharp, on top of the blur. Round the corners with{" "}
				<code>cornerRadius</code>, which clips the blur and the children together.
			</p>

			<DocHeading id="props">Props</DocHeading>
			<PropList
				props={[
					{
						name: "intensity",
						type: "number",
						default: "50",
						description: "Blur strength, from 0 to 100.",
					},
					{
						name: "tint",
						type: "BlurTint",
						default: "'default'",
						description: (
							<>
								The material over the blur. See <Link href="/docs/tints">all the tints</Link>.
							</>
						),
					},
					{
						name: "tintColor",
						type: "ColorValue",
						description: (
							<>
								Your own color over the blur. On Android it replaces <code>tint</code>; on iOS
								it&apos;s drawn on top of the material. Give it some transparency, or it hides the
								blur.
							</>
						),
					},
					{
						name: "blurEnabled",
						type: "boolean",
						default: "true",
						description: (
							<>
								Set to <code>false</code> to turn the blur off. The material goes with it. On iOS{" "}
								<code>tintColor</code> stays.
							</>
						),
					},
					{
						name: "cornerRadius",
						type: "number",
						description: "One radius for every corner.",
					},
					{
						name: "cornerRadii",
						type: "BlurViewCornerRadii",
						description: (
							<>
								A radius per corner: <code>topLeft</code>, <code>topRight</code>,{" "}
								<code>bottomRight</code> and <code>bottomLeft</code>. Overrides{" "}
								<code>cornerRadius</code>.
							</>
						),
					},
				]}
			/>

			<DocHeading id="android-props">Android props</DocHeading>
			<p>
				These tune the Android blur and do nothing on iOS. The{" "}
				<Link href="/docs/matching-platforms">matching guide</Link> shows how to use them.
			</p>
			<PropList
				props={[
					{
						name: "blurReductionFactor",
						type: "number",
						default: "4",
						description: (
							<>
								Divides the radius that <code>intensity</code> maps to. Raise it if Android looks
								stronger than iOS.
							</>
						),
					},
					{
						name: "blurRadius",
						type: "number",
						description: (
							<>
								An exact radius in dp, used instead of the one from <code>intensity</code>.
							</>
						),
					},
					{
						name: "downsampleFactor",
						type: "number",
						default: "0",
						description:
							"How much the backdrop shrinks before it's blurred, up to 32. Higher is cheaper and softer. 0 picks a factor from the radius.",
					},
					{
						name: "blurRounds",
						type: "number",
						default: "2",
						description: "Blur passes per frame, from 1 to 15. More is softer and costs more.",
					},
					{
						name: "autoUpdate",
						type: "boolean",
						default: "true",
						description: (
							<>
								Set to <code>false</code> to stop redrawing the blur. Saves work over content that
								never moves.
							</>
						),
					},
				]}
			/>
		</DocPage>
	);
}

export { metadata };
export default BlurViewPage;
