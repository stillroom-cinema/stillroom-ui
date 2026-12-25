import { type PointerEvent, useRef, useState } from "react";
import { fmt, getTimeDiff } from "../../utils/video-control-utils";

interface SeekBarProps {
	currentTime: number;
	duration: number;
	onSeekChange: (time: number) => void;
}

export default function SeekBar({
	currentTime,
	duration,
	onSeekChange,
}: SeekBarProps) {
	const trackRef = useRef<HTMLDivElement>(null);
	const [dragTime, setDragTime] = useState<number | null>(null);
	const isDragging = dragTime !== null;
	// Show drag preview while dragging, real video time otherwise
	const displayTime = dragTime ?? currentTime;
	const progress = duration ? (displayTime / duration) * 100 : 0;

	const getTimeFromClientX = (clientX: number) => {
		const track = trackRef.current;

		if (!track || !duration) return 0;

		const rect = track.getBoundingClientRect();

		// Distance form left edge of track, clamped between 0 to 1
		const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
		return ratio * duration;
	};

	const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
		e.currentTarget.setPointerCapture(e.pointerId);
		setDragTime(getTimeFromClientX(e.clientX));
	};

	const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
		if (!isDragging) return;
		setDragTime(getTimeFromClientX(e.clientX));
	};

	const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
		if (!isDragging) return;
		onSeekChange(getTimeFromClientX(e.clientX)); // Trigges HLS seek ONCE
		setDragTime(null);
	};

	const handlePointerCancel = () => {
		setDragTime(null); // cancel without seeking
	};

	return (
		<div className="flex items-center gap-3 w-full">
			<span className="text-xs font-mono font-medium text-white/90 select-none min-w-10 text-right">
				{fmt(displayTime)}
			</span>

			{/* Hit area */}
			<div
				ref={trackRef}
				role="slider"
				tabIndex={0}
				aria-label="Seek"
				aria-valuemin={0}
				aria-valuemax={duration || 0}
				aria-valuenow={displayTime}
				onPointerDown={handlePointerDown}
				onPointerMove={handlePointerMove}
				onPointerUp={handlePointerUp}
				onPointerCancel={handlePointerCancel}
				className="relative flex-1 flex items-center py-2 cursor-pointer group/slider touch-none select-none focus:outline-none"
			>
				{/* Background track */}
				<div className="relative w-full h-1.5 group-hover/slider:h-2 rounded-full bg-secondary transition-all">
					{/* Filled track */}
					<div
						className="h-full rounded-full bg-primary"
						style={{ width: `${progress}%` }}
					/>
					<div
						className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-3.5 w-3.5 rounded-full bg-primary transition-transform ${
							isDragging
								? "scale-125"
								: "scale-100 group-hover/slider:scale-110"
						}`}
						style={{ left: `${progress}%` }}
					/>
				</div>
			</div>

			<span className="text-xs font-mono font-medium text-white/70 select-none min-w-10">
				-{getTimeDiff(duration, displayTime)}
			</span>
		</div>
	);
}
