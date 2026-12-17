import type { Metadata } from "next";
import Link from "next/link";

import { CodeBlock } from "@/components/docs/code-block";
import { CodeTabs } from "@/components/docs/code-tabs";
import { DocHeading } from "@/components/docs/doc-heading";
import { DocNote } from "@/components/docs/doc-note";
import { DocPage } from "@/components/docs/doc-page";

const lead = "Add the package, then rebuild the app so its native code is included.";

const metadata: Metadata = { title: "Install", description: lead };

const runners = [
	{ label: "bun", run: "bunx expo" },
	{ label: "npm", run: "npx expo" },
	{ label: "pnpm", run: "pnpm expo" },
	{ label: "yarn", run: "yarn expo" },
];

function InstallPage() {
	return (
		<DocPage href="/docs/installation" title="Install" lead={lead}>
			<CodeTabs
				tabs={runners.map(({ label, run }) => ({
					label,
					code: `${run} install expo-backdrop\n${run} prebuild`,
				}))}
			/>
			<DocNote>
				You need a{" "}
				<a href="https://docs.expo.dev/develop/development-builds/introduction/">
					development build
				</a>
				. Expo Go can&apos;t load the native code, so it isn&apos;t supported.
			</DocNote>

			<DocHeading id="first-blur">Your first blur</DocHeading>
			<p>
				Put a <code>BlurView</code> on top of something colorful. It blurs whatever is drawn behind
				it.
			</p>
			<CodeBlock
				code={`import { BlurView } from 'expo-backdrop';

<BlurView intensity={80} tint="systemThinMaterialDark" cornerRadius={24} />`}
			/>

			<DocHeading id="compose">Compose blur on Android</DocHeading>
			<p>
				<code>ComposeProgressiveBlurView</code> is the one component with extra setup, because it
				raises the Android SDK your app compiles against. The steps are on{" "}
				<Link href="/docs/compose-progressive-blur-view#setup">its page</Link>. Everything else
				works without them.
			</p>
		</DocPage>
	);
}

export { metadata };
export default InstallPage;
