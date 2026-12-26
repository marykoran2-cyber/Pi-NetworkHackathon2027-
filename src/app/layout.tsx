import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Xpanse — The Pi Ecosystem, Unified",
  description: "Discover people, apps, and experiences across the Pi Network.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <script src="https://sdk.minepi.com/pi-sdk.js" async />
      </head>
      <body>{children}</body>
    </html>
  );
}
