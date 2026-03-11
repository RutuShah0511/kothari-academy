import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kothari Academy",
  description:
    "Excellence in Education - Mathematics and Science speciality for ICSE, CBSE & IGCSE.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}