import type { Metadata } from "next";
import Link from "next/link";

import { TintGrid } from "@/components/demos/tint-grid";
import { CodeBlock } from "@/components/docs/code-block";
import { DocHeading } from "@/components/docs/doc-heading";
import { DocPage } from "@/components/docs/doc-page";

const lead = "The materials you can lay over a blur with the tint prop.";

const metadata: Metadata = { title: "Tints", description: lead };

function TintsPage() {
	return (
		<DocPage href="/docs/tints" title="Tints" lead={lead}>
			<TintGrid />
			<p className="mt-4! text-[13px] text-faint">
				These match the iOS materials. The ones without a suffix follow your light or dark mode.
				Android draws each name as a fixed color over its blur instead.
			</p>

			<DocHeading id="choosing">Choosing one</DocHeading>
			<ul>
				<li>
					<code>systemUltraThinMaterial</code> to <code>systemThickMaterial</code> go from the most
					see-through to the least. <code>systemChromeMaterial</code> is meant for bars.
				</li>
				<li>
					On iOS, materials without a suffix follow light and dark mode. Add <code>Light</code> or{" "}
					<code>Dark</code>, as in <code>systemThinMaterialDark</code>, to pin one.
				</li>
				<li>
					On Android every tint is a fixed color, so switch it yourself when the theme changes.
				</li>
			</ul>
			<CodeBlock
				code={`const scheme = useColorScheme();
const tint = scheme === 'dark' ? 'systemMaterialDark' : 'systemMaterialLight';

<BlurView tint={tint} />`}
			/>

			<DocHeading id="custom">Your own color</DocHeading>
			<p>
				When no material fits, set <code>tintColor</code> to a see-through color:
			</p>
			<CodeBlock code={`<BlurView tintColor="rgba(79, 154, 108, 0.35)" />`} />
			<p>
				Both <Link href="/docs/blur-view#props">BlurView</Link> and{" "}
				<Link href="/docs/progressive-blur-view#props">ProgressiveBlurView</Link> take it.
			</p>
		</DocPage>
	);
}

export { metadata };
export default TintsPage;
