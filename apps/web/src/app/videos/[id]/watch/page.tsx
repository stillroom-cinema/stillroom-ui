import { dehydrate, HydrationBoundary, noop } from "@tanstack/react-query";
import { VideoWatcher } from "@/components/video-watcher/video-watcher";
import { videoStreamQueryOptions } from "@/constants/query-options";
import { getQueryClient } from "@/utils/query-client";

export default async function Watch({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	const queryClient = getQueryClient();

	await queryClient.query(videoStreamQueryOptions(id)).catch(noop);
	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<VideoWatcher id={id} />
		</HydrationBoundary>
	);
}
