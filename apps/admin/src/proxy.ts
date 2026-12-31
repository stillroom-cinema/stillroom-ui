import { isJwtExpired } from "@workspace/utils/utils/jwt";
import { refreshAccessToken } from "@workspace/utils/utils/refresh-access-token";
import { type NextRequest, NextResponse } from "next/server";
import { APP_ROUTES } from "@/constants/routes";

const ACCESS_TOKEN_COOKIE = "access_token";
const REFRESH_TOKEN_COOKIE = "refresh_token";
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export async function proxy(request: NextRequest) {
	if (
		request.headers.get("next-router-prefetch") === "1" ||
		request.headers.get("purpose") === "prefetch"
	) {
		return NextResponse.next();
	}

	const { pathname } = request.nextUrl;
	const accessToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
	const refreshToken = request.cookies.get(REFRESH_TOKEN_COOKIE)?.value;

	if (pathname === APP_ROUTES.HOME || pathname === APP_ROUTES.SIGNIN) {
		if (accessToken && !isJwtExpired(accessToken)) {
			return NextResponse.redirect(new URL(APP_ROUTES.DASHBOARD, request.url));
		}
		return NextResponse.next();
	}

	if (accessToken && !isJwtExpired(accessToken)) {
		return NextResponse.next();
	}

	if (!refreshToken) {
		return NextResponse.redirect(new URL(APP_ROUTES.HOME, request.url));
	}

	const tokens = await refreshAccessToken(refreshToken);
	if (!tokens) {
		return NextResponse.redirect(new URL(APP_ROUTES.HOME, request.url));
	}

	// Update request cookies so Server Components see the rotated token during this render
	request.cookies.set(ACCESS_TOKEN_COOKIE, tokens.access_token);
	request.cookies.set(REFRESH_TOKEN_COOKIE, tokens.refresh_token);

	const response = NextResponse.next({
		request: {
			headers: request.headers,
		},
	});

	const cookieOptions = {
		httpOnly: true,
		path: "/",
		sameSite: "lax" as const,
		maxAge: COOKIE_MAX_AGE_SECONDS,
	};
	response.cookies.set(ACCESS_TOKEN_COOKIE, tokens.access_token, cookieOptions);
	response.cookies.set(
		REFRESH_TOKEN_COOKIE,
		tokens.refresh_token,
		cookieOptions,
	);

	return response;
}

export const config = {
	matcher: [
		"/((?!_next/static|_next/image|favicon.ico|icon.svg|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
	],
};
