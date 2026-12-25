import LoadingIndicator from "./loading-indicator";
import PlayPauseButton from "./play-pause-button";
import SeekButton from "./seek-button";

interface MobileCenterControlsProps {
	isPlaying: boolean;
	isLoading: boolean;
	onTogglePlay: () => void;
	onSeek: (isForward?: boolean, isArrowKey?: boolean) => void;
}

export default function MobileCenterControls({
	isPlaying,
	isLoading,
	onTogglePlay,
	onSeek,
}: MobileCenterControlsProps) {
	return (
		<div className="flex-1 flex items-center justify-center lg:hidden pointer-events-auto">
			<div className="flex items-center gap-6 sm:gap-8">
				<SeekButton direction="backward" onSeek={onSeek} variant="mobile" />

				{isLoading ? (
					<LoadingIndicator variant="mobile" />
				) : (
					<PlayPauseButton
						isPlaying={isPlaying}
						onToggle={onTogglePlay}
						size="mobile"
					/>
				)}

				<SeekButton direction="forward" onSeek={onSeek} variant="mobile" />
			</div>
		</div>
	);
}
