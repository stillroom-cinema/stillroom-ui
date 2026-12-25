import { Check, ChevronLeft } from "lucide-react";
import type { VideoState } from "../../../types/video";
import { formatQualityLabel } from "../../../utils/video-control-utils";

interface QualitySubMenuProps {
	levels: VideoState["levels"];
	currentLevel: number;
	onSelect: (levelIndex: number) => void;
	onBack: () => void;
}

export default function QualitySubMenu({
	levels,
	currentLevel,
	onBack,
	onSelect,
}: QualitySubMenuProps) {
	return (
		<>
			<button
				type="button"
				onClick={onBack}
				className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold text-white/70 hover:text-white border-b border-white/10 cursor-pointer text-left"
			>
				<ChevronLeft className="h-3.5 w-3.5" />
				<span>Quality</span>
			</button>

			<button
				type="button"
				onClick={() => onSelect(-1)}
				className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer text-left ${
					currentLevel === -1
						? "bg-primary text-primary-foreground font-semibold"
						: "text-white/80 hover:bg-white/10 hover:text-white"
				}`}
			>
				<span>Auto</span>
				{currentLevel === -1 && <Check className="h-3.5 w-3.5" />}
			</button>

			{levels.map((level, i) => {
				const isCurrent = currentLevel === i;
				return (
					<button
						key={level.height}
						type="button"
						onClick={() => onSelect(i)}
						className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer text-left ${
							isCurrent
								? "bg-primary text-primary-foreground font-semibold"
								: "text-white/80 hover:bg-white/10 hover:text-white"
						}`}
					>
						<span>{formatQualityLabel(level)}</span>
						{isCurrent && <Check className="h-3.5 w-3.5" />}
					</button>
				);
			})}
		</>
	);
}
