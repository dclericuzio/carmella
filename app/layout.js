import { Inter } from "next/font/google";
import ClientWrapper from "@/utils/clientWrapper";
import Navbar from "@/components/organisms/navbar";
import Footer from "@/components/organisms/footer";
import FooterParalax from "@/components/organisms/footer-paralax";
import CursorFollower from "@/components/organisms/cursor-follower";
import { LanguageProvider } from "@/contexts/LanguageContext";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800"],
    variable: "--font-inter",
    display: "swap",
});

export const metadata = {
    title: "Carmella Corleone",
    description: "welcome to my little corner :)",
    viewport:
    "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover"
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <meta
                name="viewport"
                content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover"
                />
            </head>
            <body className={`${inter.variable} antialiased`}>
				<LanguageProvider>
					{/* <ClientWrapper /> */}
					<Navbar />
					{children}
					<CursorFollower />
					<FooterParalax />
				</LanguageProvider>
            </body>
        </html>
    );
}
