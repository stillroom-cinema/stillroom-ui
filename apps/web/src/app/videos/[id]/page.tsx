import { dehydrate, HydrationBoundary, noop } from "@tanstack/react-query";
import { getQueryClient } from "@workspace/utils/utils/query-client";
import VideoDetails from "@/components/video-details/video-details";
import { videoDetailsQueryOptions } from "@/constants/query-options";

export default async function VideoDetail({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	const queryClient = getQueryClient();
	await queryClient.query(videoDetailsQueryOptions(id)).catch(noop);

	if (!id) {
		return <h1>No video found</h1>;
	}
	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<VideoDetails id={id} />
		</HydrationBoundary>
	);
}
