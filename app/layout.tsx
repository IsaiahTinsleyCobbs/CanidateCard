import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Create Next App",
  description: "Fact-first report cards for political canidates",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-slate-950 text-slate-100`}
      >
        <header className = "border-b border-slate-800 bg-slate-900/60 backdrop-blur">
        <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
          <span className="font-semibold text-lg">Canidate Card
            <span className="text-xs text-slate-400"> Facts. Sources. No Opinion.   
            </span>
          </span>
        </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-6">{children}

        </main>
        {children}
      </body>
    </html>
  );
}
