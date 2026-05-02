import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hey Wavelength",
  description: "A clean long-form reading page built from a market research write-up for Wavelength in Delhi.",
  openGraph: {
    title: "Hey Wavelength",
    description: "A clean long-form reading page built from a market research write-up for Wavelength in Delhi.",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hey Wavelength",
    description: "A clean long-form reading page built from a market research write-up for Wavelength in Delhi.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-[family:var(--font-serif)] antialiased">
        {children}
      </body>
    </html>
  );
}
