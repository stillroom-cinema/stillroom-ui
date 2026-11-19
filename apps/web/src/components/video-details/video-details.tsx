"use client";
import { useQuery } from "@tanstack/react-query";
import {
	PageHeader,
	PageHeaderActions,
} from "@workspace/ui/blocks/page-header/page-header";
import { Button } from "@workspace/ui/components/button";
import { Play } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
	videoDetailsQueryOptions,
	videoStreamQueryOptions,
} from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import useDeleteVideoDelete from "@/hooks/use-video-delete";
import VideoUpload from "./video-upload";

interface VideoDetailsProps {
	id: string;
}

export default function VideoDetails({ id }: VideoDetailsProps) {
	const { data: video, isLoading } = useQuery(videoDetailsQueryOptions(id));
	const { data: stream } = useQuery({
		...videoStreamQueryOptions(id),
		enabled: !isLoading && video?.status !== "draft",
	});
	const router = useRouter();
	const deleteMutation = useDeleteVideoDelete();

	const handleWatch = () => {
		router.push(APP_ROUTES.VIDEO_WATCH(id));
	};

	const handleDelete = async () => {
		if (confirm("Are you sure?")) {
			try {
				await deleteMutation.mutateAsync(id);
			} catch (err) {
				console.log("failed to delete", err);
			}
		}
	};

	if (isLoading) {
		return (
			<div className="min-h-screen bg-background flex items-center justify-center">
				<div className="animate-pulse flex flex-col items-center gap-4">
					<div className="h-10 w-10 rounded-full border-2 border-primary border-t-transparent animate-spin" />
					<p className="text-muted-foreground text-sm font-sans tracking-wide">
						Loading title...
					</p>
				</div>
			</div>
		);
	}

	if (!video) {
		return (
			<div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center gap-4">
				<h1 className="font-serif text-3xl font-normal text-foreground">
					Video not found
				</h1>
				<Link
					href={APP_ROUTES.HOME}
					className="text-sm font-sans text-primary hover:underline"
				>
					Back to Home
				</Link>
			</div>
		);
	}

	const isVideoNotUploaded = video.status === "draft";
	const durationText = stream?.duration_seconds
		? `${Math.round(stream.duration_seconds / 60)} MIN`
		: null;
	const genreText = video.genres?.length
		? video.genres.map((genre) => genre.name.toUpperCase()).join(" / ")
		: null;

	const metadataItems: string[] = [];

	if (video.release_year) metadataItems.push(`${video.release_year}`);
	if (durationText) metadataItems.push(durationText);
	if (genreText) metadataItems.push(genreText);
	return (
		<div className="min-h-screen bg-background text-foreground flex flex-col">
			{/* Header */}
			<PageHeader
				title="Stillroom"
				onClick={() => router.push(APP_ROUTES.HOME)}
				isBackRequired
			>
				{!isVideoNotUploaded && (
					<PageHeaderActions
						variant="destructive"
						icon="trash"
						onClick={handleDelete}
						loading={deleteMutation.isPending}
					>
						Delete
					</PageHeaderActions>
				)}
			</PageHeader>

			{/* Main Hero Backdrop & Content */}
			<div className="relative flex-1 min-h-[calc(100vh-85px)] overflow-hidden flex flex-col justify-start">
				{/* Background Thumbnail Image with Gradient Vignettes */}
				<div
					className="absolute inset-0 bg-cover bg-right md:bg-center bg-no-repeat"
					style={{
						backgroundImage: `url(${video.thumbnail_url})`,
					}}
				>
					{/* Left-to-right vignette: Deep background on the left covering the text area */}
					<div className="absolute inset-0 bg-linear-to-r from-background via-background/65 via-10% to-transparent" />

					{/* Bottom vignette: Blends smoothly into the bottom background */}
					<div className="absolute inset-0 bg-linear-to-t from-background via-background/60 via-15% to-transparent" />

					{/* Top vignette */}
					<div className="absolute inset-0 bg-linear-to-b from-background/70 via-transparent to-transparent h-28" />
				</div>

				{/* Hero Content */}
				<div className="relative z-10 flex flex-col px-10 md:px-16 lg:px-24 pt-16 md:pt-24 lg:pt-28 pb-20 max-w-4xl">
					{/* Title in large Instrument Serif */}
					<h1 className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-[110px] xl:text-[130px] font-normal text-foreground leading-[0.92] tracking-tight max-w-3xl">
						{video.title}
					</h1>

					{/* Metadata Line: 2026 · 26 MIN · COMEDY / SCI-FI / ACTION */}
					{metadataItems.length > 0 && (
						<div className="flex flex-wrap items-center gap-x-3 text-xs md:text-sm font-sans uppercase tracking-[0.2em] text-muted-foreground mt-8 md:mt-10">
							{metadataItems.map((item, index) => (
								<span key={item} className="inline-flex items-center gap-x-3">
									{index > 0 && (
										<span className="text-muted-foreground/60 select-none">
											·
										</span>
									)}
									<span>{item}</span>
								</span>
							))}
						</div>
					)}

					{/* Description in sans-serif Secondary text */}
					{video.description && (
						<p className="text-sm md:text-base font-sans text-muted-foreground leading-relaxed max-w-xl mt-6 md:mt-8">
							{video.description}
						</p>
					)}

					{/* Action Buttons */}
					<div className="mt-10 md:mt-12 flex flex-wrap items-center gap-4">
						{isVideoNotUploaded ? (
							<VideoUpload id={id} />
						) : (
							<Button
								onClick={handleWatch}
								className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-7 py-3.5 h-auto text-sm sm:text-base rounded-md inline-flex items-center gap-2.5 cursor-pointer shadow-sm"
							>
								<Play className="w-4 h-4 fill-none stroke-[2.5]" />
								<span>Watch Film</span>
							</Button>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
