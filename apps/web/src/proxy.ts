import { isJwtExpired } from "@workspace/utils/utils/jwt";
import { refreshAccessToken } from "@workspace/utils/utils/refresh-access-token";
import { type NextRequest, NextResponse } from "next/server";
import { APP_ROUTES } from "@/constants/routes";

const ACCESS_TOKEN_COOKIE = "access_token";
const REFRESH_TOKEN_COOKIE = "refresh_token";

export async function proxy(request: NextRequest) {
	if (
		request.nextUrl.pathname === APP_ROUTES.SIGNIN ||
		request.nextUrl.pathname === APP_ROUTES.SIGNUP
	) {
		return NextResponse.next();
	}

	if (
		request.headers.get("next-router-prefetch") === "1" ||
		request.headers.get("purpose") === "prefetch"
	) {
		return NextResponse.next();
	}

	const accessToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
	const refreshToken = request.cookies.get(REFRESH_TOKEN_COOKIE)?.value;
	const meta = {
		method: request.method,
		path: request.nextUrl.pathname,
		isRsc: request.headers.has("rsc"),
		isServerAction: request.headers.has("next-action"),
		hasAccess: Boolean(accessToken),
		hasRefresh: Boolean(refreshToken),
	};

	if (!refreshToken) {
		return NextResponse.next();
	}

	if (accessToken && !isJwtExpired(accessToken)) {
		return NextResponse.next();
	}

	const startMs = Date.now();
	console.info("[auth-proxy] refreshing", {
		...meta,
		accessExpired: accessToken ? isJwtExpired(accessToken) : null,
	});

	const tokens = await refreshAccessToken(refreshToken);
	if (!tokens) {
		console.warn("[auth-proxy] refresh_failed", {
			...meta,
			durationMs: Date.now() - startMs,
		});
		// A concurrent request on another instance may have rotated this token.
		// Do not delete cookies that its successful response can replace.
		return NextResponse.next();
	}

	console.info("[auth-proxy] refresh_ok", {
		...meta,
		durationMs: Date.now() - startMs,
		tokenRotated: tokens.refresh_token !== refreshToken,
	});

	// Update request cookies so Server Components see the new token during this render
	request.cookies.set(ACCESS_TOKEN_COOKIE, tokens.access_token);
	request.cookies.set(REFRESH_TOKEN_COOKIE, tokens.refresh_token);

	const response = NextResponse.next({
		request: {
			headers: request.headers,
		},
	});

	// Persist rotated cookies in the browser
	const cookieOptions = {
		httpOnly: true,
		path: "/",
		sameSite: "lax" as const,
		maxAge: 60 * 60 * 24 * 7,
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
