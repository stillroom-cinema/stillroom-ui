"use client";

import {
	createContext,
	type KeyboardEvent,
	type ReactNode,
	useContext,
	useId,
	useRef,
	useState,
} from "react";
import { cn } from "../lib/utils";

type TabsContextValue = {
	value: string;
	onValueChange: (value: string) => void;
	baseId: string;
};

const TabsContext = createContext<TabsContextValue | null>(null);

const useTabsContext = () => {
	const ctx = useContext(TabsContext);
	if (!ctx) {
		throw new Error("Tab components must be used inside <Tabs>");
	}
	return ctx;
};

type TabsProps = {
	value?: string;
	defaultValue?: string;
	onValueChange?: (value: string) => void;
	children?: ReactNode;
	className?: string;
};

export const Tabs = ({
	value,
	defaultValue = "",
	onValueChange,
	children,
	className,
}: TabsProps) => {
	const [internalValue, setInternalValue] = useState(defaultValue);
	const baseId = useId();

	const currentValue = value ?? internalValue;

	const handleChange = (nextVal: string) => {
		if (value === undefined) {
			setInternalValue(nextVal);
		}
		onValueChange?.(nextVal);
	};

	return (
		<TabsContext.Provider
			value={{
				value: currentValue,
				onValueChange: handleChange,
				baseId,
			}}
		>
			<div className={cn("flex flex-col gap-4", className)}>{children}</div>
		</TabsContext.Provider>
	);
};

type TabListProps = {
	className?: string;
	children?: ReactNode;
};

export const TabList = ({ className, children }: TabListProps) => {
	const listRef = useRef<HTMLDivElement>(null);

	const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
		const tabs = Array.from(
			listRef.current?.querySelectorAll<HTMLButtonElement>(
				'[role="tab"]:not([disabled])',
			) ?? [],
		);

		if (tabs.length === 0) return;

		const currentIdx = tabs.indexOf(
			document.activeElement as HTMLButtonElement,
		);
		if (currentIdx === -1) return;

		let nextIndex = currentIdx;

		if (e.key === "ArrowRight") nextIndex = (currentIdx + 1) % tabs.length;
		else if (e.key === "ArrowLeft")
			nextIndex = (currentIdx - 1 + tabs.length) % tabs.length;
		else if (e.key === "Home") nextIndex = 0;
		else if (e.key === "End") nextIndex = tabs.length - 1;
		else return;

		e.preventDefault();
		tabs[nextIndex]?.focus();
		tabs[nextIndex]?.click();
	};

	return (
		<div
			ref={listRef}
			role="tablist"
			onKeyDown={handleKeyDown}
			className={cn(
				"inline-flex w-fit items-center gap-1 rounded-md border border-input bg-background p-1",
				className,
			)}
		>
			{children}
		</div>
	);
};

type TabTriggerProps = {
	value: string;
	disabled?: boolean;
	className?: string;
	children: ReactNode;
};

export const TabsTrigger = ({
	value,
	disabled,
	children,
	className,
}: TabTriggerProps) => {
	const { value: activeVal, onValueChange, baseId } = useTabsContext();
	const isSelected = activeVal === value;

	return (
		<button
			type="button"
			role="tab"
			id={`${baseId}-tab-${value}`}
			aria-selected={isSelected}
			aria-controls={`${baseId}-panel-${value}`}
			tabIndex={isSelected ? 0 : -1}
			disabled={disabled}
			onClick={() => onValueChange(value)}
			className={cn(
				"rounded-sm px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
				isSelected
					? "bg-foreground/10 text-primary"
					: "text-muted-foreground hover:text-foreground",
				className,
			)}
		>
			{children}
		</button>
	);
};

type TabContentProps = {
	value: string;
	className?: string;
	children: ReactNode;
};

export const TabContent = ({ value, className, children }: TabContentProps) => {
	const { value: activeValue, baseId } = useTabsContext();
	if (activeValue !== value) return null;

	return (
		<div
			role="tabpanel"
			id={`${baseId}-panel-${value}`}
			aria-labelledby={`${baseId}-tab-${value}`}
			className={cn(className)}
		>
			{children}
		</div>
	);
};
