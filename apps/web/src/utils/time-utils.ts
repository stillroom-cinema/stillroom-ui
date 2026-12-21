export function fmt(s: number): string {
	if (!Number.isFinite(s) || s < 0) return "0:00";

	const totalSeconds = Math.floor(s);
	const hours = Math.floor(totalSeconds / 3600);
	const minutes = Math.floor((totalSeconds % 3600) / 60);
	const seconds = totalSeconds % 60;

	const paddedSeconds = seconds.toString().padStart(2, "0");

	if (hours > 0) {
		const paddedMinutes = minutes.toString().padStart(2, "0");
		return `${hours}:${paddedMinutes}:${paddedSeconds}`;
	}

	return `${minutes}:${paddedSeconds}`;
}

export function formatDuration(seconds?: number): string {
	if (!seconds || seconds <= 0 || !Number.isFinite(seconds)) return "";
	const hours = Math.floor(seconds / 3600);
	const mins = Math.floor((seconds % 3600) / 60);
	if (hours > 0) {
		return `${hours}h ${mins}m`;
	}
	return `${mins}m`;
}

export function getTimeDiff(total: number, cur: number): string {
	const diff = total - cur;
	const result = fmt(diff);

	return result;
}
