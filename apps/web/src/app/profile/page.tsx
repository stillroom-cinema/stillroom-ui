import { dehydrate, HydrationBoundary, noop } from "@tanstack/react-query";
import { getQueryClient } from "@workspace/utils/utils/query-client";
import ProfileContent from "@/components/profile/profile-content";
import { authQueryOptions } from "@/constants/query-options";

export default async function ProfilePage() {
	const queryClient = getQueryClient();
	await queryClient.query(authQueryOptions.getMe).catch(noop);

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<ProfileContent />
		</HydrationBoundary>
	);
}
