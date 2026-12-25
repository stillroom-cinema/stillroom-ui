import { Check, ChevronLeft } from "lucide-react";

interface SpeedSubMenuProps {
	speeds: number[];
	currentSpeed: number;
	onSelect: (speedIndex: number) => void;
	onBack: () => void;
}

export default function SpeedSubMenu({
	speeds,
	currentSpeed,
	onBack,
	onSelect,
}: SpeedSubMenuProps) {
	return (
		<>
			<button
				type="button"
				onClick={onBack}
				className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold text-white/70 hover:text-white border-b border-white/10 cursor-pointer text-left"
			>
				<ChevronLeft className="h-3.5 w-3.5" />
				<span>Speed</span>
			</button>

			{speeds.map((speed, i) => {
				const isCurrentSpeed = currentSpeed === speed;
				return (
					<button
						key={String(speed)}
						type="button"
						onClick={() => onSelect(i)}
						className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer text-left ${
							isCurrentSpeed
								? "bg-primary text-primary-foreground font-semibold"
								: "text-white/80 hover:bg-white/10 hover:text-white"
						}`}
					>
						<span>{String(speed)}x</span>
						{isCurrentSpeed && <Check className="h-3.5 w-3.5" />}
					</button>
				);
			})}
		</>
	);
}
