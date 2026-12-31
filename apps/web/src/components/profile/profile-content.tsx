"use client";
import { useQuery } from "@tanstack/react-query";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@workspace/ui/blocks/card/card";
import { PageHeader } from "@workspace/ui/blocks/page-header/page-header";
import { Button } from "@workspace/ui/components/button";
import { useRouter } from "next/navigation";
import { authQueryOptions } from "@/constants/query-options";
import { APP_ROUTES } from "@/constants/routes";
import {
	useDeleteAccount,
	useLogout,
	useLogoutAll,
} from "@/hooks/use-auth-actions";
import { getErrorMessage } from "@/utils/error";

export default function ProfileContent() {
	const router = useRouter();
	const { data: user, isPending, isError } = useQuery(authQueryOptions.getMe);
	const logoutMutation = useLogout();
	const logoutAllMutation = useLogoutAll();
	const deleteAccountMutation = useDeleteAccount();

	const isBusy =
		logoutMutation.isPending ||
		logoutAllMutation.isPending ||
		deleteAccountMutation.isPending;

	const actionError =
		logoutMutation.error ??
		logoutAllMutation.error ??
		deleteAccountMutation.error;

	const handleLogoutAll = () => {
		if (
			confirm(
				"Sign out from all active devices and sessions? You will need to sign in again everywhere.",
			)
		) {
			logoutAllMutation.mutate();
		}
	};

	const handleDeleteAccount = () => {
		if (
			confirm(
				"Are you sure you want to permanently delete your account? This action cannot be undone.",
			)
		) {
			deleteAccountMutation.mutate();
		}
	};

	if (isPending) {
		return (
			<div className="min-h-screen bg-background">
				<PageHeader
					title="Profile"
					isBackRequired
					onClick={() => router.push(APP_ROUTES.HOME)}
				/>
				<p className="px-6 py-10 text-sm text-muted-foreground">
					Loading profile...
				</p>
			</div>
		);
	}

	if (isError || !user) {
		return (
			<div className="min-h-screen bg-background">
				<PageHeader
					title="Profile"
					isBackRequired
					onClick={() => router.push(APP_ROUTES.HOME)}
				/>
				<div className="mx-auto max-w-md px-6 py-20">
					<Card className="border-border-subtle bg-surface">
						<CardHeader>
							<CardTitle className="font-serif text-2xl font-normal">
								Not signed in
							</CardTitle>
							<CardDescription>
								Sign in to view your account details and manage sessions.
							</CardDescription>
						</CardHeader>
						<CardContent>
							<Button
								className="w-full"
								onClick={() => router.push(APP_ROUTES.SIGNIN)}
							>
								Sign In
							</Button>
						</CardContent>
					</Card>
				</div>
			</div>
		);
	}

	const memberSince = new Date(user.created_at).toLocaleDateString(undefined, {
		year: "numeric",
		month: "long",
		day: "numeric",
	});

	return (
		<div className="min-h-screen bg-background text-foreground">
			<PageHeader
				title="Profile"
				isBackRequired
				onClick={() => router.push(APP_ROUTES.HOME)}
			/>

			<div className="mx-auto max-w-2xl space-y-6 px-6 py-10">
				{actionError && (
					<p
						role="alert"
						className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive-foreground"
					>
						{getErrorMessage(
							actionError,
							"Something went wrong. Please try again.",
						)}
					</p>
				)}

				<Card className="border-border-subtle bg-surface">
					<CardHeader className="pb-4">
						<CardTitle className="font-serif text-2xl font-normal">
							Account
						</CardTitle>
						<CardDescription>Your Stillroom account details.</CardDescription>
					</CardHeader>
					<CardContent className="divide-y divide-border-subtle text-sm">
						<div className="flex items-center justify-between gap-4 py-3">
							<span className="text-muted-foreground">Username</span>
							<span className="text-foreground">{user.username}</span>
						</div>
						<div className="flex items-center justify-between gap-4 py-3">
							<span className="text-muted-foreground">Email</span>
							<span className="text-foreground">{user.email}</span>
						</div>
						<div className="flex items-center justify-between gap-4 pt-3">
							<span className="text-muted-foreground">Member since</span>
							<span className="text-foreground">{memberSince}</span>
						</div>
					</CardContent>
				</Card>

				<Card className="border-border-subtle bg-surface">
					<CardHeader className="pb-4">
						<CardTitle className="font-serif text-2xl font-normal">
							Sessions
						</CardTitle>
						<CardDescription>
							Manage where your account is currently signed in.
						</CardDescription>
					</CardHeader>
					<CardContent className="divide-y divide-border-subtle">
						<div className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-center sm:justify-between">
							<div className="space-y-0.5">
								<p className="text-sm font-medium text-foreground">Log out</p>
								<p className="text-xs text-muted-foreground">
									Sign out of this browser session.
								</p>
							</div>
							<Button
								variant="outline"
								onClick={() => logoutMutation.mutate()}
								loading={logoutMutation.isPending}
								disabled={isBusy}
							>
								Log out
							</Button>
						</div>
						<div className="flex flex-col gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between">
							<div className="space-y-0.5">
								<p className="text-sm font-medium text-foreground">
									Log out of all sessions
								</p>
								<p className="text-xs text-muted-foreground">
									Revoke access on every device currently signed in.
								</p>
							</div>
							<Button
								variant="outline"
								onClick={handleLogoutAll}
								loading={logoutAllMutation.isPending}
								disabled={isBusy}
							>
								Log out all
							</Button>
						</div>
					</CardContent>
				</Card>

				<Card className="border-destructive/40 bg-destructive/5">
					<CardHeader className="pb-4">
						<CardTitle className="font-serif text-2xl font-normal text-foreground">
							Danger Zone
						</CardTitle>
						<CardDescription>
							Permanently delete your account and all associated data.
						</CardDescription>
					</CardHeader>
					<CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
						<p className="text-xs text-muted-foreground">
							This action cannot be undone.
						</p>
						<Button
							variant="destructive"
							onClick={handleDeleteAccount}
							loading={deleteAccountMutation.isPending}
							disabled={isBusy}
						>
							Delete Account
						</Button>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
