"use client";
import { useQuery } from "@tanstack/react-query";
import { Play } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
	videoDetailsQueryOptions,
	videoStreamQueryOptions,
} from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import { isTokenError } from "@/utils/error";
import { formatDuration } from "@/utils/time-utils";
import GenreChip from "../shared/genre";
import VideoPlayer from "./video-player";

interface VideoDetailsProps {
	id: string;
}

export default function VideoDetails({ id }: VideoDetailsProps) {
	const { data: video, isLoading } = useQuery(videoDetailsQueryOptions(id));
	const {
		data: stream,
		error,
		isPending,
	} = useQuery(videoStreamQueryOptions(id));
	const [isPlayerVisible, setIsPlayerVisible] = useState(false);
	const router = useRouter();

	const handleWatch = () => {
		if (error && isTokenError(error)) {
			router.push(APP_ROUTES.SIGNIN);
			return;
		}
		if (!isPending && stream) {
			setIsPlayerVisible(true);
		}
	};

	if (isLoading) {
		return (
			<div className="min-h-screen bg-[#00050d] flex items-center justify-center">
				<div className="animate-pulse flex flex-col items-center gap-4">
					<div className="h-12 w-12 rounded-full border-4 border-[#00a8e1] border-t-transparent animate-spin" />
					<p className="text-white/60 text-sm font-medium tracking-wide">
						Loading title...
					</p>
				</div>
			</div>
		);
	}

	if (!video) {
		return (
			<div className="min-h-screen bg-[#00050d] text-white flex flex-col items-center justify-center gap-4">
				<h1 className="text-3xl font-bold">Video not found</h1>
				<Link
					href={APP_ROUTES.HOME}
					className="text-sm font-semibold text-[#00a8e1] hover:underline"
				>
					Back to Home
				</Link>
			</div>
		);
	}

	const durationText = formatDuration(stream?.duration_seconds);

	return (
		<div className="relative min-h-screen bg-[#00050d] text-white overflow-hidden">
			<div
				className="absolute inset-0 bg-cover bg-center bg-no-repeat"
				style={{
					backgroundImage: `url(${video.thumbnail_url})`,
				}}
			>
				{/* Horizontal Vignette: Deep black on the left, fading towards the right */}
				<div className="absolute inset-0 bg-linear-to-r from-[#00050d] via-[#00050d]/85 via-40% to-transparent" />

				{/* Bottom Vignette: Blends smoothly into the page background */}
				<div className="absolute inset-0 bg-linear-to-t from-[#00050d] via-[#00050d]/50 via-20% to-transparent" />

				{/* Top Vignette for header readability */}
				<div className="absolute inset-0 bg-linear-to-b from-black/70 via-transparent to-transparent h-32" />
			</div>

			{/* Main Content Area */}
			<div className="relative z-10 flex flex-col justify-center min-h-screen max-w-7xl mx-auto px-6 md:px-12 lg:px-16 pt-24 pb-16">
				<div className="max-w-2xl flex flex-col gap-5">
					{/* Title */}
					<h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tight drop-shadow-md">
						{video.title}
					</h1>

					{/* Metadata Badges */}
					<div className="flex flex-wrap items-center gap-3 text-xs md:text-sm font-medium text-white/80">
						{video.release_year && <span>{video.release_year}</span>}

						{durationText && (
							<>
								<span className="text-white/40">•</span>
								<span>{durationText}</span>
							</>
						)}

						<span className="text-white/40">•</span>

						<span className="px-1.5 py-0.5 rounded border border-white/30 text-[11px] font-semibold text-white/90">
							UHD
						</span>

						<span className="px-1.5 py-0.5 rounded border border-white/30 text-[11px] font-semibold text-white/90">
							HDR
						</span>
					</div>

					{/* Genres */}
					{video.genres && video.genres.length > 0 && (
						<div className="flex flex-wrap items-center gap-2 pt-1">
							{video.genres.map((genre) => (
								<GenreChip genre={genre} key={genre.id} />
							))}
						</div>
					)}

					{/* Description */}
					{video.description && (
						<p className="text-base md:text-lg text-white/80 leading-relaxed drop-shadow line-clamp-4">
							{video.description}
						</p>
					)}

					{/* Action Buttons Row */}
					<div className="flex flex-wrap items-center gap-4 pt-3">
						<button
							onClick={handleWatch}
							type="button"
							className="flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-lg bg-white text-black font-bold text-sm md:text-base hover:bg-white/90 active:scale-95 transition-all shadow-xl cursor-pointer"
						>
							<Play className="h-5 w-5 fill-current" />
							<span>Watch Now</span>
						</button>
					</div>
				</div>
			</div>

			{/* Fullscreen Video Player Modal */}
			{isPlayerVisible && stream && (
				<VideoPlayer
					stream={stream}
					open={isPlayerVisible}
					onClose={() => {
						setIsPlayerVisible(false);
					}}
				/>
			)}
		</div>
	);
}
