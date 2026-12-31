"use client";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import TextArea from "@workspace/ui/components/textarea";
import type { FormEvent } from "react";
import { useCreateTvShow } from "@/hooks/use-create-tvshow";
import type { CreateTvShowPayload } from "@/types/tvshows";

interface CreateTvShowFormProps {
	onSuccess?: () => void;
	onCancel?: () => void;
}

export default function CreateTvShowForm({
	onSuccess,
	onCancel,
}: CreateTvShowFormProps) {
	const createTvShowMutation = useCreateTvShow();

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const form = e.currentTarget;
		const formData = new FormData(form);

		const payload: CreateTvShowPayload = {
			name: String(formData.get("name") ?? "").trim(),
			description: String(formData.get("description") ?? "").trim(),
		};

		try {
			await createTvShowMutation.mutateAsync(payload);
			form.reset();
			onSuccess?.();
		} catch {}
	};

	return (
		<form id="create-tvshow-form" onSubmit={handleSubmit} autoComplete="on">
			<div className="flex flex-col gap-4 px-6 pb-6">
				<Input
					placeholder="Name"
					required
					name="name"
					className="h-11 bg-background"
					autoComplete="on"
				/>
				<TextArea
					placeholder="Description"
					required
					name="description"
					className="bg-background"
					autoComplete="on"
				/>

				{createTvShowMutation.error && (
					<p
						role="alert"
						className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive-foreground"
					>
						{createTvShowMutation.error instanceof Error
							? createTvShowMutation.error.message
							: "Failed to create TV show."}
					</p>
				)}
			</div>

			<div className="flex items-center justify-end gap-3 border-t border-border-subtle px-6 py-4">
				{onCancel && (
					<Button
						type="button"
						variant="outline"
						onClick={onCancel}
						disabled={createTvShowMutation.isPending}
					>
						Cancel
					</Button>
				)}
				<Button
					type="submit"
					form="create-tvshow-form"
					loading={createTvShowMutation.isPending}
				>
					Create
				</Button>
			</div>
		</form>
	);
}
