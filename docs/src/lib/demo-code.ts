import type { DemoCode, DemoProp } from "@/typings";

/** A prop's value as JSX writes it, split so that only the part that changes needs to move. */
function propParts({
	value,
	decimals = 0,
}: DemoProp): [open: string, value: string, close: string] {
	if (typeof value === "string") return ['"', value, '"'];
	if (typeof value === "number") return ["{", value.toFixed(decimals), "}"];
	return ["{", String(value), "}"];
}

/** The demo's JSX as text, for the copy button. */
function demoSource({ tag, props, child }: DemoCode): string {
	const lines = props.map((prop) => {
		const [open, , close] = propParts(prop);
		return `  ${prop.name}=${open}${prop.value}${close}`;
	});
	const start = `<${tag}\n${lines.join("\n")}\n`;
	return child ? `${start}>\n  ${child}\n</${tag}>` : `${start}/>`;
}

export { demoSource, propParts };
