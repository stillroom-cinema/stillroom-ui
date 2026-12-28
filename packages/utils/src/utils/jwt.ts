const EXPIRY_BUFFER_SECONDS = 15;

export function isJwtExpired(token: string): boolean {
	try {
		const part = token.split(".")[1];
		if (!part) return true;

		const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
		const payload = JSON.parse(atob(base64)) as { exp?: number };
		if (typeof payload.exp !== "number") return true;

		const nowSeconds = Math.floor(Date.now() / 1000);
		return payload.exp <= nowSeconds + EXPIRY_BUFFER_SECONDS;
	} catch {
		return true;
	}
}
