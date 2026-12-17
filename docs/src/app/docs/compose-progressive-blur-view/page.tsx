import type { Metadata } from "next";
import Link from "next/link";

import { ComposeDemo } from "@/components/demos/compose-demo";
import { CodeBlock } from "@/components/docs/code-block";
import { DocHeading } from "@/components/docs/doc-heading";
import { DocNote } from "@/components/docs/doc-note";
import { DocPage } from "@/components/docs/doc-page";
import { PropList } from "@/components/docs/prop-list";

const lead = "Blurs its own children, strongest at one edge. Android only.";

const metadata: Metadata = { title: "ComposeProgressiveBlurView", description: lead };

function ComposeProgressiveBlurViewPage() {
	return (
		<DocPage
			href="/docs/compose-progressive-blur-view"
			title="ComposeProgressiveBlurView"
			lead={lead}
		>
			<ComposeDemo />

			<DocHeading id="setup">Setup</DocHeading>
			<p>
				This view uses the progressive blur added in{" "}
				<a href="https://developer.android.com/develop/ui/compose/graphics/blur/overview">
					Jetpack Compose 1.13
				</a>
				, which makes your whole app compile against Android SDK 37.1. That&apos;s why you opt in
				with a config plugin:
			</p>
			<CodeBlock
				filename="app.json"
				code={`{
  "expo": {
    "plugins": ["expo-backdrop"]
  }
}`}
			/>
			<p>Then run prebuild and rebuild the app:</p>
			<CodeBlock lang="sh" code="bunx expo prebuild" />
			<p>
				You need Expo SDK 58 or later, with Android SDK Platform 37.1 installed. The plugin edits{" "}
				<code>app/build.gradle</code>, so that file has to be in Groovy, not Kotlin.
			</p>

			<DocHeading id="usage">Usage</DocHeading>
			<p>Wrap the content you want to blur. Don&apos;t lay this view over it.</p>
			<CodeBlock
				code={`import { ComposeProgressiveBlurView } from 'expo-backdrop';

<ComposeProgressiveBlurView edge="bottom" blurRadius={24} startOffset={0.2}>
  <Image source={cover} style={{ width: 300, height: 400 }} />
</ComposeProgressiveBlurView>`}
			/>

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
						name: "blurRadius",
						type: "number",
						default: "24",
						description:
							"Radius at the blurred edge, in dp. Compose caps it at 150 physical pixels.",
					},
					{
						name: "startOffset",
						type: "number",
						default: "0",
						description:
							"How much of the view stays at full strength before the fade begins, from 0 to 1, measured from the blurred edge.",
					},
				]}
			/>

			<DocHeading id="fallback">Where it doesn&apos;t blur</DocHeading>
			<DocNote>
				The blur needs Android 13 (API 33) or later. On older versions, on iOS, and without the
				plugin, the children show unblurred.
			</DocNote>
			<p>
				For a progressive blur on both platforms, lay a{" "}
				<Link href="/docs/progressive-blur-view">ProgressiveBlurView</Link> over the content.
			</p>
		</DocPage>
	);
}

export { metadata };
export default ComposeProgressiveBlurViewPage;
