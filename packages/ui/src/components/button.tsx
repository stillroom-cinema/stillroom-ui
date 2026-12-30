"use client";

import { Loader } from "lucide-react";
import { DynamicIcon, type IconName } from "lucide-react/dynamic";
import type { ComponentProps } from "react";
import type { ClassNameValue } from "tailwind-merge";
import { cn } from "../lib/utils";

export type Variant =
	| "default"
	| "destructive"
	| "outline"
	| "secondary"
	| "ghost"
	| "link";

interface ButtonProps extends ComponentProps<"button"> {
	variant?: Variant;
	loading?: boolean;
	iconName?: IconName;
}

const baseButtonClasses =
	"inline-flex items-center justify-center rounded-md px-6 py-2 text-md font-medium transition-colors hover:cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";

const variantClasses: Record<Variant, ClassNameValue> = {
	default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm",
	destructive:
		"bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-sm",
	outline:
		"border border-input bg-background hover:bg-accent hover:text-accent-foreground shadow-sm",
	secondary:
		"bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-sm",
	ghost: "hover:bg-accent hover:text-accent-foreground",
	link: "text-primary underline-offset-4 hover:underline",
};

export function buttonVariants({
	variant = "default",
	className,
}: {
	variant?: Variant;
	className?: ClassNameValue;
} = {}) {
	return cn(baseButtonClasses, variantClasses[variant], className);
}

export const Button = ({
	variant = "default",
	className,
	children,
	loading,
	iconName,
	...props
}: ButtonProps) => {
	return (
		<button
			{...props}
			className={buttonVariants({ variant, className })}
			disabled={loading}
		>
			{iconName && (
				<DynamicIcon
					name={iconName}
					className={`h-5 w-5 ${children && "mr-2"}`}
				/>
			)}
			{loading && (
				<div className="animate-spin mr-2">
					<Loader size={14} />
				</div>
			)}
			{children}
		</button>
	);
};
