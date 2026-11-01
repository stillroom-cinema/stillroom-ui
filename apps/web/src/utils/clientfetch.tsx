type Method = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
export default async function clientFetch<T>(
	method: Method,
	url: string,
	body?: unknown,
): Promise<T> {
	const accessToken = localStorage.getItem("accessToken");
	const res = await fetch(url, {
		method,
		headers: {
			Authorization: `Bearer ${accessToken}`,
		},
		body: method !== "GET" ? JSON.stringify(body) : undefined,
	});
	return await res.json();
}
