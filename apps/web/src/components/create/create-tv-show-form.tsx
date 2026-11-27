import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import TextArea from "@workspace/ui/components/textarea";
import type { FormEvent } from "react";
import useCreateTvShow from "@/hooks/use-create-tvshow";
import type { CreateTVShowPayload } from "@/types/tvshows";

export default function CreateTvShowForm() {
	const createTvShowMutation = useCreateTvShow();

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const formValues = new FormData(e.currentTarget);

		const payload: CreateTVShowPayload = {
			name: String(formValues.get("name") ?? ""),
			description: String(formValues.get("description") ?? ""),
		};

		try {
			await createTvShowMutation.mutateAsync(payload);
		} catch {}
	};

	return (
		<form
			className="flex flex-col gap-4"
			id="create-tv-show"
			onSubmit={(e) => handleSubmit(e)}
			autoComplete="on"
		>
			<Input placeholder="Name" required name="name" autoComplete="on" />
			<TextArea
				placeholder="Description"
				required
				name="description"
				autoComplete="on"
			/>
			<Button
				type="submit"
				form="create-tv-show"
				loading={createTvShowMutation.isPending}
			>
				Create TV Show
			</Button>
		</form>
	);
}
