export function formatQualityLabel(
	level?: {
		width?: number;
		height?: number;
	} | null,
): string {
	if (!level?.height) return "Auto";

	// Check height first for standard/portrait/square, then width for ultrawide/cinematic
	if (level.height >= 1080 || (level.width && level.width >= 1920))
		return "1080p";
	if (level.height >= 720 || (level.width && level.width >= 1280))
		return "720p";
	if (level.height >= 480 || (level.width && level.width >= 854)) return "480p";
	if (level.height >= 360 || (level.width && level.width >= 640)) return "360p";

	return `${level.height}p`;
}
