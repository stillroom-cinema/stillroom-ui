import type { Genre } from "@/types/videos";

interface VideoGenresProps {
	genres: Genre[] | undefined;
}
export default function VideoGenres({ genres }: VideoGenresProps) {
	if (!genres) {
		return null;
	}

	return (
		<div className="flex items-center gap-2">
			<button type="button" className="border border-b-primary">
				All
			</button>
			{genres.length > 0 &&
				genres.map((genre) => (
					<button type="button" key={genre.id}>
						{genre.name}
					</button>
				))}
		</div>
	);
}
