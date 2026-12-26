import { type UseMutationResult, useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { APP_ROUTES } from "@/constants/routes";
import { signInApi } from "@/services/signin";
import type { SignIn, SignInPayload } from "@/types/signin";
import { setAuthCookies } from "@/utils/auth-cookies";

export const useSignin = (): UseMutationResult<
	SignIn,
	Error,
	SignInPayload
> => {
	const router = useRouter();
	return useMutation({
		mutationFn: signInApi.signIn,
		async onSuccess(data) {
			await setAuthCookies(data);
			router.push(APP_ROUTES.HOME);
		},
		onError: (error) => {
			console.error("Failed to signin", error);
		},
	});
};
