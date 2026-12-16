import type { PropListProps } from "@/typings";

/** A component's props: name, type and default on one line, what it does below. */
function PropList({ props }: PropListProps) {
	return (
		<dl className="my-5 divide-y divide-border rounded-[18px] bg-surface px-5">
			{props.map((prop) => (
				<div key={prop.name} className="py-3.5">
					<dt className="flex flex-wrap items-baseline gap-x-3 font-mono text-[13px]">
						<span className="text-foreground">{prop.name}</span>
						<span className="min-w-0 wrap-anywhere">{prop.type}</span>
						{prop.default !== undefined && (
							<span className="ml-auto pl-3 text-right">
								<span className="sr-only">Default: </span>
								{prop.default}
							</span>
						)}
					</dt>
					<dd className="mt-1 text-sm leading-relaxed">{prop.description}</dd>
				</div>
			))}
		</dl>
	);
}

export { PropList };
