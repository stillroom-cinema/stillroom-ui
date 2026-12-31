import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@workspace/ui/blocks/card/card";
import { PageHeader } from "@workspace/ui/blocks/page-header/page-header";
import { SignInForm } from "@/components/signin/sign-in-form";

export default function Home() {
	return (
		<>
			<PageHeader title="Login" />
			<div className="min-h-screen h-full flex flex-col justify-center">
				<div className="flex items-center justify-center">
					<Card>
						<CardHeader>
							<CardTitle>Sign In</CardTitle>
							<CardDescription>
								Enter your email below to login to your account
							</CardDescription>
						</CardHeader>
						<CardContent>
							<SignInForm />
						</CardContent>
					</Card>
				</div>
			</div>
		</>
	);
}
