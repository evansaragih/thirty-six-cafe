import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Timberwood Cafe — Elevate your Dining Experience",
  description: "Savor every moment from sunrise to sunset at Timberwood Cafe. Exquisite breakfasts, delightful lunches, and unforgettable dinners.",
  openGraph: {
    title: "Timberwood Cafe",
    description: "Elevate your dining experience",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Abhaya+Libre:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
