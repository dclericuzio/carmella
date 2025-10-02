import { Inter } from "next/font/google";
import AdminNavbar from "@/components/organisms/admin-navbar";
import { AdminProvider } from "@/contexts/AdminContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export default function AdminLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <AdminProvider>
          <ProtectedRoute>
            <AdminNavbar />
            <main className="animation-effect">
              {children}
            </main>
          </ProtectedRoute>
        </AdminProvider>
      </body>
    </html>
  );
}
