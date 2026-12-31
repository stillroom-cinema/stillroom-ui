"use client";
import { useState } from "react";
import { COPY_RESET_DELAY_MS } from "@/constants/video";

interface CopyVideoIdButtonProps {
	videoId: string;
}

export default function CopyVideoIdButton({ videoId }: CopyVideoIdButtonProps) {
	const [copied, setCopied] = useState(false);

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(videoId);
			setCopied(true);
			setTimeout(() => setCopied(false), COPY_RESET_DELAY_MS);
		} catch {}
	};

	return (
		<button
			type="button"
			onClick={handleCopy}
			className="shrink-0 text-xs text-muted-foreground transition-colors hover:cursor-pointer hover:text-foreground"
		>
			{copied ? "Copied" : "Copy"}
		</button>
	);
}
