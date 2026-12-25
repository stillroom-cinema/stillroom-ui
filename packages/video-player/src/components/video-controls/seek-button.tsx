import { ChevronsLeft, ChevronsRight } from "lucide-react";

interface SeekButtonProps {
	direction: "backward" | "forward";
	onSeek: (isForward?: boolean, isArrowKey?: boolean) => void;
	variant?: "desktop" | "mobile";
	seconds?: number;
}

export default function SeekButton({
	direction,
	onSeek,
	variant = "desktop",
	seconds = 10,
}: SeekButtonProps) {
	const isForward = direction === "forward";
	const isMobile = variant === "mobile";
	const Icon = isForward ? ChevronsRight : ChevronsLeft;
	const iconClass = isMobile ? "h-7 w-7" : "h-6 w-6";

	return (
		<button
			type="button"
			onClick={() => onSeek(isForward)}
			className={
				isMobile
					? "flex items-center gap-1.5 px-3 py-2 rounded-full bg-black/50 text-white/90 hover:text-white backdrop-blur-md border border-white/15 active:scale-95 transition cursor-pointer shadow-lg"
					: "flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-white/90 hover:text-white hover:bg-white/10 active:scale-95 transition cursor-pointer"
			}
			aria-label={`${isForward ? "Forward" : "Rewind"} ${seconds} seconds`}
		>
			{isForward ? (
				<>
					<span className="text-xs font-bold">{seconds}</span>
					<Icon className={iconClass} />
				</>
			) : (
				<>
					<Icon className={iconClass} />
					<span className="text-xs font-bold">{seconds}</span>
				</>
			)}
		</button>
	);
}
