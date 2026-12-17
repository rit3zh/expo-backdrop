import type { Metadata } from "next";
import Link from "next/link";

import { CodeBlock } from "@/components/docs/code-block";
import { DocHeading } from "@/components/docs/doc-heading";
import { DocPage } from "@/components/docs/doc-page";

const lead = "Let a list slide under a blurred header, on iOS and Android.";

const metadata: Metadata = { title: "Scroll edges", description: lead };

function ScrollEdgesPage() {
	return (
		<DocPage href="/docs/scroll-edges" title="Scroll edges" lead={lead}>
			<DocHeading id="screen">The whole screen</DocHeading>
			<p>
				Three layers, in this order: the list, the blur, then the header. Views later in the tree
				are drawn on top, so the blur covers the list and the title stays sharp.
			</p>
			<CodeBlock
				filename="places-screen.tsx"
				code={`import { ProgressiveBlurView } from 'expo-backdrop';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function PlacesScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = insets.top + 56;

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={{ paddingTop: headerHeight }}>
        {/* Your list */}
      </ScrollView>

      <ProgressiveBlurView edge="top" style={[styles.blur, { height: headerHeight + 24 }]} />

      <View style={[styles.header, { paddingTop: insets.top, height: headerHeight }]}>
        <Text style={styles.title}>Places</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: 'white' },
  blur: { position: 'absolute', top: 0, left: 0, right: 0, pointerEvents: 'none' },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 17, fontWeight: '600' },
});`}
			/>
			<ul>
				<li>Pad the list by the header&apos;s height, so the first row starts below it.</li>
				<li>
					Make a soft blur a little taller than the header. The extra room is where it fades out.
				</li>
				<li>Give the screen a background color. The wash over the blur is taken from it.</li>
			</ul>

			<DocHeading id="hard">Use a hard edge</DocHeading>
			<p>A hard edge ends at a hairline, so match the header&apos;s height exactly:</p>
			<CodeBlock
				code={`<ProgressiveBlurView
  edge="top"
  edgeStyle="hard"
  style={[styles.blur, { height: headerHeight }]}
/>`}
			/>

			<DocHeading id="system-edge">Hide the system&apos;s own edge</DocHeading>
			<p>
				On iOS 26 and later, scroll views draw a soft edge of their own under the status bar. Hide
				it so the two don&apos;t stack. In Expo Router:
			</p>
			<CodeBlock
				filename="app/_layout.tsx"
				code={`<Stack screenOptions={{ headerShown: false, scrollEdgeEffects: { top: 'hidden' } }} />`}
			/>
			<p>React Navigation&apos;s native stack takes the same option.</p>

			<DocHeading id="bottom">Blur under a tab bar</DocHeading>
			<p>
				Set <code>edge=&quot;bottom&quot;</code> and pin the view to the bottom of the screen. It
				clears by itself when the list reaches its end.
			</p>
			<CodeBlock
				code={`<ProgressiveBlurView
  edge="bottom"
  style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 120, pointerEvents: 'none' }}
/>`}
			/>
			<p>
				All the options are on the{" "}
				<Link href="/docs/progressive-blur-view#props">ProgressiveBlurView page</Link>.
			</p>
		</DocPage>
	);
}

export { metadata };
export default ScrollEdgesPage;
