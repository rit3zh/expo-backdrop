import type { Metadata } from "next";

import { DocsRail } from "@/components/docs/docs-rail";
import { DocsToc } from "@/components/docs/docs-toc";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/config/site";

const metadata: Metadata = {
	title: { default: "Docs", template: `%s · ${siteConfig.name}` },
};

function DocsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<>
			<SiteHeader className="h-auto max-w-[1200px] pt-6 md:pt-10" />
			<div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-6 pt-10 pb-24 md:grid-cols-[232px_minmax(0,640px)] md:gap-14 md:pt-[72px] xl:grid-cols-[232px_minmax(0,640px)_minmax(0,1fr)]">
				<DocsRail />
				<main className="min-w-0">{children}</main>
				<DocsToc />
			</div>
			<SiteFooter className="max-w-[1200px]" />
		</>
	);
}

export { metadata };
export default DocsLayout;
