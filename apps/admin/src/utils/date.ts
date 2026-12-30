import { differenceInSeconds, format } from "date-fns";

const pad = (value: number) => String(value).padStart(2, "0");

export function formatDateTime(iso: string) {
	return format(new Date(iso), "yyyy-MM-dd HH:mm:ss");
}

export function formatDuration(startIso: string, endIso: string | null) {
	const end = endIso ? new Date(endIso) : new Date();
	const total = Math.max(0, differenceInSeconds(end, new Date(startIso)));
	const hours = Math.floor(total / 3600);
	const minutes = Math.floor((total % 3600) / 60);
	const seconds = total % 60;

	return hours > 0
		? `${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`
		: `${pad(minutes)}m ${pad(seconds)}s`;
}

export function formatElapsedTime(iso: string) {
	return formatDuration(iso, null);
}
