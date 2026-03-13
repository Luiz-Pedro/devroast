import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui";

const jetbrainsMono = JetBrains_Mono({
	variable: "--font-jetbrains-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "devroast | brutally honest code reviews",
	description:
		"Drop your code below and we'll rate it — brutally honest or full roast mode",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={`${jetbrainsMono.variable} antialiased bg-background`}>
				<Navbar />
				<main className="flex min-h-[calc(100vh-3.5rem)] w-full justify-center bg-background">
					<div className="w-full max-w-[960px] px-10">{children}</div>
				</main>
			</body>
		</html>
	);
}
