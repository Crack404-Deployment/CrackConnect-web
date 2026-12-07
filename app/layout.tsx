import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import Navbar from "./components/layout/Navbar";
import "./globals.css";
import Footer from "./components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "CrackConnect — Connect Smarter",
  description: "Official website for the CrackConnect mobile app.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} scroll-smooth`}
    >
      <body className="antialiased bg-background text-foreground selection:bg-foreground selection:text-background">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}