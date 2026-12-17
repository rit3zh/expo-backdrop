import { cn } from "@/lib/cn";
import type { IconButtonProps } from "@/typings";

/** A round, quiet button that's only an icon. */
function IconButton({ label, className, ...props }: IconButtonProps) {
	return (
		<button
			type="button"
			aria-label={label}
			title={label}
			className={cn(
				"grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-surface hover:text-foreground",
				className,
			)}
			{...props}
		/>
	);
}

export { IconButton };
