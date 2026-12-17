import type { Metadata } from "next";
import Link from "next/link";

import { CodeBlock } from "@/components/docs/code-block";
import { DemoVideo } from "@/components/docs/demo-video";
import { DocHeading } from "@/components/docs/doc-heading";
import { DocPage } from "@/components/docs/doc-page";
import { DocTable } from "@/components/docs/doc-table";

const lead = "Native blur views for Expo, built on public iOS and Android APIs only.";

const metadata: Metadata = { title: "Overview", description: lead };

function OverviewPage() {
	return (
		<DocPage href="/docs" title="Overview" lead={lead}>
			<DemoVideo />
			<p className="mt-8">
				expo-backdrop gives you four views. Two blur <strong>what&apos;s behind them</strong>, so
				you lay them over other content. Two blur <strong>their own children</strong>, so you wrap
				content in them.
			</p>
			<DocTable
				columns={["Component", "Blurs"]}
				rows={[
					[
						<Link key="b" href="/docs/blur-view">
							BlurView
						</Link>,
						"What's behind it, evenly",
					],
					[
						<Link key="p" href="/docs/progressive-blur-view">
							ProgressiveBlurView
						</Link>,
						"What's behind it, fading from one edge to the opposite",
					],
					[
						<Link key="g" href="/docs/gaussian-blur-view">
							GaussianBlurView
						</Link>,
						"Its own children, evenly",
					],
					[
						<Link key="c" href="/docs/compose-progressive-blur-view">
							ComposeProgressiveBlurView
						</Link>,
						"Its own children, fading from one edge to the opposite. Android only",
					],
				]}
			/>

			<DocHeading id="quick-look">Quick look</DocHeading>
			<p>A card that blurs the picture behind it:</p>
			<CodeBlock
				filename="cover.tsx"
				code={`import { BlurView } from 'expo-backdrop';
import { ImageBackground, Text } from 'react-native';

export function Cover() {
  return (
    <ImageBackground source={require('./lake.jpg')} style={{ padding: 20 }}>
      <BlurView tint="dark" cornerRadius={24} style={{ padding: 20 }}>
        <Text style={{ color: 'white' }}>Lake Amber</Text>
      </BlurView>
    </ImageBackground>
  );
}`}
			/>
			<p>
				Every component takes <code>style</code> and <code>children</code>, along with its own
				props.
			</p>

			<DocHeading id="next-steps">Next steps</DocHeading>
			<ul>
				<li>
					<Link href="/docs/installation">Install</Link> the package and rebuild your app.
				</li>
				<li>
					Blur a header as a list scrolls under it with the{" "}
					<Link href="/docs/scroll-edges">scroll edges guide</Link>.
				</li>
				<li>
					See <Link href="/docs/platforms">what each platform supports</Link>.
				</li>
			</ul>
		</DocPage>
	);
}

export { metadata };
export default OverviewPage;
