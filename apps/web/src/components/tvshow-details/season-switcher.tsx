"use client";
import { Select, SelectItem } from "@workspace/ui/components/select";
import type { Season } from "@/types/tvshows";

interface SeasonSwitcherProps {
	seasons: Season[];
	activeSeason: Season;
	onSeasonChange: (season: Season) => void;
}

export default function SeasonSwitcher({
	seasons,
	activeSeason,
	onSeasonChange,
}: SeasonSwitcherProps) {
	const handleValueChange = (seasonId: string) => {
		const selected = seasons.find((season) => season.id === seasonId);
		if (selected) {
			onSeasonChange(selected);
		}
	};

	return (
		<Select
			value={activeSeason.id}
			onValueChange={handleValueChange}
			placeholder="Select Season"
		>
			{seasons.map((season) => (
				<SelectItem key={season.id} value={season.id}>
					{season.name}{" "}
					<span className="text-muted-foreground">({season.release_year})</span>
				</SelectItem>
			))}
		</Select>
	);
}
