import type { TvShowWithSeasons } from "@/types/tvshows";
import { toFirstLetterCapitalize } from "@/utils/string-helpers";

interface TvShowDescriptionProps {
	tvShow: TvShowWithSeasons;
	isSeasonAvailable: boolean;
	isEpisodePreviewer?: boolean;
}

export default function TvShowDescription({
	tvShow,
	isSeasonAvailable,
	isEpisodePreviewer,
}: TvShowDescriptionProps) {
	return (
		<section
			className="py-8 px-6"
			style={{
				background: `linear-gradient(to right, #191815 18%, rgba(25, 24, 21, 0.72) 55%, rgba(25, 24, 21, 0.35) 100%), linear-gradient(to top, #191815 8%, transparent 55%),
         radial-gradient(circle at 75% 35%, rgba(184, 92, 74, 0.28), transparent 55%),
         radial-gradient(circle at 60% 60%, rgba(217, 168, 95, 0.14), transparent 60%),
         #22201b`,
			}}
		>
			<h1
				className={`font-serif ${isEpisodePreviewer ? "text-4xl" : "text-7xl"}`}
			>
				{toFirstLetterCapitalize(tvShow.name)}
			</h1>
			<div
				className={`inline-flex flex-wrap gap-3 text-sm tracking-wide text-muted-foreground items-center ${isEpisodePreviewer ? "mt-2" : "mt-7"}`}
			>
				<span className="uppercase">{tvShow.seasons.length} seasons</span>
				{isSeasonAvailable && (
					<>
						<span>·</span>
						<span>{tvShow.seasons[0]?.release_year}</span>
					</>
				)}
			</div>
			<p className={`mt-2 ${isEpisodePreviewer && "text-sm"}`}>
				{tvShow.description}
			</p>
		</section>
	);
}
