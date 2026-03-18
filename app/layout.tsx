import type { Metadata } from "next";
import { Noto_Serif_Display } from "next/font/google";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { IsOpenProvider } from "./components/context/isOpen.context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fremi - Reliable Excavation & Construction You Can Trust",
  description:
    "Delivering high-quality excavation and construction services across Møre og Romsdal and surrounding areas.",
};

const notoSerifDisplay = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-serif",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={notoSerifDisplay.variable}>
        <IsOpenProvider>{children}</IsOpenProvider>
      </body>
    </html>
  );
}
