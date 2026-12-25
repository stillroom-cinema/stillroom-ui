import { Volume2, VolumeX } from "lucide-react";

interface MuteButtonProps {
	isMuted: boolean;
	onToggle: () => void;
}

export default function MuteButton({ isMuted, onToggle }: MuteButtonProps) {
	return (
		<button
			type="button"
			onClick={onToggle}
			className="flex items-center justify-center h-10 w-10 rounded-full text-white/90 hover:text-white hover:bg-white/10 active:scale-95 transition cursor-pointer"
			aria-label={isMuted ? "Unmute" : "Mute"}
		>
			{isMuted ? (
				<VolumeX className="h-6 w-6" />
			) : (
				<Volume2 className="h-6 w-6" />
			)}
		</button>
	);
}
