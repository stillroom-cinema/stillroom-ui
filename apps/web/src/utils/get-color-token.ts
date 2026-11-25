export function getColorToken(title: string): string {
	let hash = 0;
	title.split("").forEach((char) => {
		hash = char.charCodeAt(0) + ((hash << 5) - hash);
	});

	let colour = "#";
	for (let i = 0; i < 3; i++) {
		const val = (hash >> (i * 8)) & 0xff;
		colour += val.toString(16).padStart(2, "0");
	}
	return colour;
}
