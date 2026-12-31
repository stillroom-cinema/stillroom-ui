"use client";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { cn } from "@workspace/ui/lib/utils";
import { type FormEvent, useState } from "react";
import { useCreateVideo } from "@/hooks/use-create-video";
import type { Genre } from "@/types/genres";
import type { CreateVideoPayload } from "@/types/videos";

interface CreateMovieFormProps {
	genres: Genre[] | undefined;
	onSuccess?: () => void;
	onCancel?: () => void;
}

export default function CreateMovieForm({
	genres,
	onSuccess,
	onCancel,
}: CreateMovieFormProps) {
	const createVideoMutation = useCreateVideo();
	const [selectedGenres, setSelectedGenres] = useState<string[]>([]);

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const form = e.currentTarget;
		const formData = new FormData(form);

		const payload: CreateVideoPayload = {
			title: String(formData.get("title") ?? "").trim(),
			description: String(formData.get("description") ?? "").trim(),
			release_year: Number(
				formData.get("release_year") ?? new Date().getFullYear(),
			),
			duration_seconds: Number(formData.get("duration")),
			genre_ids: selectedGenres,
			status: "draft",
		};

		try {
			await createVideoMutation.mutateAsync(payload);
			form.reset();
			setSelectedGenres([]);
			onSuccess?.();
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
		<form id="create-movie-form" onSubmit={handleSubmit} autoComplete="on">
			<div className="flex flex-col gap-4 px-6 pb-6">
				<Input
					placeholder="Title"
					required
					name="title"
					className="h-11 bg-background"
					autoComplete="on"
				/>
				<Input
					placeholder="Description"
					required
					name="description"
					className="h-11 bg-background"
				/>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<Input
						placeholder="Release Year"
						required
						type="number"
						name="release_year"
						className="h-11 bg-background"
					/>
					<Input
						placeholder="Duration (seconds)"
						type="number"
						required
						name="duration"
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

				{createVideoMutation.error && (
					<p
						role="alert"
						className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive-foreground"
					>
						{createVideoMutation.error instanceof Error
							? createVideoMutation.error.message
							: "Failed to create film."}
					</p>
				)}
			</div>

			<div className="flex items-center justify-end gap-3 border-t border-border-subtle px-6 py-4">
				{onCancel && (
					<Button
						type="button"
						variant="outline"
						onClick={onCancel}
						disabled={createVideoMutation.isPending}
					>
						Cancel
					</Button>
				)}
				<Button
					type="submit"
					form="create-movie-form"
					loading={createVideoMutation.isPending}
				>
					Create
				</Button>
			</div>
		</form>
	);
}
