import { Inter } from "next/font/google";
// import ClientWrapper from "@/utils/clientWrapper";
import Navbar from "@/components/organisms/navbar";
// import Footer from "@/components/organisms/footer";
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
    description: "welcome to my little corner :)"
};

export const viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    viewportFit: "cover",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={`${inter.variable} antialiased`}>
				<LanguageProvider>
					<Navbar />
                    <main className="z-20 relative bg-white mb-[100vh]">
                        {children}
                    </main>
					<CursorFollower />
					<FooterParalax />
				</LanguageProvider>
            </body>
        </html>
    );
}
