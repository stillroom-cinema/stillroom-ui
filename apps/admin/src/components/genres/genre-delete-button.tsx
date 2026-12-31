import { Button } from "@workspace/ui/components/button";
import { useDeleteGenre } from "@/hooks/use-delete-genre";
import type { Genre } from "@/types/videos";

interface GenreDeleteButtonProps {
	genre: Genre;
}

export default function GenreDeleteButton({ genre }: GenreDeleteButtonProps) {
	const deleteGenreMutation = useDeleteGenre(genre.id);
	const handleDelete = () => {
		const val = confirm(`Are you sure of deleting genre ${genre.name}`);
		if (val) {
			deleteGenreMutation.mutate();
		}
	};

	return (
		<Button
			variant="destructive"
			onClick={handleDelete}
			loading={deleteGenreMutation.isPending}
		>
			Delete
		</Button>
	);
}
