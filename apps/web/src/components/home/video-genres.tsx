import type { Dispatch, SetStateAction } from "react";
import type { Genre } from "@/types/videos";

interface VideoGenresProps {
	genres: Genre[] | undefined;
	activeGenre: string;
	setActiveGenre: Dispatch<SetStateAction<string>>;
}

const ACTIVE_GENRE_STYLE = "underline underline-offset-4";

export default function VideoGenres({
	genres,
	activeGenre,
	setActiveGenre,
}: VideoGenresProps) {
	if (!genres) {
		return null;
	}

	return (
		<div className="flex items-center gap-2">
			<button
				type="button"
				className={`cursor-pointer ${activeGenre === "ALL" ? ACTIVE_GENRE_STYLE : ""}`}
				onClick={() => setActiveGenre("ALL")}
			>
				All
			</button>
			{genres.length > 0 &&
				genres.map((genre) => (
					<button
						type="button"
						key={genre.id}
						className={`cursor-pointer ${activeGenre === genre.name ? ACTIVE_GENRE_STYLE : ""}`}
						onClick={() => setActiveGenre(genre.name)}
					>
						{genre.name}
					</button>
				))}
		</div>
	);
}
