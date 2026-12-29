"use client";
import { Select, SelectItem } from "@workspace/ui/components/select";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Season } from "@/types/tvshows";

interface SeasonSwitcherProps {
	seasons: Season[];
	activeSeason: Season;
}

export default function SeasonSwitcher({
	seasons,
	activeSeason,
}: SeasonSwitcherProps) {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	const handleValueChange = (seasonId: string) => {
		const params = new URLSearchParams(searchParams.toString());
		params.set("seasonId", seasonId);
		router.replace(`${pathname}?${params.toString()}`, { scroll: false });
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
