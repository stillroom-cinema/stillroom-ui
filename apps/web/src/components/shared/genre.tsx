import Link from "next/link";
import { APP_ROUTES } from "@/constants/routes";
import type { Genre } from "@/types/videos";

interface GenreChipProps {
	genre: Genre;
	className?: string;
}

export default function GenreChip({ genre, className }: GenreChipProps) {
	return (
		<Link
			href={APP_ROUTES.GENRE(genre.id)}
			className={`inline-flex items-center rounded-full bg-white/10 hover:bg-white/20 px-3 py-1 text-xs font-medium text-white/90 hover:text-white border border-white/10 backdrop-blur-xs transition-colors cursor-pointer ${className ?? ""}`}
		>
			{genre.name}
		</Link>
	);
}
