"use client";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Check } from "lucide-react";
import { type FormEvent, useState } from "react";
import useAddEpisode from "@/hooks/use-add-episode";
import useVideoCreate from "@/hooks/use-video-create";
import type { CreateVideo } from "@/types/video";
import type { Genre } from "@/types/videos";

interface CreateVideoFormProps {
	genres: Genre[] | undefined;
	seasonId?: string;
	onSuccess?: () => void;
}

export default function CreateVideoForm({
	genres,
	seasonId,
	onSuccess,
}: CreateVideoFormProps) {
	const videoMutation = useVideoCreate();
	const episodeMutation = useAddEpisode(seasonId ?? "");
	const isPending = seasonId
		? episodeMutation.isPending
		: videoMutation.isPending;
	const [selectedGenres, setSelectedGenres] = useState<Genre[]>([]);

	async function handleSubmit(e: FormEvent<HTMLFormElement>) {
		try {
			e.preventDefault();
			const formData = new FormData(e.currentTarget);

			const payload: CreateVideo = {
				title: String(formData.get("title") ?? ""),
				description: String(formData.get("description") ?? ""),
				release_year: Number(
					formData.get("release_year") ?? new Date().getFullYear(),
				),
				duration_seconds: Number(formData.get("duration")),
				genre_ids: selectedGenres.map((genre) => genre.id),
				status: "draft",
			};

			if (seasonId) {
				await episodeMutation.mutateAsync({ ...payload, season_id: seasonId });
			} else {
				await videoMutation.mutateAsync(payload);
			}
			onSuccess?.();
		} catch {}
	}

	const isGenreSelected = (name: string) =>
		selectedGenres.find((genre) => genre.name === name);

	return (
		<form
			className="flex flex-col gap-4"
			id="create-video"
			onSubmit={(e) => handleSubmit(e)}
			autoComplete="on"
		>
			<Input placeholder="Title" required name="title" autoComplete="on" />
			<Input placeholder="Description" required name="description" />
			<Input
				placeholder="Release Year"
				required
				type="number"
				name="release_year"
			/>
			<Input
				placeholder="Duration (seconds)"
				type="number"
				required
				name="duration"
			/>

			<h1 className="text-primary">Select the genres you need</h1>
			<div className="flex items-center gap-2">
				{genres?.map((genre) => (
					<button
						type="button"
						key={genre.id}
						className="bg-primary text-muted px-2 flex gap-2 cursor-pointer"
						onClick={() => {
							// Remove the genre
							if (isGenreSelected(genre.name)) {
								setSelectedGenres((prev) =>
									prev.filter((g) => g.name !== genre.name),
								);
							} else {
								setSelectedGenres((prev) => [...prev, genre]);
							}
						}}
					>
						{genre.name}
						{isGenreSelected(genre.name) && <Check />}
					</button>
				))}
			</div>
			<Button type="submit" form="create-video" loading={isPending}>
				Create
			</Button>
		</form>
	);
}
