import { Check, ChevronLeft } from "lucide-react";
import type { VideoState } from "../../../types/video";

interface AudioSubMenuProps {
	audioTracks: VideoState["audioTracks"];
	currentAudio: number;
	onSelect: (trackIndex: number) => void;
	onBack: () => void;
}

export default function AudioSubMenu({
	audioTracks,
	currentAudio,
	onBack,
	onSelect,
}: AudioSubMenuProps) {
	return (
		<>
			<button
				type="button"
				onClick={onBack}
				className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold text-white/70 hover:text-white border-b border-white/10 cursor-pointer text-left"
			>
				<ChevronLeft className="h-3.5 w-3.5" />
				<span>Audio Track</span>
			</button>

			{audioTracks.map((track, i) => {
				const isCurrentAudio = currentAudio === i;
				return (
					<button
						key={track.id ?? i}
						type="button"
						onClick={() => onSelect(i)}
						className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer text-left ${
							isCurrentAudio
								? "bg-primary text-primary-foreground font-semibold"
								: "text-white/80 hover:bg-white/10 hover:text-white"
						}`}
					>
						<span>{track.lang || track.name || `Track ${i + 1}`}</span>
						{isCurrentAudio && <Check className="h-3.5 w-3.5" />}
					</button>
				);
			})}
		</>
	);
}
