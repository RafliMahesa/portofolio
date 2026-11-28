import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Muhammad Rafli Mahesa",
  description:
    "Computer Science graduate from Universitas Indonesia, interested in data engineering and software engineering.",
};

// Runs before paint. The site is dark unless the visitor switched to light with the toggle.
const themeScript = `let t;try{t=localStorage.theme}catch{}if(t!=="light")document.documentElement.classList.add("dark")`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-white font-sans text-zinc-900 antialiased selection:bg-zinc-900 selection:text-white">
        <Navbar />
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
