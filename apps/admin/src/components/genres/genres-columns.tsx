import type { GridColumn } from "@workspace/ui/types/grid";
import type { Genre } from "@/types/genres";
import GenreDeleteButton from "./genre-delete-button";
import GenreEditButton from "./genre-edit-button";

interface GetGenresColumnsOptions {
	onEdit: (genre: Genre) => void;
}

export const getGenresColumns = ({ onEdit }: GetGenresColumnsOptions) =>
	[
		{
			id: "name",
			label: "Name",
			dataType: "string",
			key: "name",
			width: 200,
		},
		{
			id: "slug",
			label: "Slug",
			dataType: "string",
			key: "slug",
			width: 200,
		},
		{
			id: "edit",
			label: "Edit",
			dataType: "actions",
			render: (genre: Genre) => (
				<GenreEditButton genre={genre} onEdit={onEdit} />
			),
		},
		{
			id: "delete",
			label: "Delete",
			dataType: "actions",
			render: (genre: Genre) => <GenreDeleteButton genre={genre} />,
		},
	] satisfies GridColumn<Genre>[];
