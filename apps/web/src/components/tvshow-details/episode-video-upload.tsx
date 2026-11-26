import Modal from "@workspace/ui/components/modal";
import VideoUpload from "../video-details/video-upload";

export function EpisodeVideoUpload({
	episodeId,
	epNum,
	title,
	open,
	onClose,
}: {
	episodeId: string;
	epNum: number;
	title: string;
	open: boolean;
	onClose: () => void;
}) {
	return (
		<Modal open={open} onClose={onClose}>
			<div className="flex flex-col gap-4 p-10">
				<h2 className="text-primary text-md tracking-wider font-serif">
					UPLOAD EPISODE VIDEO
				</h2>
				<h1 className="font-serif text-xl">
					EP {epNum} - {title}{" "}
				</h1>
				<VideoUpload id={episodeId} onSuccess={onClose} />
			</div>
		</Modal>
	);
}
