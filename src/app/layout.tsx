import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Leena Jilain — Software Developer",
  description: "Explore Leena Jilain’s software development work, mobile applications, technical writing, leadership experience and certifications.",
  openGraph: {
    title: "Leena Jilain — Software Developer",
    description: "Software development work, mobile applications, technical writing and leadership experience by Leena Jilain.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Leena Jilain — Software Developer",
    description: "Software development work, mobile applications, technical writing and leadership experience by Leena Jilain.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}
