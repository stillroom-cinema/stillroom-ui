"use client";
import { useQuery } from "@tanstack/react-query";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@workspace/ui/blocks/card/card";
import { PageHeader } from "@workspace/ui/blocks/page-header/page-header";
import { useRouter } from "next/navigation";
import CreateVideoForm from "@/components/create-video/create-video-form";
import { genreQueryOptions } from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";

export default function CreateVideo() {
	const router = useRouter();
	const { data: genres } = useQuery(genreQueryOptions.getGenres);

	return (
		<>
			<PageHeader
				title="Stillroom"
				onClick={() => router.push(APP_ROUTES.HOME)}
				isBackRequired
			></PageHeader>

			<div className="min-h-screen h-full flex flex-col mt-40">
				<div className="flex items-center justify-center">
					<Card>
						<CardContent className="w-125">
							<CardHeader>
								<CardTitle>Create video</CardTitle>
								<CardDescription>Enter details of video</CardDescription>
							</CardHeader>
							<CreateVideoForm genres={genres} />
						</CardContent>
					</Card>
				</div>
			</div>
		</>
	);
}
