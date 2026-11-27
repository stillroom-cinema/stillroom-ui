"use client";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@workspace/ui/blocks/page-header/page-header";
import { useRouter } from "next/navigation";
import CreateMovie from "@/components/create/create-movie";
import CreateTvShow from "@/components/create/create-tv-show";
import { genreQueryOptions } from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import {
	TabContent,
	TabList,
	Tabs,
	TabsTrigger,
} from "../../../../../packages/ui/src/components/tabs";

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

			<div className="h-full flex flex-col mt-10">
				<div className="flex items-center justify-center">
					<Tabs defaultValue="film">
						<TabList className="w-full">
							<TabsTrigger value="film" className="w-full">
								Film
							</TabsTrigger>
							<TabsTrigger value="tvshow" className="w-full">
								TV Show
							</TabsTrigger>
						</TabList>
						<TabContent value="film">
							<CreateMovie genres={genres} />
						</TabContent>
						<TabContent value="tvshow">
							<CreateTvShow />
						</TabContent>
					</Tabs>
				</div>
			</div>
		</>
	);
}
