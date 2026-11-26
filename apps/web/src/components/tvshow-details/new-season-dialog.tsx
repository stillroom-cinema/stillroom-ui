import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Label } from "@workspace/ui/components/label";
import Modal from "@workspace/ui/components/modal";
import type { FC, FormEvent } from "react";
import useAddSeason from "@/hooks/use-add-season";
import type { AddSeasonReq } from "@/types/tvshows";

interface NewSeasonDialogProps {
	open: boolean;
	onClose: () => void;
	seriesId: string;
}

const NewSeasonDialog: FC<NewSeasonDialogProps> = ({
	onClose,
	open,
	seriesId,
}) => {
	const addSesonmutate = useAddSeason(seriesId);

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);
		const payload: AddSeasonReq = {
			name: String(formData.get("season-name") ?? ""),
			release_year: Number(formData.get("release-year") ?? 0),
		};
		try {
			await addSesonmutate.mutateAsync(payload);
			onClose();
		} catch {}
	};

	return (
		<Modal open={open} onClose={onClose} className="min-h-auto">
			<div className="flex flex-col py-4 px-6 gap-4">
				<h1 className="text-2xl">Add Season</h1>
				<form
					id="add-season"
					className="flex flex-col gap-4"
					onSubmit={handleSubmit}
				>
					<div>
						<Label htmlFor="season-name">SEASON NAME</Label>
						<Input
							type="text"
							id="season-name"
							name="season-name"
							placeholder="Season 1"
							required
						/>
					</div>
					<div>
						<Label htmlFor="release-year">RELEASE YEAR</Label>
						<Input
							type="number"
							placeholder="2026"
							name="release-year"
							id="release-year"
							required
						/>
					</div>
				</form>
			</div>
			{/* Footer */}
			<div className="flex justify-end m-6 gap-4">
				<Button
					variant="outline"
					onClick={onClose}
					disabled={addSesonmutate.isPending}
				>
					Cancel
				</Button>
				<Button
					type="submit"
					form="add-season"
					loading={addSesonmutate.isPending}
				>
					Create Season
				</Button>
			</div>
		</Modal>
	);
};

export default NewSeasonDialog;
