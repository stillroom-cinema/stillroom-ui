import { Button } from "@workspace/ui/components/button";
import type { Genre } from "@/types/genres";

interface GenreEditButtonProps {
	genre: Genre;
	onEdit: (genre: Genre) => void;
}

export default function GenreEditButton({
	genre,
	onEdit,
}: GenreEditButtonProps) {
	return (
		<Button variant="outline" onClick={() => onEdit(genre)}>
			Edit
		</Button>
	);
}
