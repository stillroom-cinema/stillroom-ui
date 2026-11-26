import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

export const Label = ({
	className,
	htmlFor,
	children,
	...props
}: ComponentProps<"label">) => {
	return (
		<label
			{...props}
			className={cn(
				"block text-[0.75rem] tracking-wide text-muted-foreground mb-2",
				className,
			)}
			htmlFor={htmlFor}
		>
			{children}
		</label>
	);
};
