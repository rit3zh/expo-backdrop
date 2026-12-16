import * as motion from "motion/react-client";
import Link from "next/link";

import { docsPages } from "@/config/docs";
import type { DocPageProps } from "@/typings";

const RISE = {
	initial: { opacity: 0, y: 10, filter: "blur(4px)" },
	animate: { opacity: 1, y: 0, filter: "blur(0px)" },
	transition: { type: "spring", stiffness: 300, damping: 32 },
} as const;

/** One docs page: title, lead, body, and links to the pages before and after it. */
function DocPage({ href, title, lead, children }: DocPageProps) {
	const index = docsPages.findIndex((page) => page.href === href);
	const previous = index > 0 ? docsPages[index - 1] : undefined;
	const next = index >= 0 ? docsPages[index + 1] : undefined;

	return (
		<motion.article {...RISE}>
			<h1 className="text-[17px] font-semibold tracking-[-0.01em]">{title}</h1>
			<p className="mt-1 text-muted-foreground">{lead}</p>
			<div className="doc-body">{children}</div>
			<nav
				aria-label="Pages"
				className="mt-22 flex flex-wrap items-center justify-between gap-4 text-[15px]"
			>
				{previous ? (
					<Link
						href={previous.href}
						className="group inline-flex items-center gap-1.5 text-faint transition-colors hover:text-foreground"
					>
						<span
							aria-hidden
							className="transition-transform duration-200 ease-out-quint group-hover:-translate-x-0.5"
						>
							←
						</span>
						{previous.title}
					</Link>
				) : (
					<span />
				)}
				{next && (
					<Link
						href={next.href}
						className="group ml-auto inline-flex h-11 items-center gap-1.5 rounded-full bg-surface px-5 font-medium transition-colors hover:bg-surface-hover"
					>
						{next.title}
						<span
							aria-hidden
							className="transition-transform duration-200 ease-out-quint group-hover:translate-x-0.5"
						>
							→
						</span>
					</Link>
				)}
			</nav>
		</motion.article>
	);
}

export { DocPage };
