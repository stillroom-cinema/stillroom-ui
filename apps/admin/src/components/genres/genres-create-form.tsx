"use client";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Label } from "@workspace/ui/components/label";
import { type FormEvent, useState } from "react";
import { useCreateGenre } from "@/hooks/use-create-genre";
import { useUpdateGenre } from "@/hooks/use-update-genre";
import type { Genre } from "@/types/genres";

interface GenresCreateFormProps {
	genre?: Genre;
	onSuccess?: () => void;
}

export default function GenresCreateForm({
	genre,
	onSuccess,
}: GenresCreateFormProps) {
	const isEdit = Boolean(genre);
	const createGenreMutation = useCreateGenre();
	const updateGenreMutation = useUpdateGenre();
	const activeMutation = isEdit ? updateGenreMutation : createGenreMutation;
	const pending = activeMutation.isPending;
	const [validationError, setValidationError] = useState<string | null>(null);

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const form = e.currentTarget;
		const formData = new FormData(form);

		const name = String(formData.get("name") ?? "").trim();

		if (genre) {
			if (!name) {
				setValidationError("Name is required.");
				return;
			}

			setValidationError(null);

			try {
				await updateGenreMutation.mutateAsync({
					id: genre.id,
					payload: { name },
				});
				onSuccess?.();
			} catch {}
			return;
		}

		const slug = String(formData.get("slug") ?? "").trim();

		if (!name || !slug) {
			setValidationError("Name and slug are required.");
			return;
		}

		setValidationError(null);

		try {
			await createGenreMutation.mutateAsync({ name, slug });
			form.reset();
			onSuccess?.();
		} catch {}
	};

	const errorMessage =
		validationError ??
		(activeMutation.error instanceof Error
			? activeMutation.error.message
			: activeMutation.error
				? isEdit
					? "Failed to update genre."
					: "Failed to create genre."
				: null);

	return (
		<form
			id="genre-form"
			className="flex flex-col gap-5 p-6"
			onSubmit={handleSubmit}
		>
			<div className="space-y-1">
				<h2 className="text-lg font-medium text-foreground">
					{isEdit ? "Edit Genre" : "Create Genre"}
				</h2>
				<p className="text-sm text-muted-foreground">
					{isEdit
						? "Update the genre name."
						: "Add a new genre for the catalog."}
				</p>
			</div>
			<div>
				<Label
					htmlFor="genre-name"
					className="mb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground"
				>
					Name
				</Label>
				<Input
					id="genre-name"
					name="name"
					required
					defaultValue={genre?.name ?? ""}
					className="h-11 w-full bg-background px-3.5 text-sm placeholder:text-text-muted"
					placeholder="e.g. Science Fiction"
				/>
			</div>
			{!isEdit && (
				<div>
					<Label
						htmlFor="genre-slug"
						className="mb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground"
					>
						Slug
					</Label>
					<Input
						id="genre-slug"
						name="slug"
						required
						className="h-11 w-full bg-background px-3.5 text-sm placeholder:text-text-muted"
						placeholder="e.g. science-fiction"
					/>
				</div>
			)}
			<Button
				type="submit"
				form="genre-form"
				className="mt-1 h-11 w-full text-sm font-medium"
				loading={pending}
			>
				{isEdit ? "Save Changes" : "Create Genre"}
			</Button>
			{errorMessage && (
				<p
					role="alert"
					className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive-foreground"
				>
					{errorMessage}
				</p>
			)}
		</form>
	);
}
