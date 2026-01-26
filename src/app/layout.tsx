import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import CustomCursor from "../components/CustomCursor"; // <--- 1. Import component cursor baru

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rafli Mahesa | Portofolio",
  description: "Web Developer Portofolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.className} cursor-none`}>
        
        <CustomCursor />
        
        <Navbar />
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}