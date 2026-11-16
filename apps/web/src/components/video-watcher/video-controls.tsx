"use client";
import {
	Check,
	ChevronsLeft,
	ChevronsRight,
	LoaderCircle,
	Maximize,
	Minimize,
	Pause,
	Play,
	Settings,
	Volume2,
	VolumeX,
} from "lucide-react";
import { type ChangeEvent, useEffect, useState } from "react";
import type { VideoState } from "@/types/video";
import { fmt } from "@/utils/time-utils";

interface VideoControlsProps {
	togglePlay: () => void;
	seekForwardOrBackward: (isFoward?: boolean, isArrowKey?: boolean) => void;
	video: VideoState;
	updateTimeStamp: (e: ChangeEvent<HTMLInputElement>) => void;
	updateVideoLevel: (e: ChangeEvent<HTMLSelectElement>) => void;
	toggleMute: () => void;
	isFullScreen: boolean;
	toggleFullScreen: () => Promise<void>;
	isLoading: boolean;
	showControls?: boolean;
}

export const VideoControls = ({
	togglePlay,
	seekForwardOrBackward,
	video,
	updateTimeStamp,
	updateVideoLevel,
	toggleMute,
	isFullScreen,
	toggleFullScreen,
	isLoading,
	showControls = true,
}: VideoControlsProps) => {
	const [isLevelMenuOpen, setIsLevelMenuOpen] = useState(false);

	const handleSelectLevel = (levelIndex: number) => {
		const syntheticEvent = {
			target: { value: String(levelIndex) },
		} as ChangeEvent<HTMLSelectElement>;
		updateVideoLevel(syntheticEvent);
		setIsLevelMenuOpen(false);
	};

	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			switch (event.key.toLowerCase()) {
				case " ":
				case "k": {
					event.preventDefault();
					togglePlay();
					break;
				}
				case "l": {
					event.preventDefault();
					seekForwardOrBackward(true);
					break;
				}
				case "j": {
					event.preventDefault();
					seekForwardOrBackward();
					break;
				}
				case "arrowright": {
					event.preventDefault();
					seekForwardOrBackward(true, true);
					break;
				}
				case "arrowleft": {
					event.preventDefault();
					seekForwardOrBackward(false, true);
					break;
				}
				case "m": {
					event.preventDefault();
					toggleMute();
					break;
				}
				case "f": {
					event.preventDefault();
					toggleFullScreen();
					break;
				}
			}
		};
		window.addEventListener("keydown", handleKeyDown);

		return () => {
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [togglePlay, seekForwardOrBackward, toggleMute, toggleFullScreen]);

	return (
		<div
			className={`absolute inset-0 flex flex-col justify-between pointer-events-none z-20 transition-opacity duration-300 ${
				showControls || isLoading ? "opacity-100" : "opacity-0"
			}`}
		>
			{/* Top Bar: Gradient fade */}
			<div className="w-full h-16 sm:h-20 bg-linear-to-b from-black/80 to-transparent pointer-events-none" />

			{/* Center Area: Play/Seek for small screens (hidden on lg and above) */}
			<div className="flex-1 flex items-center justify-center lg:hidden pointer-events-auto">
				<div className="flex items-center gap-6 sm:gap-8">
					<button
						type="button"
						onClick={() => seekForwardOrBackward(false)}
						className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-black/50 text-white/90 hover:text-white backdrop-blur-md border border-white/15 active:scale-95 transition cursor-pointer shadow-lg"
						aria-label="Rewind 10 seconds"
					>
						<ChevronsLeft className="h-7 w-7" />
						<span className="text-xs font-bold">10</span>
					</button>

					{isLoading ? (
						<div className="flex items-center justify-center h-16 w-16 rounded-full bg-black/60 text-white border border-white/25 backdrop-blur-md shadow-2xl">
							<LoaderCircle className="h-8 w-8 animate-spin" />
						</div>
					) : (
						<button
							type="button"
							onClick={togglePlay}
							className="flex items-center justify-center h-16 w-16 rounded-full bg-black/60 hover:bg-black/80 active:scale-95 text-white border border-white/25 backdrop-blur-md cursor-pointer transition shadow-2xl"
							aria-label={video.isPlaying ? "Pause" : "Play"}
						>
							{video.isPlaying ? (
								<Pause className="h-8 w-8 fill-current" />
							) : (
								<Play className="h-8 w-8 fill-current ml-1" />
							)}
						</button>
					)}

					<button
						type="button"
						onClick={() => seekForwardOrBackward(true)}
						className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-black/50 text-white/90 hover:text-white backdrop-blur-md border border-white/15 active:scale-95 transition cursor-pointer shadow-lg"
						aria-label="Forward 10 seconds"
					>
						<span className="text-xs font-bold">10</span>
						<ChevronsRight className="h-7 w-7" />
					</button>
				</div>
			</div>

			{isLoading && (
				<div className="hidden lg:flex flex-1 items-center justify-center text-white pointer-events-none">
					<LoaderCircle className="h-12 w-12 animate-spin" />
				</div>
			)}
			{/* Bottom Controls Bar (always pinned to the bottom across all screen sizes) */}
			<div className="w-full bg-linear-to-t from-black/95 via-black/70 to-transparent pt-14 pb-5 px-4 sm:px-8 flex flex-col gap-3 pointer-events-auto">
				{/* Progress Scrubber and Timestamps */}
				<div className="flex items-center gap-3 w-full">
					<span className="text-xs font-mono font-medium text-white/90 select-none min-w-10 text-right">
						{fmt(video.time)}
					</span>

					<div className="relative flex-1 flex items-center group/slider py-1">
						<input
							type="range"
							min={0}
							max={video.duration || 0}
							value={video.time}
							onChange={updateTimeStamp}
							className="w-full h-1.5 group-hover/slider:h-2 rounded-full appearance-none cursor-pointer bg-white/25 accent-primary transition-all focus:outline-none"
						/>
					</div>

					<span className="text-xs font-mono font-medium text-white/70 select-none min-w-10">
						{fmt(video.duration)}
					</span>
				</div>

				{/* Actions Row */}
				<div className="flex items-center justify-between">
					{/* Left Actions: Play/Pause/Seek (Desktop only) + Mute (All screens) */}
					<div className="flex items-center gap-2 sm:gap-4">
						{/* Desktop-only Play & Seek controls */}
						<div className="hidden lg:flex items-center gap-3">
							<button
								type="button"
								onClick={() => seekForwardOrBackward(false)}
								className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-white/90 hover:text-white hover:bg-white/10 active:scale-95 transition cursor-pointer"
								aria-label="Rewind 10 seconds"
							>
								<ChevronsLeft className="h-6 w-6" />
								<span className="text-xs font-bold">10</span>
							</button>

							<button
								onClick={(e) => {
									togglePlay();
									e.currentTarget.blur();
								}}
								type="button"
								className="flex items-center justify-center h-12 w-12 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 text-white border border-white/20 backdrop-blur-xs transition cursor-pointer shadow-md"
								aria-label={video.isPlaying ? "Pause" : "Play"}
							>
								{video.isPlaying ? (
									<Pause className="h-6 w-6 fill-current" />
								) : (
									<Play className="h-6 w-6 fill-current ml-0.5" />
								)}
							</button>

							<button
								type="button"
								onClick={() => seekForwardOrBackward(true)}
								className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-white/90 hover:text-white hover:bg-white/10 active:scale-95 transition cursor-pointer"
								aria-label="Forward 10 seconds"
							>
								<span className="text-xs font-bold">10</span>
								<ChevronsRight className="h-6 w-6" />
							</button>
						</div>

						{/* Mute Button (always visible on all screens) */}
						<button
							type="button"
							onClick={toggleMute}
							className="flex items-center justify-center h-10 w-10 rounded-full text-white/90 hover:text-white hover:bg-white/10 active:scale-95 transition cursor-pointer"
							aria-label={video.isMuted ? "Unmute" : "Mute"}
						>
							{video.isMuted ? (
								<VolumeX className="h-6 w-6" />
							) : (
								<Volume2 className="h-6 w-6" />
							)}
						</button>
					</div>

					{/* Right Actions: Quality Settings + Fullscreen */}
					<div className="flex items-center gap-2 sm:gap-3">
						{/* Quality Settings Menu */}
						<div className="relative">
							<button
								type="button"
								onClick={() => setIsLevelMenuOpen((prev) => !prev)}
								className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white/90 hover:text-white bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-xs transition cursor-pointer"
								aria-label="Quality settings"
							>
								<Settings
									className={`h-3.5 w-3.5 transition-transform duration-300 ${isLevelMenuOpen ? "rotate-45" : ""}`}
								/>
								<span className="uppercase font-semibold tracking-wide text-[11px]">
									{video.currentLevel === -1 ? "Auto" : video.level}
								</span>
							</button>

							{/* Quality Selection Popup */}
							{isLevelMenuOpen && (
								<div className="absolute right-0 bottom-full mb-3 min-w-32 rounded-xl border border-white/15 bg-neutral-900/95 p-1.5 shadow-2xl backdrop-blur-md z-30 flex flex-col gap-1 animate-in fade-in-0 zoom-in-95">
									<div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/50 border-b border-white/10">
										Quality
									</div>

									<button
										type="button"
										onClick={() => handleSelectLevel(-1)}
										className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer text-left ${
											video.level === "auto"
												? "bg-primary text-primary-foreground font-semibold"
												: "text-white/80 hover:bg-white/10 hover:text-white"
										}`}
									>
										<span>Auto</span>
										{video.level === "auto" && (
											<Check className="h-3.5 w-3.5" />
										)}
									</button>

									{video.levels.map((level, i) => {
										const isCurrent = video.level === `${level.height}p`;
										return (
											<button
												key={level.height}
												type="button"
												onClick={() => handleSelectLevel(i)}
												className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer text-left ${
													isCurrent
														? "bg-primary text-primary-foreground font-semibold"
														: "text-white/80 hover:bg-white/10 hover:text-white"
												}`}
											>
												<span>{level.height}p</span>
												{isCurrent && <Check className="h-3.5 w-3.5" />}
											</button>
										);
									})}
								</div>
							)}
						</div>

						{/* Fullscreen Button */}
						<button
							type="button"
							onClick={toggleFullScreen}
							className="flex items-center justify-center h-9 w-9 rounded-lg text-white/90 hover:text-white hover:bg-white/10 transition cursor-pointer"
							aria-label={isFullScreen ? "Exit Fullscreen" : "Enter Fullscreen"}
						>
							{isFullScreen ? (
								<Minimize className="h-5 w-5" />
							) : (
								<Maximize className="h-5 w-5" />
							)}
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};
