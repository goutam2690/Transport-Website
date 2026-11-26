import type { Metadata } from "next";
import { Dancing_Script, Open_Sans, Titillium_Web } from "next/font/google";
import "./globals.css";

const body = Open_Sans({ variable: "--font-body", subsets: ["latin"] });

const display = Titillium_Web({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

const script = Dancing_Script({ variable: "--font-script", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SwiftHaul — Transport & Logistics",
  description:
    "Road, air and sea freight with warehousing, shipment tracking and free quotes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${body.variable} ${display.variable} ${script.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
