import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@workspace/ui/blocks/card/card";
import type { Genre } from "@/types/videos";
import CreateVideoForm from "../shared/create-video-form";

interface CreateMovieProps {
	genres: Genre[] | undefined;
}

export default function CreateMovie({ genres }: CreateMovieProps) {
	return (
		<Card>
			<CardHeader>
				<CardTitle>Create video</CardTitle>
				<CardDescription>Enter details of video</CardDescription>
			</CardHeader>
			<CardContent className="w-125">
				<CreateVideoForm genres={genres} />
			</CardContent>
		</Card>
	);
}
