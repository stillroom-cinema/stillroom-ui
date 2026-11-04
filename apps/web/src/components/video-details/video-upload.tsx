"use client";

import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { CheckCircle2, File, Upload, X } from "lucide-react";
import { useState } from "react";
import { useUpload } from "@/hooks/use-video-upload";

export default function VideoUpload({ id }: { id: string }) {
	const [selectedFile, setSelectedFile] = useState<File | undefined>(undefined);
	const { uploadFile, isUploading, progress, isSuccess, error, reset } =
		useUpload(id);

	const isFileSelected = !!selectedFile;

	const handleUpload = async () => {
		if (!selectedFile) return;

		try {
			const completedParts = await uploadFile(selectedFile);
			console.log("All parts uploaded successfully:", completedParts);
		} catch (err) {
			console.error("Upload failed:", err);
		}
	};

	const handleRemoveFile = () => {
		setSelectedFile(undefined);
		reset();
	};

	const isDisabled = !isFileSelected || isUploading;

	return (
		<div className="flex flex-col gap-4">
			<label
				htmlFor="file-input"
				className={`border border-border flex items-center justify-center px-10 py-10 rounded-xl bg-card transition-colors ${
					isFileSelected || isUploading
						? "hover:cursor-not-allowed opacity-75"
						: "cursor-pointer hover:border-primary/50"
				}`}
			>
				<Upload className="mr-2 h-5 w-5" />
				<span>Select Video</span>
			</label>
			<Input
				type="file"
				className="hidden"
				id="file-input"
				disabled={isFileSelected || isUploading}
				onChange={(e) => {
					if (e.target.files?.[0]) {
						setSelectedFile(e.target.files[0]);
						reset();
					}
				}}
			/>

			{selectedFile && (
				<div className="flex items-center justify-between p-3 rounded-lg bg-card/60 border border-border/40">
					<div className="flex items-center gap-2 overflow-hidden">
						<File className="h-5 w-5 shrink-0 text-muted-foreground" />
						<div className="truncate w-40">
							<p className="truncate text-sm font-medium">
								{selectedFile.name}
							</p>
							<p className="text-xs text-muted-foreground">
								{(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
							</p>
						</div>
					</div>
					{!isUploading && (
						<X
							className="text-destructive w-5 h-5 hover:cursor-pointer shrink-0 ml-2"
							onClick={handleRemoveFile}
						/>
					)}
				</div>
			)}

			{isUploading && progress && (
				<div className="flex flex-col gap-1.5">
					<div className="flex justify-between text-xs text-white/70">
						<span>Uploading parts...</span>
						<span>
							{progress.percent}% ({progress.completedParts}/
							{progress.totalParts})
						</span>
					</div>
					<div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
						<div
							className="bg-primary h-full transition-all duration-200 rounded-full"
							style={{ width: `${progress.percent}%` }}
						/>
					</div>
				</div>
			)}

			{isSuccess && (
				<div className="flex items-center gap-2 text-sm text-green-400 font-medium">
					<CheckCircle2 className="h-4 w-4" />
					<span>All parts uploaded successfully!</span>
				</div>
			)}

			{error && (
				<p className="text-xs text-destructive">
					{error instanceof Error ? error.message : "Upload failed"}
				</p>
			)}

			<Button
				onClick={handleUpload}
				disabled={isDisabled}
				loading={isUploading}
			>
				{isUploading ? "Uploading..." : "Upload"}
			</Button>
		</div>
	);
}
