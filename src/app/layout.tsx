
import type { Metadata, Viewport } from "next";
import "./globals.css";
import Providers from "@/components/layout/Providers";

export const metadata: Metadata = {
  title: {
    default: "Luxury Stays | Discover Your Perfect Getaway",
    template: "%s | Luxury Stays",
  },
  description:
    "Discover exceptional hotels, resorts, private villas and holiday stays. Find your perfect destination and plan your next getaway.",
  applicationName: "Hospitality Platform",
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#faf9f6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
