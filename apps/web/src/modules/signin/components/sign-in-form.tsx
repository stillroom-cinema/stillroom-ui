"use client";
import { Input } from "@workspace/ui/components/input";

export const SignInForm = () => {
	return (
		<div>
			<form className="flex flex-col gap-4">
				<Input className="w-full" placeholder="Email" />
				<Input className="w-full" placeholder="Password" />
			</form>
		</div>
	);
};
