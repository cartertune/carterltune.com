import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const hankenGrotesk = Hanken_Grotesk({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-hanken-grotesk",
});

const description =
  "I build AI products end to end, from the model calls to the interface.";

export const metadata: Metadata = {
  title: "Carter Tune",
  description,
  icons: {
    icon: [],
  },
  openGraph: {
    title: "Carter Tune",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={hankenGrotesk.variable}>{children}</body>
    </html>
  );
}
