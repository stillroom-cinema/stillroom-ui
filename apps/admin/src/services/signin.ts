import apiFetch from "@workspace/utils/utils/api-fetch";
import { API_ROUTES } from "@/constants/api-routes";
import type { SignIn, SignInPayload, User } from "@/types/signin";

export const signInApi = {
	signIn: async (payload: SignInPayload) => {
		const res = await apiFetch<SignIn>("POST", API_ROUTES.SIGN_IN, payload);
		if (!res.ok) throw res.error;
		return res.data;
	},
	getMe: async (accessToken?: string) => {
		const res = await apiFetch<User>(
			"GET",
			API_ROUTES.ME,
			undefined,
			accessToken,
		);
		if (!res.ok) throw res.error;
		return res.data;
	},
};
