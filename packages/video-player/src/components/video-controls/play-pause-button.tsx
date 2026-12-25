import { Pause, Play } from "lucide-react";

interface PlayPauseButtonProps {
	isPlaying: boolean;
	onToggle: () => void;
	size?: "desktop" | "mobile";
}

export default function PlayPauseButton({
	isPlaying,
	onToggle,
	size = "mobile",
}: PlayPauseButtonProps) {
	const isLarge = size === "desktop";

	return (
		<button
			onClick={(e) => {
				onToggle();
				e.currentTarget.blur();
			}}
			type="button"
			className={
				isLarge
					? "flex items-center justify-center h-12 w-12 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 text-white border border-white/20 backdrop-blur-xs transition cursor-pointer shadow-md"
					: "flex items-center justify-center h-16 w-16 rounded-full bg-black/60 hover:bg-black/80 active:scale-95 text-white border border-white/25 backdrop-blur-md cursor-pointer transition shadow-2xl"
			}
			aria-label={isPlaying ? "Pause" : "Play"}
		>
			{isPlaying ? (
				<Pause
					className={isLarge ? "h-6 w-6 fill-current" : "h-8 w-8 fill-current"}
				/>
			) : (
				<Play
					className={
						isLarge
							? "h-6 w-6 fill-current ml-0.5"
							: "h-8 w-8 fill-current ml-1"
					}
				/>
			)}
		</button>
	);
}
