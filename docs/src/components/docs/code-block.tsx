import { highlight } from "sugar-high";

import { CopyButton } from "@/components/ui/copy-button";
import type { CodeBlockProps } from "@/typings";

function escapeHtml(text: string): string {
	return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

/** Code on a soft tile, highlighted on the server, with a copy button on hover. */
function CodeBlock({ code, lang = "tsx", filename }: CodeBlockProps) {
	const source = code.trim();
	const html = lang === "tsx" ? highlight(source) : escapeHtml(source);

	return (
		<div className="doc-code group">
			{filename && <span className="doc-code-name">{filename}</span>}
			<pre>
				<code dangerouslySetInnerHTML={{ __html: html }} />
			</pre>
			<CopyButton reveal value={source} className="absolute top-2.5 right-2.5" />
		</div>
	);
}

export { CodeBlock };
