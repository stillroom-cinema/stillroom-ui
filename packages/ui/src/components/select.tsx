"use client";

import { Check, ChevronDown } from "lucide-react";
import {
	Children,
	createContext,
	isValidElement,
	type ReactElement,
	type ReactNode,
	useContext,
	useEffect,
	useRef,
	useState,
} from "react";
import { cn } from "../lib/utils";

type SelectContextValue = {
	value?: string;
	onSelect: (value: string) => void;
};

const SelectContext = createContext<SelectContextValue | null>(null);

const useSelectContext = () => {
	const ctx = useContext(SelectContext);
	if (!ctx) {
		throw new Error("SelectItem must be inside Select");
	}
	return ctx;
};

type SelectProps = {
	value?: string;
	defaultValue?: string;
	onValueChange?: (value: string) => void;
	placeholder?: string;
	disabled?: boolean;
	className?: string;
	children: ReactNode;
};

export const Select = ({
	value,
	defaultValue,
	onValueChange,
	placeholder = "Select an option",
	disabled,
	className,
	children,
}: SelectProps) => {
	const [open, setOpen] = useState(false);
	const [internalValue, setInternalValue] = useState(defaultValue);
	const containerRef = useRef<HTMLDivElement>(null);

	const currentValue = value ?? internalValue;

	const selectedChild = Children.toArray(children).find(
		(child): child is ReactElement<SelectItemProps> =>
			isValidElement<SelectItemProps>(child) &&
			child.props.value === currentValue,
	);
	const selectedLabel = selectedChild?.props.children;

	// Close on outside click
	useEffect(() => {
		const handleOutsideClick = (e: MouseEvent) => {
			if (!containerRef.current?.contains(e.target as Node)) {
				setOpen(false);
			}
		};

		document.addEventListener("mousedown", handleOutsideClick);
		return () => {
			document.removeEventListener("mousedown", handleOutsideClick);
		};
	}, []);

	// Close on Escape key
	useEffect(() => {
		if (!open) return;

		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") setOpen(false);
		};

		document.addEventListener("keydown", handleKeyDown);

		return () => {
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [open]);

	const handleSelect = (nextValue: string) => {
		if (value === undefined) {
			setInternalValue(nextValue);
		}
		onValueChange?.(nextValue);
		setOpen(false);
	};

	return (
		<SelectContext.Provider
			value={{ value: currentValue, onSelect: handleSelect }}
		>
			<div ref={containerRef} className={cn("relative w-fit", className)}>
				<button
					type="button"
					disabled={disabled}
					aria-expanded={open}
					aria-haspopup="listbox"
					onClick={() => setOpen((prev) => !prev)}
					className="flex h-9 w-full items-center justify-between gap-2 whitespace-nowrap rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
				>
					<span className={cn(!selectedLabel && "text-muted-foreground")}>
						{selectedLabel ?? placeholder}
					</span>
					<ChevronDown
						className={cn(
							"size-4 text-muted-foreground transition-transform",
							open && "rotate-180",
						)}
					/>
				</button>
				{open && (
					<div
						role="listbox"
						className="absolute left-0 top-full z-50 mt-1 min-w-full w-max rounded-md border border-input bg-background p-1 shadow-md"
					>
						{children}
					</div>
				)}
			</div>
		</SelectContext.Provider>
	);
};

type SelectItemProps = {
	value: string;
	disabled?: boolean;
	className?: string;
	children: ReactNode;
};

export const SelectItem = ({
	value,
	disabled = false,
	className,
	children,
}: SelectItemProps) => {
	const { value: selectedValue, onSelect } = useSelectContext();
	const isSelected = selectedValue === value;

	return (
		<button
			type="button"
			role="option"
			aria-selected={isSelected}
			disabled={disabled}
			onClick={() => onSelect(value)}
			className={cn(
				"flex w-full items-center justify-between rounded-sm px-2 py-1.5 text-left text-sm text-foreground transition-colors hover:bg-foreground/5 disabled:cursor-not-allowed disabled:opacity-50",
				isSelected && "bg-foreground/10 font-medium",
				className,
			)}
		>
			<span>{children}</span>
			{isSelected && <Check className="size-4 text-foreground" />}
		</button>
	);
};
