import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
	...nextCoreWebVitals,
	...nextTypescript,
	{
		ignores: [
			// Copied in from the unlumen registry: kept as they ship.
			"src/components/unlumen-ui/**",
			"src/hooks/use-controlled-state.tsx",
			".next/**",
			".open-next/**",
			".wrangler/**",
			"next-env.d.ts",
			"cloudflare-env.d.ts",
		],
	},
];

export default eslintConfig;
