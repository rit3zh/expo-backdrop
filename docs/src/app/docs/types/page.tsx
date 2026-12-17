import type { Metadata } from "next";

import { CodeBlock } from "@/components/docs/code-block";
import { DocHeading } from "@/components/docs/doc-heading";
import { DocPage } from "@/components/docs/doc-page";
import { DocTable } from "@/components/docs/doc-table";

const lead = "Every type you can import from the package.";

const metadata: Metadata = { title: "Types", description: lead };

function TypesPage() {
	return (
		<DocPage href="/docs/types" title="Types" lead={lead}>
			<CodeBlock
				code={`import type {
  BlurViewProps,
  BlurViewCornerRadii,
  ComposeProgressiveBlurViewProps,
  GaussianBlurViewProps,
  ProgressiveBlurViewProps,
  ProgressiveBlurEdge,
  ProgressiveBlurEdgeStyle,
  BlurTint,
} from 'expo-backdrop';`}
			/>

			<DocHeading id="props">Component props</DocHeading>
			<p>
				Each component has a matching <code>Props</code> type, handy when you wrap one:
			</p>
			<CodeBlock
				filename="glass-card.tsx"
				code={`import { BlurView, type BlurViewProps } from 'expo-backdrop';

export function GlassCard(props: BlurViewProps) {
  return <BlurView tint="systemThinMaterial" cornerRadius={24} {...props} />;
}`}
			/>

			<DocHeading id="values">Values</DocHeading>
			<DocTable
				columns={["Type", "What it is"]}
				rows={[
					[<code key="t">BlurTint</code>, "The name of any tint"],
					[
						<code key="e">ProgressiveBlurEdge</code>,
						<code key="ev">
							&apos;top&apos; | &apos;bottom&apos; | &apos;left&apos; | &apos;right&apos;
						</code>,
					],
					[
						<code key="s">ProgressiveBlurEdgeStyle</code>,
						<code key="sv">&apos;soft&apos; | &apos;hard&apos;</code>,
					],
					[
						<code key="r">BlurViewCornerRadii</code>,
						"An optional radius for each of the four corners",
					],
				]}
			/>
		</DocPage>
	);
}

export { metadata };
export default TypesPage;
