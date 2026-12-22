import type { ApiResponse } from "@/utils/api-fetch";
import { isTokenError } from "@/utils/error";
import { refreshAccessToken } from "@/utils/refresh-access-token";

export { refreshAccessToken };

export async function withTokenRefresh<T>(
	request: (accessToken?: string) => Promise<ApiResponse<T>>,
): Promise<ApiResponse<T>> {
	const res = await request();
	if (!res.ok && isTokenError(res.error)) {
		const tokens = await refreshAccessToken();
		if (tokens) {
			return request(tokens.access_token);
		}
	}
	return res;
}
