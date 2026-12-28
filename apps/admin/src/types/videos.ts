export interface Genre {
	id: string;
	name: string;
	slug: string;
}

export interface Video {
	id: string;
	title: string;
	description?: string;
	release_year: number;
	video_type: string;
	thumbnail_url: string;
	genres: Genre[];
	status: string;
}
