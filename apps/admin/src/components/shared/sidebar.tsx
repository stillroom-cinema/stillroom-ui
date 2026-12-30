"use client";

import { Button } from "@workspace/ui/components/button";
import { cn } from "@workspace/ui/lib/utils";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { DynamicIcon } from "lucide-react/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { SIDEBAR_KEY } from "@/constants/local-storage-keys";
import { sidebarItems } from "@/constants/sidebar-items";

export function SideBarContent() {
	const pathname = usePathname();
	const [isOpen, setIsOpen] = useState(true);

	useEffect(() => {
		const saved = localStorage.getItem(SIDEBAR_KEY);
		if (saved !== null) {
			setIsOpen(saved === "true");
		}
	}, []);

	const handleClick = () => {
		setIsOpen((prev) => {
			const next = !prev;
			localStorage.setItem(SIDEBAR_KEY, String(next));
			return next;
		});
	};

	return (
		<aside
			className={cn(
				"sticky top-0 flex h-screen shrink-0 flex-col border-r border-border-subtle bg-sidebar transition-[width] duration-300 ease-in-out",
				isOpen ? "w-64" : "w-18",
			)}
		>
			{/* Header / Brand */}
			<div
				className={cn(
					"flex h-16 shrink-0 items-center border-b border-border-subtle px-4",
					isOpen ? "justify-between" : "justify-center px-2",
				)}
			>
				{isOpen && (
					<div className="flex min-w-0 items-center gap-2.5 overflow-hidden">
						<div
							className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-background"
							aria-hidden="true"
						>
							<svg
								viewBox="0 0 24 24"
								className="h-3.5 w-3.5 translate-x-[0.5px] fill-primary"
								aria-hidden="true"
							>
								<path d="M7.5 5.6v12.8a.6.6 0 0 0 .92.51l10.2-6.4a.6.6 0 0 0 0-1.02L8.42 5.09a.6.6 0 0 0-.92.51Z" />
							</svg>
						</div>
						<div className="flex items-center gap-2 whitespace-nowrap">
							<span className="font-serif text-[22px] leading-none tracking-[-0.01em] text-foreground">
								stillroom
							</span>
							<span className="inline-flex items-center rounded border border-primary/35 bg-primary/10 px-1.5 py-0.75 text-[9px] font-medium uppercase leading-none tracking-[0.18em] text-primary">
								Studio
							</span>
						</div>
					</div>
				)}
				<Button
					variant="ghost"
					className="h-8 w-8 shrink-0 rounded-md border border-border-subtle bg-transparent p-0 text-muted-foreground hover:bg-secondary hover:text-foreground"
					onClick={handleClick}
					aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
					title={isOpen ? "Collapse sidebar" : "Expand sidebar"}
				>
					{isOpen ? <PanelLeftClose size={16} /> : <PanelLeftOpen size={16} />}
				</Button>
			</div>

			{/* Navigation */}
			<nav className="flex flex-1 flex-col overflow-y-auto px-3 py-5">
				<p
					className={cn(
						"mb-2.5 px-3 text-[11px] font-medium uppercase tracking-[0.14em] text-text-muted transition-opacity duration-200 whitespace-nowrap overflow-hidden",
						isOpen ? "opacity-100" : "h-0 mb-0 opacity-0",
					)}
				>
					Content Studio
				</p>
				<div className="flex flex-col gap-1">
					{sidebarItems.map((sidebarItem) => {
						const isActive =
							pathname === sidebarItem.link ||
							pathname.startsWith(`${sidebarItem.link}/`);

						return (
							<Link
								href={sidebarItem.link}
								key={sidebarItem.link}
								title={!isOpen ? sidebarItem.name : undefined}
								className={cn(
									"group flex items-center rounded-lg border py-2.5 text-sm font-medium transition-colors duration-150",
									isOpen ? "gap-3 px-3" : "justify-center px-0",
									isActive
										? "border-border-subtle bg-secondary text-foreground shadow-sm"
										: "border-transparent text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
								)}
							>
								<DynamicIcon
									name={sidebarItem.icon}
									size={18}
									className={cn(
										"shrink-0 transition-colors duration-150",
										isActive
											? "text-primary"
											: "text-muted-foreground group-hover:text-foreground",
									)}
								/>
								{isOpen && (
									<span className="truncate whitespace-nowrap">
										{sidebarItem.name}
									</span>
								)}
							</Link>
						);
					})}
				</div>
			</nav>
		</aside>
	);
}

export default function SideBar() {
	return (
		<Suspense fallback={<div>Loading...</div>}>
			<SideBarContent />
		</Suspense>
	);
}
