import type { ControlRowProps } from "@/typings";

/** One control in a demo: its name on the left, the control on the right. */
function ControlRow({ label, children }: ControlRowProps) {
	return (
		<div className="flex min-h-9 items-center gap-4">
			<span className="w-24 shrink-0 font-mono text-[13px] text-muted-foreground">{label}</span>
			<div className="min-w-0 flex-1">{children}</div>
		</div>
	);
}

export { ControlRow };
