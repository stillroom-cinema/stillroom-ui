import type { ApiResponse } from "./api-fetch";

function isTokenError(error: unknown): boolean {
	if (!error || typeof error !== "object") return false;
	const err = error as Record<string, unknown>;
	const errorMsg = typeof err.error === "string" ? err.error : "";
	return (
		(err.status === "Error" && errorMsg.includes("invalid or expired token")) ||
		errorMsg.includes("authorization header is required")
	);
}

export async function withTokenRefresh<T>(
	request: () => Promise<ApiResponse<T>>,
): Promise<ApiResponse<T>> {
	const res = await request();
	if (
		typeof window !== "undefined" &&
		!res.ok &&
		res.status === 401 &&
		isTokenError(res.error)
	) {
		console.warn("[auth-retry] 401 token error, retrying after 250ms", {
			status: res.status,
			error: res.error?.error,
		});
		// A fresh browser request passes through the proxy again with the latest
		// cookies, including a token rotated by a concurrent request.
		await new Promise((resolve) => setTimeout(resolve, 250));
		return request();
	}
	return res;
}
