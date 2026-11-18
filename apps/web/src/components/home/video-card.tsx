import Image from "next/image";
import { useState } from "react";
import type { Video } from "@/types/videos";

interface VideoCardProps {
	video: Video;
	onClick: (id: string) => void;
}

export default function VideoCard({ video, onClick }: VideoCardProps) {
	const [isImageAvailable, setIsImageAvailable] = useState(true);

	return (
		<button
			type="button"
			className="w-full group cursor-pointer flex flex-col text-left focus:outline-none"
			onClick={() => onClick(video.id)}
		>
			<div className="relative aspect-video w-full overflow-hidden border border-border bg-card">
				{!isImageAvailable && (
					<div className="w-full h-full flex items-center justify-center bg-card">
						<p className="text-sm font-sans text-text-muted">
							Artwork unavailable
						</p>
					</div>
				)}
				{isImageAvailable && (
					<Image
						src={video.thumbnail_url}
						alt={`thumbnail-url-${video.title}`}
						loading="eager"
						fill
						className="object-cover transition-transform duration-300 group-hover:scale-105"
						onError={() => {
							setIsImageAvailable(false);
						}}
						draggable={false}
					/>
				)}
			</div>
			<div className="mt-3 flex flex-col">
				<h3 className="font-serif text-3xl font-normal text-foreground group-hover:text-primary transition-colors">
					{video.title}
				</h3>
				<div className="flex gap-2 items-center mt-1 text-sm font-sans text-muted-foreground">
					<p>{video.release_year}</p>
				</div>
				{video.genres.length > 0 && (
					<p className="text-xs font-sans text-text-muted mt-1">
						{video.genres.map((genre) => genre.name).join(", ")}
					</p>
				)}
			</div>
		</button>
	);
}
