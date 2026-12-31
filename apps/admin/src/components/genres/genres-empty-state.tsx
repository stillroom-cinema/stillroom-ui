import { Tag } from "lucide-react";

export default function GenreEmtpyState() {
	return (
		<div className="flex flex-col justify-center items-center gap-2">
			<Tag className="text-primary" />
			<h1 className="font-serif text-2xl">No genres yet.</h1>
			<p>Create genres to organize films and series across Stillroom.</p>
		</div>
	);
}
