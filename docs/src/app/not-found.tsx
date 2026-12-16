import Link from "next/link";

import { SiteHeader } from "@/components/layout/site-header";

function NotFound() {
	return (
		<>
			<SiteHeader className="max-w-[46rem]" />
			<main className="mx-auto max-w-[46rem] px-6 pt-24">
				<h1 className="text-lg font-medium">There&apos;s no page here.</h1>
				<p className="mt-1 text-muted-foreground">
					It may have moved. The{" "}
					<Link href="/docs" className="text-foreground underline underline-offset-3">
						docs
					</Link>{" "}
					list everything there is.
				</p>
			</main>
		</>
	);
}

export default NotFound;
