import type { ChangeEvent } from "react";
import { fmt, getTimeDiff } from "../../utils/video-control-utils";

interface SeekBarProps {
	currentTime: number;
	duration: number;
	onSeekChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

export default function SeekBar({
	currentTime,
	duration,
	onSeekChange,
}: SeekBarProps) {
	const progress = duration ? (currentTime / duration) * 100 : 0;

	return (
		<div className="flex items-center gap-3 w-full">
			<span className="text-xs font-mono font-medium text-white/90 select-none min-w-10 text-right">
				{fmt(currentTime)}
			</span>

			<div className="relative flex-1 flex items-center group/slider py-1">
				<input
					type="range"
					min={0}
					max={duration || 0}
					value={currentTime}
					onChange={onSeekChange}
					style={{
						background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${progress}%, var(--secondary) ${progress}%, var(--secondary) 100%)`,
					}}
					className="video-slider w-full h-1.5 group-hover/slider:h-2 rounded-full appearance-none cursor-pointer transition-all focus:outline-none"
				/>
			</div>

			<span className="text-xs font-mono font-medium text-white/70 select-none min-w-10">
				-{getTimeDiff(duration, currentTime)}
			</span>
		</div>
	);
}
