import type { Metadata } from "next";

import { CodeBlock } from "@/components/docs/code-block";
import { DocHeading } from "@/components/docs/doc-heading";
import { DocPage } from "@/components/docs/doc-page";
import { DocTable } from "@/components/docs/doc-table";

const lead = "Where each component blurs, and what happens where it can't.";

const metadata: Metadata = { title: "Platform support", description: lead };

function PlatformsPage() {
	return (
		<DocPage href="/docs/platforms" title="Platform support" lead={lead}>
			<DocTable
				columns={["Component", "iOS", "Android"]}
				rows={[
					["BlurView", "16.4+", "Yes"],
					["ProgressiveBlurView", "16.4+", "Yes"],
					["GaussianBlurView", "16.4+", "12+ (API 31)"],
					["ComposeProgressiveBlurView", "No blur", "13+ (API 33), with the plugin"],
				]}
			/>
			<p>
				Where a view that wraps content can&apos;t blur, it shows the content unblurred. Nothing
				crashes or disappears.
			</p>

			<DocHeading id="web">Web</DocHeading>
			<p>
				The web isn&apos;t supported, and the components throw if they render there. If your app
				also runs on the web, give that platform its own file:
			</p>
			<CodeBlock filename="glass.tsx" code={`export { BlurView as Glass } from 'expo-backdrop';`} />
			<CodeBlock filename="glass.web.tsx" code={`export { View as Glass } from 'react-native';`} />

			<DocHeading id="expo-go">Expo Go</DocHeading>
			<p>
				Expo Go can&apos;t load the package&apos;s native code. Use a{" "}
				<a href="https://docs.expo.dev/develop/development-builds/introduction/">
					development build
				</a>
				.
			</p>
		</DocPage>
	);
}

export { metadata };
export default PlatformsPage;
