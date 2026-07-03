import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Asdam Technical Glass Company | Beyond Glass. Building Dreams.",
  description:
    "Premium architectural glass solutions since 1990. Asdam Technical Glass Company — IGU, laminated safety glass, tempered & heat-treated glass, manufactured in Makkah, Saudi Arabia.",
  keywords: [
    "Asdam Technical Glass",
    "architectural glass Saudi Arabia",
    "IGU glass Jeddah",
    "tempered glass manufacturer",
    "curtain wall glass KSA",
  ],
  metadataBase: new URL("https://asdamglass.com"),
  openGraph: {
    title: "Asdam Technical Glass Company",
    description: "Beyond Glass. Building Dreams. Premium Architectural Glass Solutions Since 1990.",
    images: ["/images/hero-building.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-ink text-mist grain">
        <SmoothScroll>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
