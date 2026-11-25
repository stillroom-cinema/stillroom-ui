"use client";
import { useQuery } from "@tanstack/react-query";
import {
	PageHeader,
	PageHeaderActions,
} from "@workspace/ui/blocks/page-header/page-header";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
	tvShowsQueryOptions,
	videoQueryOptions,
} from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import type { Tab } from "@/types/tab";
import Tabs from "./tabs";
import TvCard from "./tv-card";
import VideoCard from "./video-card";

function Header({ search = true }: { search?: boolean }) {
	return (
		<PageHeader title="stillroom">
			<div className="flex gap-4">
				{search && (
					<PageHeaderActions
						href={APP_ROUTES.SEARCH}
						title="Search"
						icon="search"
						variant="secondary"
					/>
				)}
				<PageHeaderActions
					variant="outline"
					title="Signin"
					href={APP_ROUTES.SIGNIN}
				/>
				<PageHeaderActions
					icon="plus"
					title="Create"
					href={APP_ROUTES.CREATE_VIDEO}
				/>
			</div>
		</PageHeader>
	);
}

const VideoList = () => {
	const { data: videos } = useQuery(videoQueryOptions.getVideos);
	const { data: tvshows } = useQuery(tvShowsQueryOptions.getTvShows);
	const router = useRouter();
	// const [activeGenre, setActiveGenre] = useState<string>("ALL");
	const [activeTab, setActiveTab] = useState<Tab>("All");

	const showTvShow = activeTab === "All" || activeTab === "TV Shows";
	const showFilms = activeTab === "All" || activeTab === "Films";

	if (!videos && !tvshows) {
		return (
			<>
				<Header search={false} />
				<div className="flex items-center justify-center min-h-100 text-muted-foreground font-sans">
					<p>No videos yet</p>
				</div>
			</>
		);
	}

	return (
		<div className="min-h-screen bg-background text-foreground flex flex-col">
			{/* Hero / Film Collection Header */}
			<Header />

			<section className="px-10 pt-12 pb-3 bg-background">
				<p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
					YOUR COLLECTION
				</p>
				<h1 className="font-serif text-5xl md:text-6xl font-normal text-foreground mt-3 leading-tight">
					Stories worth staying for.
				</h1>
				<p className="text-base font-sans text-muted-foreground mt-3">
					Find something worth watching.
				</p>
				{/*<div className="mt-10">
					<VideoGenres
						genres={genres}
						activeGenre={activeGenre}
						setActiveGenre={setActiveGenre}
					/>
				</div>*/}
				<Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
			</section>

			{/* Collection Section */}
			<section className="flex-1 bg-surface border-t border-border px-10 py-10">
				<h2 className="text-xs font-medium uppercase tracking-[0.25em] text-text-muted mb-8 font-sans">
					THE COLLECTION
				</h2>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					{showFilms &&
						videos?.map((video) => (
							<VideoCard
								key={video.id || video.title}
								video={video}
								onClick={(id: string) => {
									router.push(APP_ROUTES.VIDEO_DETAILS(id));
								}}
							/>
						))}
					{showTvShow &&
						tvshows?.map((tvshow) => (
							<TvCard tvShow={tvshow} key={tvshow.id} />
						))}
				</div>
			</section>
		</div>
	);
};

export default VideoList;
