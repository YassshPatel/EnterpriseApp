import "@/styles/globals.css";
import "@/styles/style.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import SessionProvider from "@/components/SessionProvider";
import Script from "next/script";

export const metadata = {
	title: {
		default: "Buzzpost",
		template: "%s | Buzzpost",
	},
	description: "Your favorite food, delivered fast and fresh.",
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<head>
				<Script
					async
					src="https://www.googletagmanager.com/gtag/js?id=G-5EDE2L6H4W"
				></Script>
				<Script id="ga-init">
					{`
						window.dataLayer = window.dataLayer || [];
						function gtag(){dataLayer.push(arguments);} 
						gtag('js', new Date());
						gtag('config', 'G-5EDE2L6H4W');
					`}
				</Script>
			</head>
			<body>
				<SessionProvider>
					<NavBar />
					{children}
					<Footer />
				</SessionProvider>
			</body>
		</html>
	);
}



