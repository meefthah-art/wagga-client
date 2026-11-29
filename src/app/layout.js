import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: { default: "Wagga - Hill Tracts Travel", template: "%s | Wagga" },
  description: "Explore Rangamati, Bandarban and Khagrachhari. Browse places, look at photos and book your trip.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="wagga" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen bg-base-200 font-sans flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
