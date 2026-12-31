"use client";
import { useQuery } from "@tanstack/react-query";
import Grid from "@workspace/ui/blocks/grid";
import { Button } from "@workspace/ui/components/button";
import Modal from "@workspace/ui/components/modal";
import { useMemo, useState } from "react";
import { genresQueryOptions } from "@/constants/query-options";
import type { Genre } from "@/types/genres";
import { getGenresColumns } from "./genres-columns";
import GenresCreateForm from "./genres-create-form";
import GenreEmtpyState from "./genres-empty-state";

export default function GenresTable() {
	const { data, isError, isLoading } = useQuery(genresQueryOptions.getGenres);
	const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
	const [editingGenre, setEditingGenre] = useState<Genre | undefined>(
		undefined,
	);

	const openCreateDialog = () => {
		setEditingGenre(undefined);
		setIsDialogOpen(true);
	};

	const closeDialog = () => {
		setIsDialogOpen(false);
		setEditingGenre(undefined);
	};

	const cols = useMemo(
		() =>
			getGenresColumns({
				onEdit: (genre) => {
					setEditingGenre(genre);
					setIsDialogOpen(true);
				},
			}),
		[],
	);

	if (isError) {
		return <p className="text-sm text-destructive">Failed to load genres.</p>;
	}
	return (
		<div className="my-10 px-10">
			<div className="w-full flex justify-between mb-2">
				<h1 className="text-2xl">Genres</h1>
				<Button
					onClick={openCreateDialog}
					className="py-2"
					iconName="plus-circle"
				>
					Create Genre
				</Button>
			</div>
			<Grid
				rows={data ?? []}
				cols={cols}
				getRowKey={(row) => row.id}
				isLoading={isLoading}
				emptyState={<GenreEmtpyState />}
				ariaLabel="Genres"
				className="w-2xl"
			/>
			<Modal open={isDialogOpen} onClose={closeDialog}>
				<GenresCreateForm
					key={editingGenre?.id ?? "create"}
					genre={editingGenre}
					onSuccess={closeDialog}
				/>
			</Modal>
		</div>
	);
}
