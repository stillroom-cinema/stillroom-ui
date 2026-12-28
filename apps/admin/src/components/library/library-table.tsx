"use client";
import { useQuery } from "@tanstack/react-query";
import { videoQueryOptions } from "@/constants/query-options";

export default function LibraryTable() {
	const { data } = useQuery(videoQueryOptions.getVideos);
	console.log(data);

	return <div>Library table</div>;
}
