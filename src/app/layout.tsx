// In app/layout.tsx (notice the .tsx extension)

import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

// Configure the Nunito font
const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VeganScan",
  description: "Effortlessly check if a product is vegan.",
};

// --- This is the corrected part ---
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={nunito.className}>
      <body>{children}</body>
    </html>
  );
}
