import { type UseMutationResult, useMutation } from "@tanstack/react-query";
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
		mutationFn: signInApi.signIn,
		onSuccess(data) {
			localStorage.setItem("accessToken", data.accessToken);
			router.push(APP_ROUTES.HOME);
		},
		onError: (error) => {
			console.error("Failed to signin", error);
		},
	});
};
