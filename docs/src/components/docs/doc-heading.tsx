import type { DocHeadingProps } from "@/typings";

/** A section heading with an anchor; the table of contents lists these. */
function DocHeading({ id, children }: DocHeadingProps) {
	return (
		<h2 id={id} data-doc-heading className="group">
			<a href={`#${id}`} className="doc-anchor">
				{children}
			</a>
		</h2>
	);
}

export { DocHeading };
