import { API_BASE_URL, API_ROUTES } from "@/constants/api-routes";
import type { AuthTokens } from "@/types/signin";

const REFRESH_REUSE_WINDOW_MS = 5_000;
const inFlightRefreshes = new Map<
	string,
	{ promise: Promise<AuthTokens | null>; expiresAt: number }
>();

export function refreshAccessToken(
	refreshToken: string,
): Promise<AuthTokens | null> {
	const existing = inFlightRefreshes.get(refreshToken);
	if (existing && existing.expiresAt > Date.now()) return existing.promise;

	const promise = (async () => {
		try {
			const res = await fetch(`${API_BASE_URL}${API_ROUTES.AUTH_REFRESH}`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ refresh_token: refreshToken }),
				cache: "no-store",
			});

			if (!res.ok) return null;
			return (await res.json()) as AuthTokens;
		} catch {
			return null;
		}
	})();

	const entry = { promise, expiresAt: Infinity };
	inFlightRefreshes.set(refreshToken, entry);
	void promise.then((tokens) => {
		if (!tokens) {
			inFlightRefreshes.delete(refreshToken);
			return;
		}

		// Requests may arrive with the old cookie just after rotation succeeds.
		entry.expiresAt = Date.now() + REFRESH_REUSE_WINDOW_MS;
		setTimeout(() => {
			if (inFlightRefreshes.get(refreshToken) === entry) {
				inFlightRefreshes.delete(refreshToken);
			}
		}, REFRESH_REUSE_WINDOW_MS);
	});
	return promise;
}
