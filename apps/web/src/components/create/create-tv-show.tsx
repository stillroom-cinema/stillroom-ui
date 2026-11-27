import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@workspace/ui/blocks/card/card";
import CreateTvShowForm from "./create-tv-show-form";

export default function CreateTvShow() {
	return (
		<Card>
			<CardHeader>
				<CardTitle>Create TV Show</CardTitle>
				<CardDescription>Enter details of series</CardDescription>
			</CardHeader>
			<CardContent className="w-125">
				<CreateTvShowForm />
			</CardContent>
		</Card>
	);
}
