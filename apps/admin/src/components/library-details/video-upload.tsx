"use client";
import { Card, CardContent } from "@workspace/ui/blocks/card/card";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { cn } from "@workspace/ui/lib/utils";
import { CheckCircle2, File, Upload, X } from "lucide-react";
import { useState } from "react";
import { useUpload } from "@/hooks/use-video-upload";
import { formatFileSizeMb } from "@/utils/video-upload";

interface VideoUploadProps {
	id: string;
	onSuccess?: () => void;
}

export default function VideoUpload({ id, onSuccess }: VideoUploadProps) {
	const [selectedFile, setSelectedFile] = useState<File | undefined>(undefined);
	const { uploadFile, isUploading, progress, isSuccess, error, reset } =
		useUpload(id);

	const isFileSelected = Boolean(selectedFile);
	const isDisabled = !isFileSelected || isUploading;

	const handleUpload = async () => {
		if (!selectedFile) return;

		try {
			await uploadFile(selectedFile);
			onSuccess?.();
		} catch (err) {
			console.error("Upload failed:", err);
		}
	};

	const handleRemoveFile = () => {
		setSelectedFile(undefined);
		reset();
	};

	return (
		<Card className="border-border-subtle bg-surface">
			<CardContent className="flex flex-col gap-4 pt-6">
				<label
					htmlFor="admin-video-file-input"
					className={cn(
						"flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-background px-8 py-12 text-center transition-colors",
						isFileSelected || isUploading
							? "cursor-not-allowed opacity-70"
							: "cursor-pointer hover:border-primary/60",
					)}
				>
					<Upload className="h-6 w-6 text-primary" />
					<span className="text-sm font-medium text-foreground">
						Select Video
					</span>
					<span className="text-xs text-muted-foreground">
						Upload a video file to begin processing
					</span>
				</label>
				<Input
					type="file"
					className="hidden"
					id="admin-video-file-input"
					disabled={isFileSelected || isUploading}
					onChange={(e) => {
						const file = e.target.files?.[0];
						if (file) {
							setSelectedFile(file);
							reset();
						}
					}}
				/>

				{selectedFile && (
					<div className="flex items-center justify-between rounded-lg border border-border bg-background p-3">
						<div className="flex min-w-0 items-center gap-2">
							<File className="h-5 w-5 shrink-0 text-muted-foreground" />
							<div className="min-w-0">
								<p className="truncate text-sm font-medium text-foreground">
									{selectedFile.name}
								</p>
								<p className="text-xs text-muted-foreground">
									{formatFileSizeMb(selectedFile.size)}
								</p>
							</div>
						</div>
						{!isUploading && (
							<button
								type="button"
								aria-label="Remove selected file"
								onClick={handleRemoveFile}
								className="ml-2 shrink-0 text-destructive hover:cursor-pointer"
							>
								<X className="h-5 w-5" />
							</button>
						)}
					</div>
				)}

				{isUploading && progress && (
					<div className="flex flex-col gap-1.5">
						<div className="flex justify-between text-xs text-muted-foreground">
							<span>Uploading parts...</span>
							<span>
								{progress.percent}% ({progress.completedParts}/
								{progress.totalParts})
							</span>
						</div>
						<div className="h-2 w-full overflow-hidden rounded-full bg-background">
							<div
								className="h-full rounded-full bg-primary transition-all duration-200"
								style={{ width: `${progress.percent}%` }}
							/>
						</div>
					</div>
				)}

				{isSuccess && (
					<div className="flex items-center gap-2 text-sm font-medium text-success">
						<CheckCircle2 className="h-4 w-4" />
						<span>All parts uploaded successfully!</span>
					</div>
				)}

				{error && (
					<p role="alert" className="text-xs text-destructive">
						{error instanceof Error ? error.message : "Upload failed"}
					</p>
				)}

				<Button
					onClick={handleUpload}
					disabled={isDisabled}
					loading={isUploading}
					className="w-full"
				>
					{isUploading ? "Uploading..." : "Upload"}
				</Button>
			</CardContent>
		</Card>
	);
}
