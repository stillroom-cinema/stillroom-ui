import type { CreateVideoPayload } from "./videos";

export interface TvShow {
	id: string;
	name: string;
	description: string;
}

export interface CreateTvShowPayload {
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
	created_at: string;
	updated_at: string;
}

export interface SeasonWithEpisodes extends Season {
	series_id: string;
	episodes: Episode[];
}

export interface AddSeasonPayload {
	name: string;
	release_year: number;
}

export interface AddEpisodePayload extends CreateVideoPayload {
	season_id: string;
}
