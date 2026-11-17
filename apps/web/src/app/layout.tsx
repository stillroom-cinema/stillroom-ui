import type { Metadata } from "next";
import "@workspace/ui/theme.css";
import { Instrument_Serif } from "next/font/google";
import { QueryProvider } from "@/context/query-client-provider";
import { ThemeProvider } from "../context/theme-provider";

export const metadata: Metadata = {
	title: "Video Player",
	description: "This is a video player",
};

const instrumentSerif = Instrument_Serif({
	subsets: ["latin"],
	weight: "400",
	variable: "--font-serif",
});

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			suppressHydrationWarning
			className={instrumentSerif.variable}
		>
			<body className="h-full min-h-screen flex flex-col antialiased font-sans bg-background text-foreground">
				<QueryProvider>
					<ThemeProvider>{children}</ThemeProvider>
				</QueryProvider>
			</body>
		</html>
	);
}
