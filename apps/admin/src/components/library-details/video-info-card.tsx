import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@workspace/ui/blocks/card/card";
import type { Video } from "@/types/videos";
import { formatDateTime, formatDuration } from "@/utils/date";
import CopyVideoIdButton from "./copy-video-id-button";

interface VideoInfoCardProps {
	video: Video;
}

export default function VideoInfoCard({ video }: VideoInfoCardProps) {
	const genresLabel =
		video.genres.length > 0
			? video.genres.map((genre) => genre.name).join(" · ")
			: "—";

	return (
		<Card className="w-full border-border-subtle bg-surface">
			<CardHeader className="pb-4">
				<CardTitle className="text-base font-medium text-foreground">
					Video Information
				</CardTitle>
			</CardHeader>
			<CardContent className="divide-y divide-border-subtle text-sm">
				<div className="flex items-center justify-between gap-4 py-3">
					<span className="text-muted-foreground">Title</span>
					<span className="text-right text-foreground">{video.title}</span>
				</div>
				<div className="flex flex-col gap-1.5 py-3">
					<span className="text-muted-foreground">Description</span>
					<p className="text-foreground">{video.description || "—"}</p>
				</div>
				<div className="flex items-center justify-between py-3">
					<span className="text-muted-foreground">Release Year</span>
					<span className="text-foreground">{video.release_year}</span>
				</div>
				<div className="flex items-center justify-between py-3">
					<span className="text-muted-foreground">Media Status</span>
					<span className="inline-flex items-center rounded-md border border-border bg-background px-2.5 py-0.5 text-xs font-medium capitalize text-foreground">
						{video.status}
					</span>
				</div>
				<div className="flex items-center justify-between py-3">
					<span className="text-muted-foreground">Duration</span>
					<span className="font-mono text-foreground">
						{formatDuration(
							new Date(0).toISOString(),
							new Date(video.duration_seconds * 1000).toISOString(),
						)}
					</span>
				</div>
				<div className="flex items-center justify-between gap-4 py-3">
					<span className="text-muted-foreground">Genres</span>
					<span className="text-right text-foreground">{genresLabel}</span>
				</div>
				<div className="flex items-center justify-between gap-4 py-3">
					<span className="text-muted-foreground">Last updated</span>
					<span className="font-mono text-xs text-foreground">
						{formatDateTime(video.updated_at)}
					</span>
				</div>
				<div className="flex items-center justify-between gap-4 pt-3">
					<span className="text-muted-foreground">Video ID</span>
					<div className="flex min-w-0 items-center gap-2">
						<span className="truncate font-mono text-xs text-foreground">
							{video.id}
						</span>
						<CopyVideoIdButton videoId={video.id} />
					</div>
				</div>
			</CardContent>
		</Card>
	);
}
