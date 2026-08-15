import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/LenisProvider";
import { CustomCursor } from "@/components/CustomCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Rotaract Club of Coimbatore Millennium",
  description: "Creating Leaders. Building Communities. Inspiring Change. — The Rotaract Club of Coimbatore Millennium is a dynamic youth service organization making an impact across Tamil Nadu.",
  keywords: ["Rotaract", "Coimbatore", "Millennium", "Youth", "Service", "Leadership", "NGO", "Tamil Nadu"],
  icons: {
    icon: [{ url: "/logo.png", type: "image/png" }],
    apple: [{ url: "/logo.png", type: "image/png" }],
    shortcut: "/logo.png",
  },
  openGraph: {
    title: "Rotaract Club of Coimbatore Millennium",
    description: "Creating Leaders. Building Communities. Inspiring Change.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-millennium-dark text-white overflow-x-hidden">
        <CustomCursor />
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
