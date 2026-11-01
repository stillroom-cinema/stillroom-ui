import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@workspace/ui/blocks/card/card";
import { Button } from "@workspace/ui/components/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import type { Video } from "@/types/videos";

interface VideoCardProps {
	video: Video;
	onClick: (id: string) => void;
}

export default function VideoCard({ video, onClick }: VideoCardProps) {
	return (
		<Card className="w-50">
			<CardContent className="w-50 mt-4">
				<Image
					src={video.thumbnail_url}
					alt={`thumbnail-url-${video.title}`}
					width={250}
					height={250}
					loading="eager"
					className="w-auto h-auto"
				/>
			</CardContent>
			<CardHeader>
				<CardTitle className="text-xl">{video.title}</CardTitle>
				<CardDescription className="text-sm truncate">
					{video.description}
				</CardDescription>
			</CardHeader>
			<Button
				className="mx-4 mb-4"
				onClick={() => {
					onClick(video.id);
				}}
			>
				<ArrowRight />
				View details
			</Button>
		</Card>
	);
}
