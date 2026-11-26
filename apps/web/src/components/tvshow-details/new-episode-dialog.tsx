import Modal from "@workspace/ui/components/modal";
import CreateVideoForm from "@/components/shared/create-video-form";
import type { Genre } from "@/types/videos";

interface NewEpisodeDialogProps {
	open: boolean;
	onClose: () => void;
	seasonId: string;
	genres: Genre[] | undefined;
}

export default function NewEpisodeDialog({
	open,
	onClose,
	seasonId,
	genres,
}: NewEpisodeDialogProps) {
	return (
		<Modal open={open} onClose={onClose} className="min-h-auto">
			<div className="flex flex-col py-4 px-6 gap-4">
				<h1 className="text-2xl">Add Episode</h1>
				<CreateVideoForm
					genres={genres}
					seasonId={seasonId}
					onSuccess={onClose}
				/>
			</div>
		</Modal>
	);
}
