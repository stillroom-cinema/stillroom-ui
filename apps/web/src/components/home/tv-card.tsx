import Link from "next/link";
import { APP_ROUTES } from "@/constants/routes";
import type { TvShow } from "@/types/tvshows";
import { getColorToken } from "@/utils/get-color-token";

export default function TvCard({ tvShow }: { tvShow: TvShow }) {
	const cardColor = getColorToken(tvShow.name);

	return (
		<Link href={APP_ROUTES.TV_SHOW_DETAILS(tvShow.id)}>
			<div
				className={`relative aspect-video w-full overflow-hidden border border-border`}
				style={{
					background: `linear-gradient(135deg, ${cardColor} 0%, #191815 80%)`,
				}}
			></div>
			<div className="mt-3 flex flex-col">
				<h3 className="font-serif text-3xl font-normal text-foreground group-hover:text-primary transition-colors">
					{tvShow.name}
				</h3>
				<div className="flex gap-2 items-center mt-1 text-sm font-sans text-muted-foreground">
					<p>{tvShow.description}</p>
				</div>
			</div>
		</Link>
	);
}
