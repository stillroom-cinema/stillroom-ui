import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

export default function TextArea({
	className,
	...props
}: ComponentProps<"textarea">) {
	return (
		<textarea
			className={cn("bg-background rounded-md p-2", className)}
			{...props}
		></textarea>
	);
}
