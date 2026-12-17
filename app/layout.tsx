import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manish Fruit Centre & Consultancy | Wholesale Fruit Traders, Ahmedabad",
  description:
    "Manish Fruit Centre & Consultancy — wholesale fruit traders at New Fruit Market, Naroda Road, Ahmedabad. Fresh seasonal and imported fruits in bulk.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
