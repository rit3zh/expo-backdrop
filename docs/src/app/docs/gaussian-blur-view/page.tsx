import type { Metadata } from "next";
import Link from "next/link";

import { GaussianDemo } from "@/components/demos/gaussian-demo";
import { CodeBlock } from "@/components/docs/code-block";
import { DocHeading } from "@/components/docs/doc-heading";
import { DocNote } from "@/components/docs/doc-note";
import { DocPage } from "@/components/docs/doc-page";
import { PropList } from "@/components/docs/prop-list";

const lead = "Blurs its own children. For hidden content, soft glows and transitions.";

const metadata: Metadata = { title: "GaussianBlurView", description: lead };

function GaussianBlurViewPage() {
	return (
		<DocPage href="/docs/gaussian-blur-view" title="GaussianBlurView" lead={lead}>
			<GaussianDemo />

			<DocHeading id="usage">Usage</DocHeading>
			<CodeBlock
				code={`import { GaussianBlurView } from 'expo-backdrop';

<GaussianBlurView blurRadius={12}>
  <Image source={cover} style={{ width: 300, height: 200 }} />
</GaussianBlurView>`}
			/>
			<p>
				It works like SwiftUI&apos;s <code>.blur(radius:opaque:)</code>. To blur what&apos;s behind
				a view instead, use <Link href="/docs/blur-view">BlurView</Link>.
			</p>

			<DocHeading id="props">Props</DocHeading>
			<PropList
				props={[
					{
						name: "blurRadius",
						type: "number",
						default: "0",
						description: "Blur strength, in points on iOS and dp on Android.",
					},
					{
						name: "opaque",
						type: "boolean",
						default: "false",
						description: (
							<>
								<code>false</code> lets the edges fade out past the content. <code>true</code> keeps
								them solid, which suits photos that fill their frame.
							</>
						),
					},
				]}
			/>

			<DocHeading id="android-versions">Android versions</DocHeading>
			<DocNote>
				The blur needs Android 12 (API 31) or later. On older versions the children show unblurred,
				so don&apos;t rely on it to hide anything private.
			</DocNote>
		</DocPage>
	);
}

export { metadata };
export default GaussianBlurViewPage;
