import type { Metadata } from "next";
import { Montserrat  } from "next/font/google";
import "./globals.css";
import Header from "@/components/ui/Header";

const monstserrat = Montserrat({
  variable: "--font-mont",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Vionix Academy",
  description: "Vionix Akademiyasının Veb saytı",
  icons: {
    icon: "/singlelogo.png", 
  },
  openGraph: {
    title: "Vionix Academy",
    description: "Vionix Akademiyasının Veb saytı",
    url: "https://vionix.com",
    siteName: "Vionix",
    images: [
      {
        url: "/singlelogo.png",
        width: 800,
        height: 600,
        alt: "vionix",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    // card: "/singlelogo.png",
    title: "Vionix",
    description: "Vionix Akademiyasının Veb saytı",
    images: ["/singlelogo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${monstserrat.variable} antialiased`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
