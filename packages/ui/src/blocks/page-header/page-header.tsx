"use client";

import { ArrowLeft } from "lucide-react";
import type { IconName } from "lucide-react/dynamic";
import { useRouter } from "next/navigation";
import type { ComponentProps, ReactNode } from "react";
import { Button, type Variant } from "../../components/button";
import { cn } from "../../lib/utils";

interface PageHeaderProps extends ComponentProps<"header"> {
	title: string;
	children?: ReactNode;
	isBackRequired?: boolean;
}

export const PageHeader = ({
	title,
	children,
	className,
	onClick,
	isBackRequired = false,
	...props
}: PageHeaderProps) => {
	return (
		<header
			{...props}
			className={cn(
				"flex w-full items-center justify-between border-b border-border bg-background px-6 py-5",
				className,
			)}
		>
			<div className="flex items-center">
				{isBackRequired && (
					<Button variant="link" onClick={onClick}>
						<ArrowLeft />
					</Button>
				)}
				<h1 className="text-2xl font-bold tracking-tight text-foreground font-serif">
					{title}
				</h1>
			</div>
			{children}
		</header>
	);
};

export interface PageHeaderButtonProps {
	href?: string;
	title?: string;
	children?: ReactNode;
	icon?: IconName;
	variant?: Variant;
	onClick?: () => void;
	loading?: boolean;
}

export const PageHeaderActions = ({
	href,
	title,
	children,
	icon,
	variant = "default",
	onClick,
	loading = false,
}: PageHeaderButtonProps) => {
	const router = useRouter();

	const handleClick = () => {
		if (onClick) {
			onClick();
		} else if (href) {
			router.push(href);
		}
	};

	return (
		<Button
			onClick={handleClick}
			variant={variant}
			iconName={icon}
			loading={loading}
			disabled={loading}
		>
			{title || children}
		</Button>
	);
};
