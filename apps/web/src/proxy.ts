import { type NextRequest, NextResponse } from "next/server";
import { APP_ROUTES } from "@/constants/routes";
import { isJwtExpired } from "@/utils/jwt";
import { refreshAccessToken } from "@/utils/refresh-access-token";

const ACCESS_TOKEN_COOKIE = "access_token";
const REFRESH_TOKEN_COOKIE = "refresh_token";

export async function proxy(request: NextRequest) {
	if (
		request.nextUrl.pathname === APP_ROUTES.SIGNIN ||
		request.nextUrl.pathname === APP_ROUTES.SIGNUP
	) {
		return NextResponse.next();
	}

	const accessToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
	const refreshToken = request.cookies.get(REFRESH_TOKEN_COOKIE)?.value;

	if (!refreshToken) {
		return NextResponse.next();
	}

	if (accessToken && !isJwtExpired(accessToken)) {
		return NextResponse.next();
	}

	const tokens = await refreshAccessToken(refreshToken);
	if (!tokens) {
		// A concurrent request on another instance may have rotated this token.
		// Do not delete cookies that its successful response can replace.
		return NextResponse.next();
	}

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
}

export const config = {
	matcher: [
		"/((?!_next/static|_next/image|favicon.ico|icon.svg|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
	],
};
