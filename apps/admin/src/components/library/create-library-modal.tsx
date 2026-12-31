"use client";
import { useQuery } from "@tanstack/react-query";
import Modal from "@workspace/ui/components/modal";
import {
	TabContent,
	TabList,
	Tabs,
	TabsTrigger,
} from "@workspace/ui/components/tabs";
import { genresQueryOptions } from "@/constants/query-options";
import CreateMovieForm from "./create-movie-form";
import CreateTvShowForm from "./create-tvshow-form";

interface CreateLibraryModalProps {
	open: boolean;
	onClose: () => void;
}

export default function CreateLibraryModal({
	open,
	onClose,
}: CreateLibraryModalProps) {
	const { data: genres } = useQuery({
		...genresQueryOptions.getGenres,
		enabled: open,
	});

	return (
		<Modal open={open} onClose={onClose} size="xl" className="bg-surface">
			<Tabs defaultValue="film" className="gap-0">
				<div className="space-y-4 border-b border-border-subtle px-6 py-5 pr-14">
					<div className="space-y-1">
						<h2 className="font-serif text-2xl font-normal text-foreground">
							Create Library Item
						</h2>
						<p className="text-sm text-muted-foreground">
							Enter details for a new film or TV show.
						</p>
					</div>
					<TabList className="w-full sm:w-fit">
						<TabsTrigger value="film" className="flex-1 sm:flex-none">
							Film
						</TabsTrigger>
						<TabsTrigger value="tvshow" className="flex-1 sm:flex-none">
							TV Show
						</TabsTrigger>
					</TabList>
				</div>

				<TabContent value="film" className="pt-5">
					<CreateMovieForm
						genres={genres}
						onSuccess={onClose}
						onCancel={onClose}
					/>
				</TabContent>
				<TabContent value="tvshow" className="pt-5">
					<CreateTvShowForm onSuccess={onClose} onCancel={onClose} />
				</TabContent>
			</Tabs>
		</Modal>
	);
}
