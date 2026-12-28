import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@workspace/ui/blocks/card/card";
import { SignInForm } from "@/components/signin/sign-in-form";

function BrandMark() {
	return (
		<div className="flex items-center gap-3">
			<div className="flex items-center gap-2.5">
				<span className="font-serif text-[26px] leading-none tracking-[-0.01em] text-foreground">
					stillroom
				</span>
				<span className="inline-flex items-center rounded border border-primary/35 bg-primary/10 px-2 py-0.75 text-[10px] font-medium uppercase leading-none tracking-[0.18em] text-primary">
					Studio
				</span>
			</div>
		</div>
	);
}

export default function SignIn() {
	return (
		<div className="relative flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
			<div
				className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(217,168,95,0.06),transparent_55%)]"
				aria-hidden="true"
			/>
			<Card className="relative w-full max-w-110 border-border-subtle bg-surface p-2 sm:p-4 shadow-2xl shadow-black/40">
				<CardHeader className="space-y-6 pb-6">
					<BrandMark />
					<div className="space-y-1.5">
						<CardTitle className="font-serif text-[34px] font-normal leading-tight tracking-[-0.01em] text-foreground">
							Administrator Sign In
						</CardTitle>
						<CardDescription className="text-sm text-muted-foreground">
							Sign in with your Stillroom administrator account.
						</CardDescription>
					</div>
				</CardHeader>
				<CardContent>
					<SignInForm />
				</CardContent>
			</Card>
		</div>
	);
}
