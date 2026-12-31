export interface Genre {
	id: string;
	slug: string;
	name: string;
	created_at: string;
	updated_at: string;
}

export interface CreateGenrePayload {
	name: string;
	slug: string;
}

export interface UpdateGenrePayload {
	name: string;
}
