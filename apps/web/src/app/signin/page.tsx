import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@workspace/ui/blocks/card/card";
import {
	PageHeader,
	PageHeaderActions,
} from "@workspace/ui/blocks/page-header/page-header";
import Link from "next/link";
import { SignInForm } from "@/components/sigin/sign-in-form";
import { APP_ROUTES } from "@/constants/routes";

export default function Home() {
	return (
		<>
			<PageHeader title="Login">
				<PageHeaderActions href={APP_ROUTES.SIGNUP}>SignUp</PageHeaderActions>
			</PageHeader>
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
						<CardFooter className="flex-col gap-3">
							<p className="text-center text-sm text-muted-foreground">
								Already have an account?{" "}
								<Link
									href={APP_ROUTES.SIGNUP}
									className="text-primary underline hover:text-primary/80"
								>
									Signup
								</Link>
							</p>
						</CardFooter>
					</Card>
				</div>
			</div>
		</>
	);
}
