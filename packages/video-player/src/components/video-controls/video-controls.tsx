import type { ChangeEvent, ReactNode } from "react";
import useKeyboardShortcuts from "../../hooks/use-keyboard-shortcuts";
import type { VideoState } from "../../types/video";
import FullScreenButton from "./fullscreen-button";
import LoadingIndicator from "./loading-indicator";
import MobileCenterControls from "./mobile-center-controls";
import MuteButton from "./mute-button";
import PlayPauseButton from "./play-pause-button";
import SeekBar from "./seek-bar";
import SeekButton from "./seek-button";
import { SettingsMenu } from "./settings-menu/settings-menu";

interface VideoControlsProps {
	togglePlay: () => void;
	seekForwardOrBackward: (isFoward?: boolean, isArrowKey?: boolean) => void;
	video: VideoState;
	updateTimeStamp: (e: ChangeEvent<HTMLInputElement>) => void;
	updateVideoLevel: (e: ChangeEvent<HTMLSelectElement>) => void;
	updateAudioTrack: (e: ChangeEvent<HTMLSelectElement>) => void;
	updateSpeed: (e: ChangeEvent<HTMLSelectElement>) => void;
	toggleMute: () => void;
	isFullScreen: boolean;
	toggleFullScreen: () => Promise<void>;
	isLoading: boolean;
	showControls?: boolean;
	topSlot?: ReactNode;
	bottomCenterSlot?: ReactNode;
}

export default function VideoControls({
	togglePlay,
	seekForwardOrBackward,
	video,
	updateTimeStamp,
	updateVideoLevel,
	updateAudioTrack,
	updateSpeed,
	toggleMute,
	isFullScreen,
	toggleFullScreen,
	isLoading,
	topSlot,
	bottomCenterSlot,
	showControls = true,
}: VideoControlsProps) {
	useKeyboardShortcuts({
		togglePlay,
		seekForwardOrBackward,
		toggleMute,
		toggleFullScreen,
	});

	return (
		<div
			className={`absolute inset-0 flex flex-col justify-between pointer-events-none z-20 transition-opacity duration-300 ${
				showControls || isLoading ? "opacity-100" : "opacity-0"
			}`}
		>
			{/* Top Bar: Gradient fade */}
			{topSlot ? (
				<div className="w-full pointer-events-auto">{topSlot}</div>
			) : (
				<div className="w-full h-16 sm:h-20" />
			)}

			{/* Center Area: Play/Seek for small screens (hidden on lg and above) */}
			<MobileCenterControls
				isPlaying={video.isPlaying}
				isLoading={isLoading}
				onTogglePlay={togglePlay}
				onSeek={seekForwardOrBackward}
			/>

			{isLoading && <LoadingIndicator variant="desktop" />}

			{/* Bottom Controls Bar (always pinned to the bottom across all screen sizes) */}
			<div className="w-full bg-linear-to-t from-black/95 via-black/70 to-transparent pt-14 pb-5 px-4 sm:px-8 flex flex-col gap-3 pointer-events-auto">
				{/* Progress Scrubber and Timestamps */}
				<SeekBar
					currentTime={video.time}
					duration={video.duration}
					onSeekChange={updateTimeStamp}
				/>

				{/* Actions Row */}
				<div className="flex items-center justify-between">
					{/* Left Actions: Play/Pause/Seek (Desktop only) + Mute (All screens) */}
					<div className="flex items-center gap-2 sm:gap-4">
						{/* Desktop-only Play & Seek controls */}
						<div className="hidden lg:flex items-center gap-3">
							<SeekButton
								direction="backward"
								variant="desktop"
								onSeek={seekForwardOrBackward}
							/>

							<PlayPauseButton
								isPlaying={video.isPlaying}
								onToggle={togglePlay}
								size="desktop"
							/>

							<SeekButton
								direction="forward"
								variant="desktop"
								onSeek={seekForwardOrBackward}
							/>
						</div>

						{/* Mute Button (always visible on all screens) */}
						<MuteButton onToggle={toggleMute} isMuted={video.isMuted} />
					</div>

					{/* Bottom Center slot Eg: Show episodes button */}
					{bottomCenterSlot && (
						<div className="flex items-center justify-center">
							{bottomCenterSlot}
						</div>
					)}

					{/* Right Actions: Settings (Quality + Audio) & Fullscreen */}
					<div className="flex items-center gap-2 sm:gap-3">
						{/* Settings Menu Button & Dropdown */}
						<SettingsMenu
							video={video}
							updateAudioTrack={updateAudioTrack}
							updateVideoLevel={updateVideoLevel}
							updateSpeed={updateSpeed}
						/>
						{/* Fullscreen Button */}
						<FullScreenButton
							isFullScreen={isFullScreen}
							onToggle={toggleFullScreen}
						/>
					</div>
				</div>
			</div>
		</div>
	);
}
