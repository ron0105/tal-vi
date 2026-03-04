import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tal-vi.vercel.app"),
  title: "TAL Venture Infrastructure | Structural Systems for Early-Stage Ventures",
  description: "TAL Venture Infrastructure designs structural, digital, and narrative systems that help early-stage ventures scale without chaos.",
  openGraph: {
    title: "TAL Venture Infrastructure",
    description: "TAL Venture Infrastructure designs structural, digital, and narrative systems that help early-stage ventures scale without chaos.",
    url: "https://tal-vi.vercel.app",
    siteName: "TAL Venture Infrastructure",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "TAL Venture Infrastructure"
      }
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        <div className="grid-overlay">
          <div className="grid-lines">
            <div className="grid-line"></div>
            <div className="grid-line" style={{ display: 'none' }}></div>
            <div className="grid-line" style={{ display: 'none' }}></div>
            <div className="grid-line"></div>
          </div>
        </div>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
