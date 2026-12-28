"use server";

import { cookies } from "next/headers";

export interface AuthTokens {
	access_token: string;
	refresh_token: string;
}

const REFRESH_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export async function setAuthCookies(tokens: AuthTokens): Promise<void> {
	const store = await cookies();
	const options = {
		httpOnly: true,
		path: "/",
		sameSite: "lax" as const,
		maxAge: REFRESH_COOKIE_MAX_AGE_SECONDS,
	};

	store.set("access_token", tokens.access_token, options);
	store.set("refresh_token", tokens.refresh_token, options);
}
