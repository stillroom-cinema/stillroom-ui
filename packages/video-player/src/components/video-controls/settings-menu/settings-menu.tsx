import {
	ChevronRight,
	Gauge,
	Headphones,
	Settings,
	Sliders,
} from "lucide-react";
import { type ChangeEvent, useEffect, useRef, useState } from "react";
import type { VideoState } from "../../../types/video";
import AudioSubMenu from "./audio-submenu";
import QualitySubMenu from "./quality-submenu";
import SpeedSubMenu from "./speed-submenu";

interface SettingsMenuProps {
	video: VideoState;
	updateVideoLevel: (e: ChangeEvent<HTMLSelectElement>) => void;
	updateAudioTrack: (e: ChangeEvent<HTMLSelectElement>) => void;
	updateSpeed: (e: ChangeEvent<HTMLSelectElement>) => void;
}

export function SettingsMenu({
	video,
	updateVideoLevel,
	updateAudioTrack,
	updateSpeed,
}: SettingsMenuProps) {
	const [isSettingsOpen, setIsSettingsOpen] = useState(false);
	const [activeSubMenu, setActiveSubMenu] = useState<
		"main" | "quality" | "audio" | "speed"
	>("main");
	const settingsMenuRef = useRef<HTMLDivElement>(null);

	const closeMenu = () => {
		setIsSettingsOpen(false);
		setActiveSubMenu("main");
	};

	const handleSelectLevel = (levelIndex: number) => {
		updateVideoLevel({
			target: { value: String(levelIndex) },
		} as ChangeEvent<HTMLSelectElement>);
		closeMenu();
	};

	const handleSelectAudio = (index: number) => {
		updateAudioTrack({
			target: { value: String(index) },
		} as ChangeEvent<HTMLSelectElement>);
		closeMenu();
	};

	const handleSelectSpeed = (index: number) => {
		updateSpeed({
			target: { value: String(video.speeds[index]) },
		} as ChangeEvent<HTMLSelectElement>);
		closeMenu();
	};

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				settingsMenuRef.current &&
				!settingsMenuRef.current.contains(event.target as Node)
			) {
				closeMenu();
			}
		};

		if (isSettingsOpen) {
			document.addEventListener("mousedown", handleClickOutside);
		}
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, [isSettingsOpen]);

	return (
		<div className="relative" ref={settingsMenuRef}>
			<button
				type="button"
				onClick={() => {
					setIsSettingsOpen((prev) => !prev);
					setActiveSubMenu("main");
				}}
				className="flex items-center justify-center h-9 w-9 rounded-lg text-white/90 hover:text-white bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-xs transition cursor-pointer"
				aria-label="Settings"
			>
				<Settings
					className={`h-4 w-4 transition-transform duration-300 ${isSettingsOpen ? "rotate-45" : ""}`}
				/>
			</button>

			{isSettingsOpen && (
				<div className="absolute right-0 bottom-full mb-3 min-w-48 rounded-xl border border-white/15 bg-neutral-900/95 p-1.5 shadow-2xl backdrop-blur-md z-30 flex flex-col gap-1 animate-in fade-in-0 zoom-in-95">
					{activeSubMenu === "main" && (
						<>
							<div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/50 border-b border-white/10">
								Settings
							</div>

							<button
								type="button"
								onClick={() => setActiveSubMenu("quality")}
								className="flex items-center justify-between w-full px-2.5 py-2 rounded-lg text-xs font-medium text-white/80 hover:bg-white/10 hover:text-white transition cursor-pointer text-left"
							>
								<span className="flex items-center gap-2">
									<Sliders className="h-3.5 w-3.5 text-white/60" />
									<span>Quality</span>
								</span>
								<span className="flex items-center gap-1 text-[11px] text-white/50 font-normal">
									<span>
										{video.currentLevel === -1 ? "Auto" : video.level}
									</span>
									<ChevronRight className="h-3.5 w-3.5" />
								</span>
							</button>

							<button
								type="button"
								onClick={() => setActiveSubMenu("speed")}
								className="flex items-center justify-between w-full px-2.5 py-2 rounded-lg text-xs font-medium text-white/80 hover:bg-white/10 hover:text-white transition cursor-pointer text-left"
							>
								<span className="flex items-center gap-2">
									<Gauge className="h-3.5 w-3.5 text-white/60" />
									<span>Speed</span>
								</span>
								<span className="flex items-center gap-1 text-[11px] text-white/50 font-normal">
									<span>{String(video.currentSpeed)}x</span>
									<ChevronRight className="h-3.5 w-3.5" />
								</span>
							</button>

							{video.audioTracks.length > 0 && (
								<button
									type="button"
									onClick={() => setActiveSubMenu("audio")}
									className="flex items-center justify-between w-full px-2.5 py-2 rounded-lg text-xs font-medium text-white/80 hover:bg-white/10 hover:text-white transition cursor-pointer text-left"
								>
									<span className="flex items-center gap-2">
										<Headphones className="h-3.5 w-3.5 text-white/60" />
										<span>Audio</span>
									</span>
									<span className="flex items-center gap-1 text-[11px] text-white/50 font-normal">
										<span>
											{video.audioTracks[video.currentAudio]?.lang ||
												video.audioTracks[video.currentAudio]?.name ||
												`Track ${video.currentAudio + 1}`}
										</span>
										<ChevronRight className="h-3.5 w-3.5" />
									</span>
								</button>
							)}
						</>
					)}

					{activeSubMenu === "quality" && (
						<QualitySubMenu
							levels={video.levels}
							currentLevel={video.currentLevel}
							onSelect={handleSelectLevel}
							onBack={() => setActiveSubMenu("main")}
						/>
					)}

					{activeSubMenu === "audio" && (
						<AudioSubMenu
							audioTracks={video.audioTracks}
							currentAudio={video.currentAudio}
							onSelect={handleSelectAudio}
							onBack={() => setActiveSubMenu("main")}
						/>
					)}

					{activeSubMenu === "speed" && (
						<SpeedSubMenu
							speeds={video.speeds}
							currentSpeed={video.currentSpeed}
							onSelect={handleSelectSpeed}
							onBack={() => setActiveSubMenu("main")}
						/>
					)}
				</div>
			)}
		</div>
	);
}
