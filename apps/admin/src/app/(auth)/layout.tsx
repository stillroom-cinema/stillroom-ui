import type { ReactNode } from "react";
import SideBar from "@/components/shared/sidebar";

interface AdminLayoutProps {
	children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
	return (
		<div className="flex min-h-screen bg-background">
			<SideBar />
			<main className="flex-1 min-w-0">{children}</main>
		</div>
	);
}
