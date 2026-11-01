import Modal from "@workspace/ui/components/modal";
import type { VideoStream } from "@/types/videos";

type VideoPlayerComponentProps = {
	open: boolean;
	stream: VideoStream;
	onClose: () => void;
};

export default function VideoPlayerComponent({
	stream,
	open,
	onClose,
}: VideoPlayerComponentProps) {
	return (
		<div>
			<Modal open={open} onClose={onClose} size="full" className="h-full">
				<video src={stream.stream_url} controls>
					<track kind="captions"></track>
				</video>
			</Modal>
		</div>
	);
}
