import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Leena Jilain — Software Developer",
  description: "Leena Jilain is a Software Developer passionate about mobile applications and meaningful digital experiences.",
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
