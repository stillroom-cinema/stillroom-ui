"use client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@workspace/ui/blocks/card/card";
import { VideoPlayer } from "@workspace/video-player/components/video-player/video-player";
import { videoQueryOptions } from "@/constants/query-options";

interface VideoPreviewPlayerProps {
	id: string;
}

export default function VideoPreviewPlayer({ id }: VideoPreviewPlayerProps) {
	const {
		data: stream,
		error,
		isError,
		isPending,
	} = useQuery(videoQueryOptions.getVideoStream(id));

	if (isPending) {
		return (
			<Card className="border-border-subtle bg-surface">
				<CardContent className="flex aspect-video items-center justify-center pt-6 text-sm text-muted-foreground">
					Loading preview stream...
				</CardContent>
			</Card>
		);
	}

	if (isError || !stream) {
		return (
			<Card className="border-border-subtle bg-surface">
				<CardContent className="flex aspect-video items-center justify-center pt-6 text-sm text-destructive">
					{error instanceof Error
						? error.message
						: "Failed to load preview stream."}
				</CardContent>
			</Card>
		);
	}

	return (
		<div className="aspect-video w-full overflow-hidden rounded-xl border border-border-subtle bg-black">
			<VideoPlayer stream={stream} className="h-full w-full" />
		</div>
	);
}
