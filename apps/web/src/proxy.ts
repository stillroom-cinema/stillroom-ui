import { type NextRequest, NextResponse } from "next/server";
import { API_BASE_URL, API_ROUTES } from "@/constants/api-routes";
import type { AuthTokens } from "@/types/signin";
import { isJwtExpired } from "@/utils/jwt";

const ACCESS_TOKEN_COOKIE = "access_token";
const REFRESH_TOKEN_COOKIE = "refresh_token";

export async function proxy(request: NextRequest) {
	const accessToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
	const refreshToken = request.cookies.get(REFRESH_TOKEN_COOKIE)?.value;

	if (!refreshToken) {
		return NextResponse.next();
	}

	if (accessToken && !isJwtExpired(accessToken)) {
		return NextResponse.next();
	}

	try {
		const res = await fetch(`${API_BASE_URL}${API_ROUTES.AUTH_REFRESH}`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ refresh_token: refreshToken }),
		});

		if (!res.ok) {
			const response = NextResponse.next();
			response.cookies.delete(ACCESS_TOKEN_COOKIE);
			if (res.status === 401 || res.status === 403) {
				response.cookies.delete(REFRESH_TOKEN_COOKIE);
			}
			return response;
		}

		const tokens: AuthTokens = await res.json();

		// Update request cookies so Server Components see the new token during this render
		request.cookies.set(ACCESS_TOKEN_COOKIE, tokens.access_token);
		request.cookies.set(REFRESH_TOKEN_COOKIE, tokens.refresh_token);

		const response = NextResponse.next({
			request: {
				headers: request.headers,
			},
		});

		// Persist rotated cookies in the browser
		response.cookies.set(ACCESS_TOKEN_COOKIE, tokens.access_token, {
			path: "/",
			sameSite: "lax",
		});
		response.cookies.set(REFRESH_TOKEN_COOKIE, tokens.refresh_token, {
			path: "/",
			sameSite: "lax",
		});

		return response;
	} catch {
		return NextResponse.next();
	}
}

export const config = {
	matcher: [
		"/((?!_next/static|_next/image|favicon.ico|icon.svg|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
	],
};
