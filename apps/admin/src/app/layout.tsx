import { QueryProvider } from "@workspace/utils/context/query-client-provider";
import { ThemeProvider } from "@workspace/utils/context/theme-provider";
import type { Metadata } from "next";
import "@workspace/ui/theme.css";
import { Instrument_Serif } from "next/font/google";

export const metadata: Metadata = {
	title: "Stillroom admin",
	description: "Stillroom admin portal",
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
