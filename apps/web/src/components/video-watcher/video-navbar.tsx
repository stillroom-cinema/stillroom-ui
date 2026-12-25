"use client";
import { Button } from "@workspace/ui/components/button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

interface VideoNavbarProps {
	title: string;
}

export default function VideoNavbar({ title }: VideoNavbarProps) {
	const router = useRouter();

	return (
		<div className="pt-5 w-full px-6 z-20 flex items-center gap-4 bg-linear-to-b from-black to-transparent">
			<Button onClick={() => router.back()} variant="link" className="px-0">
				<ArrowLeft className="h-8 w-8" />
			</Button>
			<h1 className="text-2xl font-semibold">{title}</h1>
		</div>
	);
}
