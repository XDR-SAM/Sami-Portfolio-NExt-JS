import "./globals.css";
import Navbar from "@/components/Navbar";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;
import "./nprogress.css";
import { Analytics } from "@vercel/analytics/react";
import Chat from "@/components/Chat";
import ClientTopProgressBar from "@/components/ClientTopProgressBar";

export const metadata = {
    title: "Abdullah Al Sami | Portfolio",

    description:
		"My name is Abdullah Al Sami. I am from Bangladesh and a CSE student at Bangladesh University.",

    author: "Abdullah Al Sami",
    siteUrl: "https://sami-portfolio-n-ext-js.vercel.app",
    applicationName: "Abdullah Al Sami",

    keywords: [
		"abdullah al sami",
		"abdullah",
		"al sami",
		"bangladesh",
		"bangladesh university",
		"cse",
		"portfolio",
	],

    openGraph: {
		type: "website",
        url: "https://sami-portfolio-n-ext-js.vercel.app",
		title: "Abdullah Al Sami | Portfolio",
		site_name: "Abdullah Al Sami | Portfolio",
		description: "My name is Abdullah Al Sami. This is my portfolio website.",
		width: 1200,
		height: 630,
		images: [
			{
				url: "/og-image-rev.png",
				alt: "Abdullah Al Sami Portfolio",
			},
		],
		site_name: "Abdullah Al Sami | Portfolio",
	}
};

export default function RootLayout({ children }) {
	return (
		<html lang="en">
			<body>
				<ClientTopProgressBar />
				<Navbar />
				{children}
				<Chat />
				<Analytics />
			</body>
		</html>
	);
}
