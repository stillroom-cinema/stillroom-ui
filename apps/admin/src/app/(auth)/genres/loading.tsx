import { Card, CardContent } from "@workspace/ui/blocks/card/card";
import { Skeleton } from "@workspace/ui/components/skeleton";

export default function GenresLoading() {
	return (
		<div className="px-10 mt-10">
			<h1 className="text-xl mb-2">Genres</h1>
			<Card>
				<CardContent className="flex items-center flex-col gap-4 justify-center pt-6">
					{Array.from({ length: 5 }).map((_, idx) => (
						<Skeleton key={idx} className="h-10 my-2"></Skeleton>
					))}
				</CardContent>
			</Card>
		</div>
	);
}
