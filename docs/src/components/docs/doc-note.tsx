import type { DocNoteProps } from "@/typings";

/** A short aside on a tile, in ink. */
function DocNote({ children }: DocNoteProps) {
	return <div className="doc-note">{children}</div>;
}

export { DocNote };
