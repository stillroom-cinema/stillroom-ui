import type { Tab } from "@/types/tab";

interface TabsProps {
	activeTab: Tab;
	setActiveTab: (active: Tab) => void;
}

export default function Tabs({ activeTab, setActiveTab }: TabsProps) {
	const options = ["All", "Films", "TV Shows"];

	return (
		<div className="inline-flex items-center gap-2 mt-4 rounded-xl border border-border p-[0.2rem]">
			{options.map((option) => {
				const isTabActive = activeTab === option;

				return (
					<button
						key={option}
						type="button"
						onClick={() => setActiveTab(option as Tab)}
						className={`px-3.5 py-1.5 cursor-pointer rounded-xl ${isTabActive ? "bg-card text-primary" : "text-muted-foreground"}`}
					>
						{option}
					</button>
				);
			})}
		</div>
	);
}
