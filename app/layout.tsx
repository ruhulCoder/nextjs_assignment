import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import ThemeRegistry from "@/components/ThemeRegistry";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RecipeHub - Discover Delicious Recipes",
  description: "Find the best recipes from around the world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <ThemeRegistry>
          <Navbar />
          <main className="flex-grow bg-slate-50">
            {children}
          </main>
          <footer className="!py-6 text-center text-slate-500 text-sm border-top border-slate-200">
            © {new Date().getFullYear()} RecipeHub. All rights reserved.
          </footer>
        </ThemeRegistry>
      </body>
    </html>
  );
}
