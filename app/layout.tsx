import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://orchid-color.vercel.app"; // Deployment URL အမှန် ပြောင်းထည့်ပါ

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Surprise Handmade — Digital Wedding Invitation (Orchid Theme)",
  description:
    "Explore a live demo of an interactive digital wedding invitation by Surprise Handmade.",
  openGraph: {
    title: "Surprise Handmade — Digital Wedding Invitation (Orchid Theme)",
    description:
      "Explore a live demo of an interactive digital wedding invitation by Surprise Handmade.",
    url: SITE_URL,
    siteName: "Surprise Handmade",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 960,
        height: 951,
        alt: "Surprise Handmade Invitation",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Surprise Handmade — Digital Wedding Invitation (Orchid Theme)",
    description:
      "Explore a live demo of an interactive digital wedding invitation by Surprise Handmade.",
    images: ["/opengraph-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-[#9B72AA]/30 selection:text-[#3A2B42]">
        {children}
      </body>
    </html>
  );
}
