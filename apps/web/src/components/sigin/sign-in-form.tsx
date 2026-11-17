"use client";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import type { FormEvent } from "react";
import { useSignin } from "@/hooks/use-signin";

interface SignIn {
	identifier: string;
	password: string;
}

export const SignInForm = () => {
	const signinMutation = useSignin();
	const pending = signinMutation.isPending;

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		try {
			e.preventDefault();
			const formData = new FormData(e.currentTarget);

			const payload: SignIn = {
				identifier: String(formData.get("email")) ?? "",
				password: String(formData.get("password")) ?? "",
			};

			signinMutation.mutateAsync(payload);
		} catch {}
	};
	return (
		<form
			id="signin-form"
			className="flex flex-col gap-4"
			onSubmit={(e) => handleSubmit(e)}
		>
			<Input
				className="w-full"
				placeholder="Email"
				name="email"
				value={"sudarshana@gmail.com"}
			/>
			<Input
				className="w-full"
				placeholder="Password"
				name="password"
				value={"12345678"}
			/>
			<Button
				type="submit"
				form="signin-form"
				className="w-full"
				loading={pending}
			>
				Sign In
			</Button>
		</form>
	);
};
