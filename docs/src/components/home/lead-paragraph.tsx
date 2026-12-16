import { cn } from "@/lib/cn";
import type { LeadParagraphProps } from "@/typings";

/** Home page copy: a lead sentence in ink that runs straight on into muted detail. */
function LeadParagraph({ lead, children, heading = false, className }: LeadParagraphProps) {
	const Wrapper = heading ? "div" : "p";
	const Lead = heading ? "h1" : "span";

	return (
		<Wrapper
			className={cn(
				"text-[17px] leading-[1.65] text-pretty text-muted-foreground sm:text-lg",
				className,
			)}
		>
			<Lead className="inline font-medium text-foreground">{lead}</Lead> {children}
		</Wrapper>
	);
}

export { LeadParagraph };
