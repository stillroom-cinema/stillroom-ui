import { useMutation, useQueryClient } from "@tanstack/react-query";
import { clearAuthCookies } from "@workspace/utils/utils/auth-cookies";
import { useRouter } from "next/navigation";
import { authQueryKeys } from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import { signInApi } from "@/services/signin";

export function useLogout() {
	const queryClient = useQueryClient();
	const router = useRouter();

	return useMutation({
		mutationFn: async () => {
			await signInApi.logout();
		},
		onSuccess: async () => {
			await clearAuthCookies();
			queryClient.removeQueries({ queryKey: authQueryKeys.me });
			router.push(APP_ROUTES.HOME);
		},
		onError: (error) => {
			console.error("Failed to logout", error);
		},
	});
}

export function useLogoutAll() {
	const queryClient = useQueryClient();
	const router = useRouter();

	return useMutation({
		mutationFn: async () => {
			await signInApi.logoutAll();
		},
		onSuccess: async () => {
			await clearAuthCookies();
			queryClient.removeQueries({ queryKey: authQueryKeys.me });
			router.push(APP_ROUTES.HOME);
		},
		onError: (error) => {
			console.error("Failed to logout from all sessions", error);
		},
	});
}

export function useDeleteAccount() {
	const queryClient = useQueryClient();
	const router = useRouter();

	return useMutation({
		mutationFn: async () => {
			await signInApi.deleteMe();
		},
		onSuccess: async () => {
			await clearAuthCookies();
			queryClient.removeQueries({ queryKey: authQueryKeys.me });
			router.push(APP_ROUTES.HOME);
		},
		onError: (error) => {
			console.error("Failed to delete account", error);
		},
	});
}
