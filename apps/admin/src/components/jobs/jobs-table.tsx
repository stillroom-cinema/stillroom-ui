"use client";
import { useQuery } from "@tanstack/react-query";
import { jobQueryOptions } from "@/constants/query-options";

export default function JobsTable() {
	const { data } = useQuery(jobQueryOptions.getJobs);
	console.log(data);

	return <div></div>;
}
