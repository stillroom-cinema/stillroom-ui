"use server";
import { cookies } from "next/headers";
import { API_ROUTES } from "@/constants/api-routes";
import type { AuthTokens } from "@/types/signin";
import apiFetch from "@/utils/api-fetch";

const ACCESS_TOKEN_COOKIE = "access_token";
const REFRESH_TOKEN_COOKIE = "refresh_token";

// Prevent concurrent requests from rotating the same refresh token twice
const inFlightRefreshes = new Map<string, Promise<AuthTokens | null>>();

export async function refreshAccessToken(): Promise<AuthTokens | null> {
	const cookieStore = await cookies();
	const refreshToken = cookieStore.get(REFRESH_TOKEN_COOKIE)?.value;
	if (!refreshToken) return null;

	const existing = inFlightRefreshes.get(refreshToken);
	if (existing) return existing;

	const promise = (async () => {
		try {
			const res = await apiFetch<AuthTokens>("POST", API_ROUTES.AUTH_REFRESH, {
				refresh_token: refreshToken,
			});

			if (!res.ok) {
				try {
					cookieStore.delete(ACCESS_TOKEN_COOKIE);
					if (res.status === 401 || res.status === 403) {
						cookieStore.delete(REFRESH_TOKEN_COOKIE);
					}
				} catch {
					// Cannot mutate cookies during Server Component renders
				}
				return null;
			}

			try {
				cookieStore.set(ACCESS_TOKEN_COOKIE, res.data.access_token);
				cookieStore.set(REFRESH_TOKEN_COOKIE, res.data.refresh_token);
			} catch {
				// Cannot mutate cookies during Server Component renders
			}
			return res.data;
		} catch {
			return null;
		} finally {
			inFlightRefreshes.delete(refreshToken);
		}
	})();

	inFlightRefreshes.set(refreshToken, promise);
	return promise;
}
