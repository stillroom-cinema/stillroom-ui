"use client";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import Modal from "@workspace/ui/components/modal";
import type { FormEvent } from "react";
import { useAddSeason } from "@/hooks/use-add-season";
import type { AddSeasonPayload } from "@/types/tvshows";

interface AddSeasonModalProps {
	seriesId: string;
	open: boolean;
	onClose: () => void;
}

export default function AddSeasonModal({
	seriesId,
	open,
	onClose,
}: AddSeasonModalProps) {
	const addSeasonMutation = useAddSeason(seriesId);

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const form = e.currentTarget;
		const formData = new FormData(form);

		const payload: AddSeasonPayload = {
			name: String(formData.get("name") ?? "").trim(),
			release_year: Number(formData.get("release_year")),
		};

		try {
			await addSeasonMutation.mutateAsync(payload);
			form.reset();
			onClose();
		} catch {}
	};

	return (
		<Modal open={open} onClose={onClose} size="md" className="bg-surface">
			<form id="add-season-form" onSubmit={handleSubmit}>
				<div className="space-y-1 border-b border-border-subtle px-6 py-5 pr-14">
					<h2 className="font-serif text-2xl font-normal text-foreground">
						Add Season
					</h2>
					<p className="text-sm text-muted-foreground">
						Enter the details for the new season.
					</p>
				</div>

				<div className="flex flex-col gap-4 px-6 py-5">
					<Input
						name="name"
						placeholder="Season name (e.g. Season 1)"
						required
						className="h-11 bg-background"
					/>
					<Input
						name="release_year"
						type="number"
						placeholder="Release Year"
						required
						className="h-11 bg-background"
					/>

					{addSeasonMutation.error && (
						<p
							role="alert"
							className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive-foreground"
						>
							{addSeasonMutation.error instanceof Error
								? addSeasonMutation.error.message
								: "Failed to add season."}
						</p>
					)}
				</div>

				<div className="flex items-center justify-end gap-3 border-t border-border-subtle px-6 py-4">
					<Button
						type="button"
						variant="outline"
						onClick={onClose}
						disabled={addSeasonMutation.isPending}
					>
						Cancel
					</Button>
					<Button
						type="submit"
						form="add-season-form"
						loading={addSeasonMutation.isPending}
					>
						Add Season
					</Button>
				</div>
			</form>
		</Modal>
	);
}
