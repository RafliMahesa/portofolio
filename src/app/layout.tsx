import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

// Runs before first paint so the page never flashes the wrong theme. Saved choice wins, otherwise the system setting.
const themeScript = `try{var t=localStorage.theme;if(t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export const metadata: Metadata = {
  title: "Muhammad Rafli Mahesa",
  description: "Data Engineer and Software Engineer. Portfolio of Muhammad Rafli Mahesa.",
};

// cover lets the bottom bar reach the screen edge and pad itself above the home indicator.
export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-surface font-sans text-ink antialiased selection:bg-ink selection:text-surface">{children}</body>
    </html>
  );
}
