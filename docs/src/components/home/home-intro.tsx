import Link from "next/link";

import { ExpoMark } from "@/components/ui/expo-mark";
import { InstallCommand } from "@/components/ui/install-command";
import { siteConfig } from "@/config/site";

import { LeadParagraph } from "./lead-paragraph";

const link =
	"text-foreground underline decoration-border underline-offset-3 transition-colors hover:decoration-foreground";

/** What the package is, in two short paragraphs, then the way in. */
function HomeIntro() {
	return (
		<div className="mt-12 flex flex-col gap-5 sm:mt-14">
			<LeadParagraph
				heading
				lead={
					<>
						Native blur for{" "}
						<span className="whitespace-nowrap">
							<ExpoMark /> Expo.
						</span>
					</>
				}
			>
				Four views for iOS and Android, built on public APIs only.{" "}
				<Link href="/docs/blur-view" className={link}>
					Blur what&apos;s behind
				</Link>{" "}
				a card,{" "}
				<Link href="/docs/gaussian-blur-view" className={link}>
					blur the content itself
				</Link>
				, or{" "}
				<Link href="/docs/progressive-blur-view" className={link}>
					let a blur fade out
				</Link>{" "}
				from one edge of the screen.
			</LeadParagraph>

			<LeadParagraph lead="It knows about scrolling.">
				The progressive blur finds the list behind it, fades in as content slides under, and swaps
				to a plain gradient while you fling.
			</LeadParagraph>

			<div className="mt-5 flex flex-wrap items-center gap-2.5">
				<Link
					href="/docs"
					className="group inline-flex h-11 items-center gap-1.5 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-transform active:scale-[0.97]"
				>
					Read the docs
					<span
						aria-hidden
						className="transition-transform duration-200 ease-out-quint group-hover:translate-x-0.5"
					>
						→
					</span>
				</Link>
				<InstallCommand command={`bunx expo install ${siteConfig.name}`} />
			</div>
		</div>
	);
}

export { HomeIntro };
