import { API_BASE_URL, API_ROUTES } from "@/constants/api-routes";
import clientFetch from "@/utils/clientfetch";
import type { SignIn, SignInPayload } from "../types/signin";

export const signInApi = {
	signIn: async (payload: SignInPayload) => {
		const endpoint = `${API_BASE_URL}${API_ROUTES.SIGN_IN}`;

		return clientFetch<SignIn>("POST", endpoint, payload);
	},
};
