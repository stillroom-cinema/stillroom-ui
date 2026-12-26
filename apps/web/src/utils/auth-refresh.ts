import type { ApiResponse } from "@/utils/api-fetch";
import { isTokenError } from "@/utils/error";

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
