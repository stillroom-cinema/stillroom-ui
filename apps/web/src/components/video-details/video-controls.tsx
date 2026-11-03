import { Check, Pause, Play, Settings } from "lucide-react";
import { type ChangeEvent, useState } from "react";
import type { VideoState } from "@/types/video";
import { fmt } from "@/utils/time-utils";

interface VideoControlsProps {
	togglePlay: () => void;
	video: VideoState;
	updateTimeStamp: (e: ChangeEvent<HTMLInputElement>) => void;
	updateVideoLevel: (e: ChangeEvent<HTMLSelectElement>) => void;
}

export const VideoControls = ({
	togglePlay,
	video,
	updateTimeStamp,
	updateVideoLevel,
}: VideoControlsProps) => {
	const [isLevelMenuOpen, setIsLevelMenuOpen] = useState(false);

	const handleSelectLevel = (levelIndex: number) => {
		const syntheticEvent = {
			target: { value: String(levelIndex) },
		} as ChangeEvent<HTMLSelectElement>;
		updateVideoLevel(syntheticEvent);
		setIsLevelMenuOpen(false);
	};

	return (
		<div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/95 via-black/60 to-transparent pt-14 pb-5 px-6 rounded-b-xl flex flex-col gap-3 z-20 transition-opacity">
			{/* Progress Scrubber and Timestamps */}
			<div className="flex items-center gap-3 w-full">
				<span className="text-xs font-mono font-medium text-white/90 select-none min-w-10.5 text-right">
					{fmt(video.time)}
				</span>

				<div className="relative flex-1 flex items-center group/slider py-1">
					<input
						type="range"
						min={0}
						max={video.duration || 0}
						value={video.time}
						onChange={updateTimeStamp}
						className="w-full h-1.5 group-hover/slider:h-2.5 rounded-full appearance-none cursor-pointer bg-white/20 accent-primary transition-all focus:outline-none"
					/>
				</div>

				<span className="text-xs font-mono font-medium text-white/70 select-none min-w-10.5">
					{fmt(video.duration)}
				</span>
			</div>

			{/* Actions Row */}
			<div className="flex items-center justify-between py-2">
				{/* Left Actions: Play/Pause */}
				<div className="flex items-center gap-3">
					<button
						onClick={togglePlay}
						type="button"
						className="flex items-center justify-center h-15 w-15 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white transition-all cursor-pointer backdrop-blur-xs focus:outline-none ml-2"
						aria-label={video.isPlaying ? "Pause" : "Play"}
					>
						{video.isPlaying ? (
							<Pause className="h-8 w-8 fill-current" />
						) : (
							<Play className="h-8 w-8 fill-current ml-0.5" />
						)}
					</button>
				</div>

				{/* Right Actions: Quality Settings Menu */}
				<div className="relative">
					<button
						type="button"
						onClick={() => setIsLevelMenuOpen((prev) => !prev)}
						className="flex items-center gap-1.5 px-3 py-4 rounded-lg text-xs font-medium text-white/90 hover:text-white bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-xs transition cursor-pointer"
						aria-label="Quality settings"
					>
						<Settings
							className={`h-4 w-4 transition-transform duration-300 ${isLevelMenuOpen ? "rotate-45" : ""}`}
						/>
						<span className="uppercase font-semibold tracking-wide">
							{video.currentLevel === -1 ? "Auto" : video.level}
						</span>
					</button>

					{/* Quality Selection Popup */}
					{isLevelMenuOpen && (
						<div className="absolute right-0 bottom-full mb-3 min-w-35 rounded-xl border border-white/15 bg-neutral-900/95 p-1.5 shadow-2xl backdrop-blur-md z-30 flex flex-col gap-1 animate-in fade-in-0 zoom-in-95">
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
								{video.level === "auto" && <Check className="h-3.5 w-3.5" />}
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
			</div>
		</div>
	);
};
