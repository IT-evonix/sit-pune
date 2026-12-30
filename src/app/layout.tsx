import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./css/WebsitePopups.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import StickyLinks from "@/components/StickyLinks";

import WebsitePopups from "@/components/WebsitePopups";


export const metadata: Metadata = {
  title: "Teknovace | Paint Manufacturers & Supplier Company in Pune, India",
  description: "Are you searching for a paint manufacturer and supplier company in Pune, India? Teknovace is one of the best paint manufacturers companies in India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className="min-h-full flex flex-col">
        <WebsitePopups>
          <Header />
          <StickyLinks />
          {children}
          <Footer />
        </WebsitePopups>
      </body>
    </html>
  );
}
