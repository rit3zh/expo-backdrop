import { HomeHero } from "@/components/home/home-hero";
import { HomeIntro } from "@/components/home/home-intro";
import { SiteHeader } from "@/components/layout/site-header";

const column = "max-w-[46rem]";

function HomePage() {
	return (
		<>
			<SiteHeader className={column} />
			<main className={`mx-auto px-6 pt-6 pb-24 sm:pt-10 ${column}`}>
				<HomeHero />
				<HomeIntro />
			</main>
		</>
	);
}

export default HomePage;
