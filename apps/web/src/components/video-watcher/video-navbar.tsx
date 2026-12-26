"use client";
import { Button } from "@workspace/ui/components/button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { APP_ROUTES } from "@/constants/routes";

interface VideoNavbarProps {
	title: string;
	tvShowId: string | null;
	videoId: string;
}

export default function VideoNavbar({
	title,
	videoId,
	tvShowId,
}: VideoNavbarProps) {
	const router = useRouter();

	const handleBack = () => {
		if (tvShowId != null) {
			router.push(APP_ROUTES.TV_SHOW_DETAILS(tvShowId));
			return;
		}
		router.push(APP_ROUTES.VIDEO_DETAILS(videoId));
	};
	return (
		<div className="pt-5 w-full px-6 z-20 flex items-center gap-4 bg-linear-to-b from-black to-transparent">
			<Button onClick={() => handleBack()} variant="link" className="px-0">
				<ArrowLeft className="h-8 w-8" />
			</Button>
			<h1 className="text-2xl font-semibold">{title}</h1>
		</div>
	);
}
