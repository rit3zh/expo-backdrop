import type { Metadata } from "next";
import Link from "next/link";

import { CodeBlock } from "@/components/docs/code-block";
import { DocHeading } from "@/components/docs/doc-heading";
import { DocPage } from "@/components/docs/doc-page";
import { DocTable } from "@/components/docs/doc-table";

const lead =
	"Android's blur can look stronger than iOS at the same intensity. Here's how to even them out.";

const metadata: Metadata = { title: "Matching platforms", description: lead };

function MatchingPlatformsPage() {
	return (
		<DocPage href="/docs/matching-platforms" title="Matching platforms" lead={lead}>
			<DocHeading id="reduce">Turn Android down</DocHeading>
			<p>
				Pick an <code>intensity</code> that looks right on iOS, then raise{" "}
				<code>blurReductionFactor</code> until Android matches. iOS ignores it.
			</p>
			<CodeBlock code={`<BlurView intensity={60} blurReductionFactor={6} />`} />
			<p>
				At the default factor of 4, an intensity of 100 is a 50 dp blur on Android. Doubling the
				factor halves the radius:
			</p>
			<DocTable
				columns={["intensity", "Factor 4", "Factor 6", "Factor 8"]}
				rows={[
					["25", "12.5 dp", "8.3 dp", "6.3 dp"],
					["50", "25 dp", "16.7 dp", "12.5 dp"],
					["100", "50 dp", "33.3 dp", "25 dp"],
				]}
			/>

			<DocHeading id="exact">Set an exact radius</DocHeading>
			<p>
				If a design gives you a radius, pass <code>blurRadius</code> in dp. It replaces the radius
				from <code>intensity</code>, which then only sets how strong the tint is.
			</p>
			<CodeBlock code={`<BlurView intensity={60} blurRadius={18} />`} />
			<p>
				iOS has no matching prop. Its materials come with a fixed radius, and changing it takes
				private API.
			</p>

			<DocHeading id="progressive">Progressive blur</DocHeading>
			<p>
				With a soft edge, the default <code>intensity</code> is 25 on iOS and 50 on Android. Leave
				it out to keep those defaults. If you set your own, choose one per platform:
			</p>
			<CodeBlock code={`<ProgressiveBlurView intensity={Platform.OS === 'ios' ? 30 : 60} />`} />
			<p>With a hard edge, one value looks the same on both.</p>

			<DocHeading id="performance">Keep Android fast</DocHeading>
			<p>
				On Android, a <code>BlurView</code> captures what&apos;s behind it again on every frame.
				When several are on screen:
			</p>
			<ul>
				<li>
					Set <code>autoUpdate</code> to <code>false</code> if nothing moves behind the view.
				</li>
				<li>
					Raise <code>downsampleFactor</code> for large, strong blurs. The lost detail is hard to
					see.
				</li>
				<li>
					Set <code>blurRounds</code> to 1 for small blurs.
				</li>
			</ul>
			<p>
				All of these are on the <Link href="/docs/blur-view#android-props">BlurView page</Link>.
			</p>
		</DocPage>
	);
}

export { metadata };
export default MatchingPlatformsPage;
