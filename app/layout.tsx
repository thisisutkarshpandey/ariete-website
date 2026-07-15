import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ariete Maintenance Services | Edmonton Cleaning",
  description:
    "Professional residential, commercial, move-out, office and post-construction cleaning services in Edmonton.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
