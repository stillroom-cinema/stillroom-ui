import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { APP_ROUTES } from "@/constants/routes";

interface VideoNavbarProps {
	title: string;
	videoId: string;
}

export default function VideoNavbar({ title, videoId }: VideoNavbarProps) {
	return (
		<div className="pt-10 w-full px-6 h-40 z-20 flex items-start gap-4 bg-linear-to-b from-black to-transparent">
			<Link href={APP_ROUTES.VIDEO_DETAILS(videoId)}>
				<ArrowLeft className="h-8 w-8" />
			</Link>
			<h1 className="text-2xl font-semibold">{title}</h1>
		</div>
	);
}
