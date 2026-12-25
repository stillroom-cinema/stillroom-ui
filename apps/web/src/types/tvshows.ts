import type { CreateVideo } from "./videos";

export interface TvShow {
	id: string;
	name: string;
	description: string;
}

export interface Season {
	id: string;
	name: string;
	release_year: number;
}

export interface TvShowWithSeasons extends TvShow {
	seasons: Season[];
}

export interface Episode {
	id: string;
	title: string;
	description?: string;
	release_year: number;
	duration_seconds: number;
	video_type: string;
	thumbnail_url: string;
	status: string;
}

export interface SeasonWithEpisodes extends Season {
	episodes: Episode[];
}

export interface AddSeasonReq {
	name: string;
	release_year: number;
}

export interface AddEpisode extends CreateVideo {
	season_id: string;
}

export interface CreateTVShowPayload {
	name: string;
	description: string;
}
