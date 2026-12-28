"use client";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Label } from "@workspace/ui/components/label";
import type { FormEvent } from "react";
import { useSignin } from "@/hooks/use-signin";
import type { SignInPayload } from "@/types/signin";

export const SignInForm = () => {
	const signinMutation = useSignin();
	const pending = signinMutation.isPending;

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		try {
			e.preventDefault();
			const formData = new FormData(e.currentTarget);

			const payload: SignInPayload = {
				identifier: String(formData.get("email") ?? ""),
				password: String(formData.get("password") ?? ""),
			};

			signinMutation.mutateAsync(payload);
		} catch {}
	};
	return (
		<form
			id="signin-form"
			className="flex flex-col gap-5"
			onSubmit={(e) => handleSubmit(e)}
			autoComplete="on"
		>
			<div>
				<Label
					htmlFor="email"
					className="mb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground"
				>
					Email
				</Label>
				<Input
					id="email"
					className="h-11 w-full bg-background px-3.5 text-sm placeholder:text-text-muted"
					placeholder="name@stillroom.cinema"
					name="email"
					autoComplete="email"
				/>
			</div>
			<div>
				<Label
					htmlFor="password"
					className="mb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground"
				>
					Password
				</Label>
				<Input
					id="password"
					className="h-11 w-full bg-background px-3.5 text-sm placeholder:text-text-muted"
					placeholder="Enter your password"
					name="password"
					type="password"
					autoComplete="current-password"
				/>
			</div>
			<Button
				type="submit"
				form="signin-form"
				className="mt-1 h-11 w-full text-sm font-medium"
				loading={pending}
			>
				Sign In
			</Button>
			{signinMutation.error && (
				<p
					role="alert"
					className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive-foreground"
				>
					{signinMutation.error instanceof Error
						? signinMutation.error.message
						: "Failed to sign in."}
				</p>
			)}
		</form>
	);
};
