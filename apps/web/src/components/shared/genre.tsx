import Link from "next/link";
import { APP_ROUTES } from "@/constants/routes";
import type { Genre } from "@/types/videos";

interface GenreChipProps {
	genre: Genre;
}

export default function GenreChip({ genre }: GenreChipProps) {
	return (
		<div className="text-primary underline w-max">
			<Link href={APP_ROUTES.GENRE(genre.id)}>{genre.name}</Link>
		</div>
	);
}
