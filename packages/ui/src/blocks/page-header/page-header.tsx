"use client";

import type { IconName } from "lucide-react/dynamic";
import { useRouter } from "next/navigation";
import type { ComponentProps, ReactNode } from "react";
import { Button } from "../../components/button";
import { cn } from "../../lib/utils";

interface PageHeaderProps extends ComponentProps<"header"> {
	title: string;
	children?: ReactNode;
}

export const PageHeader = ({
	title,
	children,
	className,
	...props
}: PageHeaderProps) => {
	return (
		<header
			{...props}
			className={cn(
				"flex w-full items-center justify-between border-b border-border bg-background px-8 py-5",
				className,
			)}
		>
			<h1 className="text-2xl font-bold tracking-tight text-foreground">
				{title}
			</h1>
			{children}
		</header>
	);
};

export interface PageHeaderButtonProps {
	href: string;
	title?: string;
	children?: ReactNode;
	icon?: IconName;
}

export const PageHeaderActions = ({
	href,
	title,
	children,
	icon,
}: PageHeaderButtonProps) => {
	const router = useRouter();

	const handleClick = () => {
		router.push(href);
	};

	return (
		<Button onClick={handleClick} variant="default" iconName={icon}>
			{title || children}
		</Button>
	);
};
