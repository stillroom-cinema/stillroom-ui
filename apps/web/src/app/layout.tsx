import type { Metadata } from "next";
import "@workspace/ui/theme.css";
import { QueryProvider } from "@/context/query-client-provider";
import { ThemeProvider } from "../context/theme-provider";

export const metadata: Metadata = {
	title: "Video Player",
	description: "This is a video player",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body className="h-full min-h-screen flex flex-col antialiased">
				<QueryProvider>
					<ThemeProvider>{children}</ThemeProvider>
				</QueryProvider>
			</body>
		</html>
	);
}
