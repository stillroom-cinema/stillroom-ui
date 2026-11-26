export function toFirstLetterCapitalize(str: string): string {
	let output: string = "";

	str.split(" ").forEach((word) => {
		const capitilized = word.charAt(0).toUpperCase() + word.slice(1);
		output += `${capitilized} `;
	});

	return output;
}
