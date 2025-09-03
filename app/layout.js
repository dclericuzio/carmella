import { Poppins } from "next/font/google";
import ClientWrapper from "@/utils/clientWrapper";
import Navbar from "@/components/organisms/navbar";
import Footer from "@/components/organisms/footer";
import CursorFollower from "@/components/organisms/cursor-follower";
import { LanguageProvider } from "@/contexts/LanguageContext";
import "./globals.css";

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800"],
    variable: "--font-poppins",
    display: "swap",
});

export const metadata = {
    title: "Dante Clericuzio",
    description: "Portofolio Dante Clericuzio",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1.0"
                />
            </head>
            <body className={`${poppins.variable} antialiased`}>
				<LanguageProvider>
					<ClientWrapper />
					<Navbar />
					{children}
					<CursorFollower />
					<Footer />
				</LanguageProvider>
            </body>
        </html>
    );
}
