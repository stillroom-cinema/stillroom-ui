"use client";
import type { ClassValue } from "clsx";
import { X } from "lucide-react";
import { type ComponentProps, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "../lib/utils";

type Size = "sm" | "md" | "lg" | "xl" | "full";

interface ModalProps extends ComponentProps<"div"> {
	size?: Size;
	open: boolean;
	onClose: () => void;
}

const modalSize: Record<Size, ClassValue> = {
	sm: "max-w-sm",
	md: "max-w-md",
	lg: "max-w-lg",
	xl: "max-w-2xl",
	full: "max-w-[calc(100vw-2rem)] max-h-[calc(100vh-2rem)]",
};

export default function Modal({
	size = "md",
	children,
	open,
	onClose,
	className,
	...props
}: ModalProps) {
	const [isMounted, setIsMounted] = useState(false);

	useEffect(() => {
		setIsMounted(true);
	}, []);

	useEffect(() => {
		if (!open) return;

		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				onClose();
			}
		};

		const originalOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", handleKeyDown);

		return () => {
			document.body.style.overflow = originalOverflow;
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [open, onClose]);

	if (!open || !isMounted) {
		return null;
	}

	return createPortal(
		<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
			{/* Backdrop */}
			<button
				type="button"
				aria-label="Close modal overlay"
				tabIndex={-1}
				className="fixed inset-0 bg-black/60 backdrop-blur-xs animate-in fade-in-0 cursor-default"
				onClick={onClose}
			/>

			{/* Dialog Content */}
			<div
				role="dialog"
				aria-modal="true"
				className={cn(
					"relative w-full rounded-xl border border-border bg-card p-6 text-card-foreground shadow-xl animate-in zoom-in-95",
					modalSize[size],
					className,
				)}
				{...props}
			>
				{children}
				<button
					type="button"
					onClick={onClose}
					className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 hover:cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
					aria-label="Close"
				>
					<X className="h-5 w-5 text-muted-foreground hover:text-foreground" />
				</button>
			</div>
		</div>,
		document.body,
	);
}
