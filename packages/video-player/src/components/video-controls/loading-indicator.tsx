import { LoaderCircle } from "lucide-react";

interface LoadingIndicatorProps {
	variant?: "desktop" | "mobile";
}

export default function LoadingIndicator({
	variant = "desktop",
}: LoadingIndicatorProps) {
	if (variant === "mobile") {
		return (
			<div className="flex items-center justify-center h-16 w-16 rounded-full bg-black/60 text-white border border-white/25 backdrop-blur-md shadow-2xl">
				<LoaderCircle className="h-8 w-8 animate-spin" />
			</div>
		);
	}

	return (
		<div className="hidden lg:flex flex-1 items-center justify-center text-white pointer-events-none">
			<LoaderCircle className="h-12 w-12 animate-spin" />
		</div>
	);
}
