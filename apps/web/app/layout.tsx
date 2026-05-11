import type { Metadata } from "next";
import { Geist, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geistDisplay = Geist({
	variable: "--font-geist-display",
	subsets: ["latin"],
	weight: ["800"],
});

const interUi = Inter({
	variable: "--font-inter-display",
	subsets: ["latin"],
	weight: ["400", "500"],
});

const jetbrainsMono = JetBrains_Mono({
	variable: "--font-jetbrains-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: {
		default: "FLUX - Intelligent task intelligence",
		template: "%s · FLUX",
	},
	description:
		"Assign with certainty. FLUX turns team load and ticket history into ranked, explainable assignment decisions.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={`${geistDisplay.variable} ${interUi.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
		>
			<body className="min-h-full">{children}</body>
		</html>
	);
}
