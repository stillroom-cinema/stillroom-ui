export interface TvShow {
	id: string;
	name: string;
	description: string;
}

export interface CreateTvShowPayload {
	name: string;
	description: string;
}
