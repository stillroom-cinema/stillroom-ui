import type { IconName } from "lucide-react/dynamic";
import { APP_ROUTES } from "./routes";

export type ItemName = "Dashboard" | "Library" | "Processing Jobs" | "Genres";

interface SideBarItem {
	name: ItemName;
	icon: IconName;
	link: string;
}

export const sidebarItems: SideBarItem[] = [
	{
		name: "Dashboard",
		icon: "layout-panel-left",
		link: APP_ROUTES.DASHBOARD,
	},
	{
		name: "Library",
		icon: "square-library",
		link: APP_ROUTES.LIBRARY,
	},
	{
		name: "Processing Jobs",
		icon: "loader",
		link: APP_ROUTES.JOBS,
	},
	{
		name: "Genres",
		icon: "tag",
		link: APP_ROUTES.GENRES,
	},
];
