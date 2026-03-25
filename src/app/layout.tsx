import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rods Exports — Global Trade. Delivered.",
  description: "RODS EXPORTS is a professionally managed merchandise exports company supplying diverse products to clients throughout the world.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
