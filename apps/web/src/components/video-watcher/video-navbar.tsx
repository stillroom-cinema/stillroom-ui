import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { APP_ROUTES } from "@/constants/routes";

interface VideoNavbarProps {
	showControls: boolean;
	title: string;
	videoId: string;
}

export default function VideoNavbar({
	showControls,
	title,
	videoId,
}: VideoNavbarProps) {
	return (
		<div
			className={`inset-0 absolute pt-10 w-full px-6 h-40 z-20 ${showControls ? "opacity-100" : "opacity-0"} flex items-start gap-4 bg-linear-to-b from-black to-transparent`}
		>
			<Link href={APP_ROUTES.VIDEO_DETAILS(videoId)}>
				<ArrowLeft className="h-8 w-8" />
			</Link>
			<h1 className="text-2xl font-semibold">{title}</h1>
		</div>
	);
}
