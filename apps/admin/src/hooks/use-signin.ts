import { type UseMutationResult, useMutation } from "@tanstack/react-query";
import { setAuthCookies } from "@workspace/utils/utils/auth-cookies";
import { useRouter } from "next/navigation";
import { APP_ROUTES } from "@/constants/routes";
import { signInApi } from "@/services/signin";
import type { SignIn, SignInPayload } from "@/types/signin";

export const useSignin = (): UseMutationResult<
	SignIn,
	Error,
	SignInPayload
> => {
	const router = useRouter();
	return useMutation({
		mutationFn: async (payload: SignInPayload) => {
			const tokens = await signInApi.signIn(payload);
			const me = await signInApi.getMe(tokens.access_token);
			if (me.role !== "ADMIN") {
				throw new Error("Access denied. Administrator account required.");
			}
			return tokens;
		},
		async onSuccess(data) {
			await setAuthCookies(data);
			router.push(APP_ROUTES.DASHBOARD);
		},
		onError: (error) => {
			console.error("Failed to signin", error);
		},
	});
};
