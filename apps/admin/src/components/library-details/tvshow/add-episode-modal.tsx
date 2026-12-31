"use client";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import Modal from "@workspace/ui/components/modal";
import { cn } from "@workspace/ui/lib/utils";
import { type FormEvent, useState } from "react";
import { genresQueryOptions } from "@/constants/query-options";
import { VIDEO_DRAFT_STATUS } from "@/constants/video";
import { useAddEpisode } from "@/hooks/use-add-episode";
import type { AddEpisodePayload } from "@/types/tvshows";

interface AddEpisodeModalProps {
	seasonId: string;
	seasonName: string;
	open: boolean;
	onClose: () => void;
}

export default function AddEpisodeModal({
	seasonId,
	seasonName,
	open,
	onClose,
}: AddEpisodeModalProps) {
	const { data: genres } = useQuery({
		...genresQueryOptions.getGenres,
		enabled: open,
	});
	const addEpisodeMutation = useAddEpisode(seasonId);
	const [selectedGenres, setSelectedGenres] = useState<string[]>([]);

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const form = e.currentTarget;
		const formData = new FormData(form);

		const payload: AddEpisodePayload = {
			title: String(formData.get("title") ?? "").trim(),
			description: String(formData.get("description") ?? "").trim(),
			release_year: Number(formData.get("release_year")),
			duration_seconds: Number(formData.get("duration")),
			genre_ids: selectedGenres,
			status: VIDEO_DRAFT_STATUS,
			season_id: seasonId,
		};

		try {
			await addEpisodeMutation.mutateAsync(payload);
			form.reset();
			setSelectedGenres([]);
			onClose();
		} catch {}
	};

	const toggleGenre = (id: string) => {
		setSelectedGenres((prev) =>
			prev.includes(id)
				? prev.filter((genreId) => genreId !== id)
				: [...prev, id],
		);
	};

	return (
		<Modal open={open} onClose={onClose} size="xl" className="bg-surface">
			<form id="add-episode-form" onSubmit={handleSubmit}>
				<div className="space-y-1 border-b border-border-subtle px-6 py-5 pr-14">
					<h2 className="font-serif text-2xl font-normal text-foreground">
						Add Episode
					</h2>
					<p className="text-sm text-muted-foreground">
						Add a new episode to {seasonName}.
					</p>
				</div>

				<div className="flex flex-col gap-4 px-6 py-5">
					<Input
						name="title"
						placeholder="Title"
						required
						className="h-11 bg-background"
					/>
					<Input
						name="description"
						placeholder="Description"
						required
						className="h-11 bg-background"
					/>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
						<Input
							name="release_year"
							type="number"
							placeholder="Release Year"
							required
							className="h-11 bg-background"
						/>
						<Input
							name="duration"
							type="number"
							placeholder="Duration (seconds)"
							required
							className="h-11 bg-background"
						/>
					</div>

					<div className="space-y-2.5 pt-1">
						<p className="text-sm font-medium text-primary">
							Select the genres you need
						</p>
						{genres && genres.length > 0 ? (
							<div className="flex flex-wrap items-center gap-2">
								{genres.map((genre) => {
									const isSelected = selectedGenres.includes(genre.id);
									return (
										<button
											type="button"
											key={genre.id}
											aria-pressed={isSelected}
											onClick={() => toggleGenre(genre.id)}
											className={cn(
												"rounded-md border px-3.5 py-1.5 text-sm transition-colors hover:cursor-pointer",
												isSelected
													? "border-primary bg-primary/15 text-primary"
													: "border-border bg-background text-foreground hover:border-primary/60",
											)}
										>
											{genre.name}
										</button>
									);
								})}
							</div>
						) : (
							<p className="text-xs text-muted-foreground">
								No genres available.
							</p>
						)}
					</div>

					{addEpisodeMutation.error && (
						<p
							role="alert"
							className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive-foreground"
						>
							{addEpisodeMutation.error instanceof Error
								? addEpisodeMutation.error.message
								: "Failed to add episode."}
						</p>
					)}
				</div>

				<div className="flex items-center justify-end gap-3 border-t border-border-subtle px-6 py-4">
					<Button
						type="button"
						variant="outline"
						onClick={onClose}
						disabled={addEpisodeMutation.isPending}
					>
						Cancel
					</Button>
					<Button
						type="submit"
						form="add-episode-form"
						loading={addEpisodeMutation.isPending}
					>
						Create
					</Button>
				</div>
			</form>
		</Modal>
	);
}
