"use client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@workspace/ui/blocks/card/card";
import {
	PageHeader,
	PageHeaderActions,
} from "@workspace/ui/blocks/page-header/page-header";
import { Info } from "lucide-react";
import { useRouter } from "next/navigation";
import { videoQueryOptions } from "@/constants/query-options";
import { VIDEO_DRAFT_STATUS, VIDEO_PUBLISHED_STATUS } from "@/constants/video";
import { useDeleteVideo } from "@/hooks/use-delete-video";
import VideoInfoCard from "./video-info-card";
import VideoPreviewPlayer from "./video-preview-player";
import VideoUpload from "./video-upload";

interface VideoDetailsProps {
	id: string;
}

export default function VideoDetails({ id }: VideoDetailsProps) {
	const {
		data: video,
		error,
		isError,
		isPending,
	} = useQuery(videoQueryOptions.getVideo(id));
	const deleteVideoMutation = useDeleteVideo();
	const router = useRouter();

	if (isPending) {
		return (
			<p className="px-6 mt-10 text-sm text-muted-foreground">
				Loading video details...
			</p>
		);
	}

	if (isError || !video) {
		return (
			<div className="px-6 mt-10 text-sm text-destructive">
				{error instanceof Error ? error.message : "Failed to load video."}
			</div>
		);
	}

	const handleDelete = () => {
		const confirmed = confirm(
			`Are you sure you want to delete "${video.title}"?`,
		);
		if (confirmed) {
			deleteVideoMutation.mutate(video.id);
		}
	};

	const renderLeftPanel = () => {
		if (video.status === VIDEO_DRAFT_STATUS) {
			return <VideoUpload id={video.id} />;
		}

		if (video.status === VIDEO_PUBLISHED_STATUS) {
			return <VideoPreviewPlayer id={video.id} />;
		}

		return (
			<Card className="border-border-subtle bg-surface">
				<CardContent className="flex aspect-video items-center justify-center pt-6 text-sm text-muted-foreground">
					Video status:{" "}
					<span className="ml-1 capitalize text-foreground">
						{video.status}
					</span>
				</CardContent>
			</Card>
		);
	};

	return (
		<>
			<PageHeader
				title={video.title}
				isBackRequired
				onClick={() => router.back()}
			>
				<PageHeaderActions
					title="Delete"
					variant="destructive"
					onClick={handleDelete}
					loading={deleteVideoMutation.isPending}
				/>
			</PageHeader>

			<div className="px-6 py-6 space-y-6">
				<div className="flex items-center gap-2.5 rounded-md border border-info/40 bg-info/10 px-3.5 py-2.5 text-sm text-info-foreground">
					<Info className="h-4 w-4 shrink-0 text-info" />
					<span>
						Copy the Video ID from Video Information to view its jobs in the
						Jobs page.
					</span>
				</div>

				{deleteVideoMutation.error && (
					<p
						role="alert"
						className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive-foreground"
					>
						{deleteVideoMutation.error instanceof Error
							? deleteVideoMutation.error.message
							: "Failed to delete video."}
					</p>
				)}

				<div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
					<div>{renderLeftPanel()}</div>
					<VideoInfoCard video={video} />
				</div>
			</div>
		</>
	);
}
