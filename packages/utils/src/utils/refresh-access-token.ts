import type { AuthTokens } from "./auth-cookies";

const AUTH_REFRESH_ENDPOINT = "/v1/auth/refresh";
const REFRESH_REUSE_WINDOW_MS = 60_000;
const inFlightRefreshes = new Map<
	string,
	{ promise: Promise<AuthTokens | null>; expiresAt: number }
>();

export function refreshAccessToken(
	refreshToken: string,
): Promise<AuthTokens | null> {
	const existing = inFlightRefreshes.get(refreshToken);
	if (existing && existing.expiresAt > Date.now()) {
		console.info("[auth-refresh] reused_inflight_or_grace", {
			inGraceWindow: existing.expiresAt !== Infinity,
			graceMsLeft:
				existing.expiresAt === Infinity
					? null
					: existing.expiresAt - Date.now(),
		});
		return existing.promise;
	}

	console.info("[auth-refresh] calling_api_refresh", {
		mapSize: inFlightRefreshes.size,
	});

	const promise = (async () => {
		try {
			const res = await fetch(
				`${process.env.NEXT_PUBLIC_API_BASE_URL}${AUTH_REFRESH_ENDPOINT}`,
				{
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ refresh_token: refreshToken }),
					cache: "no-store",
				},
			);

			if (!res.ok) {
				console.warn("[auth-refresh] api_refresh_failed", {
					status: res.status,
				});
				return null;
			}
			console.info("[auth-refresh] api_refresh_ok", {
				status: res.status,
			});
			return (await res.json()) as AuthTokens;
		} catch (err) {
			console.error("[auth-refresh] api_refresh_error", {
				message: err instanceof Error ? err.message : "unknown error",
			});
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
