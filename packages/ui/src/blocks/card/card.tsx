import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

export const CardRoot = ({
	className,
	children,
	...props
}: ComponentProps<"div">) => {
	return (
		<div
			{...props}
			className={cn(
				"flex flex-col rounded-xl border border-border bg-card text-card-foreground shadow-sm",
				className,
			)}
		>
			{children}
		</div>
	);
};

export const CardHeader = ({
	className,
	children,
	...props
}: ComponentProps<"div">) => {
	return (
		<div {...props} className={cn("flex flex-col space-y-1.5 p-6", className)}>
			{children}
		</div>
	);
};

export const CardTitle = ({
	className,
	children,
	...props
}: ComponentProps<"h2">) => {
	return (
		<h2
			{...props}
			className={cn(
				"text-2xl font-semibold leading-none tracking-tight text-card-foreground",
				className,
			)}
		>
			{children}
		</h2>
	);
};

export const CardDescription = ({
	className,
	children,
	...props
}: ComponentProps<"p">) => {
	return (
		<p {...props} className={cn("text-sm text-muted-foreground", className)}>
			{children}
		</p>
	);
};

export const CardContent = ({
	className,
	children,
	...props
}: ComponentProps<"div">) => {
	return (
		<div {...props} className={cn("p-6 pt-0", className)}>
			{children}
		</div>
	);
};

export const CardFooter = ({
	className,
	children,
	...props
}: ComponentProps<"div">) => {
	return (
		<div {...props} className={cn("flex items-center p-6 pt-0", className)}>
			{children}
		</div>
	);
};

export const Card = Object.assign(CardRoot, {
	Header: CardHeader,
	Title: CardTitle,
	Description: CardDescription,
	Content: CardContent,
	Footer: CardFooter,
});
