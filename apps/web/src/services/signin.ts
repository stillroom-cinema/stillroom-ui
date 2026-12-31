import apiFetch from "@workspace/utils/utils/api-fetch";
import { getRefreshToken } from "@workspace/utils/utils/auth-cookies";
import { withTokenRefresh } from "@workspace/utils/utils/auth-refresh";
import { API_ROUTES } from "@/constants/api-routes";
import type {
	AuthMessageResponse,
	SignIn,
	SignInPayload,
	User,
} from "../types/signin";

export const signInApi = {
	signIn: async (payload: SignInPayload) => {
		const res = await apiFetch<SignIn>("POST", API_ROUTES.SIGN_IN, payload);
		if (!res.ok) throw res.error;
		return res.data;
	},
	getMe: async () => {
		const res = await withTokenRefresh(() =>
			apiFetch<User>("GET", API_ROUTES.ME),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	logout: async () => {
		const refreshToken = await getRefreshToken();
		if (!refreshToken) {
			return { message: "logged out" };
		}
		const res = await apiFetch<AuthMessageResponse>("POST", API_ROUTES.LOGOUT, {
			refresh_token: refreshToken,
		});
		if (!res.ok) throw res.error;
		return res.data;
	},
	logoutAll: async () => {
		const res = await withTokenRefresh(() =>
			apiFetch<AuthMessageResponse>("POST", API_ROUTES.LOGOUT_ALL),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
	deleteMe: async () => {
		const res = await withTokenRefresh(() =>
			apiFetch<AuthMessageResponse>("DELETE", API_ROUTES.ME),
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
};
