import { Maximize, Minimize } from "lucide-react";

interface FullScreenButtonProps {
	isFullScreen: boolean;
	onToggle: () => void;
}

export default function FullScreenButton({
	isFullScreen,
	onToggle,
}: FullScreenButtonProps) {
	return (
		<button
			type="button"
			onClick={onToggle}
			className="flex items-center justify-center h-9 w-9 rounded-lg text-white/90 hover:text-white hover:bg-white/10 transition cursor-pointer"
			aria-label={isFullScreen ? "Exit Fullscreen" : "Enter Fullscreen"}
		>
			{isFullScreen ? (
				<Minimize className="h-5 w-5" />
			) : (
				<Maximize className="h-5 w-5" />
			)}
		</button>
	);
}
