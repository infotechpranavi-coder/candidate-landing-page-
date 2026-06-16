import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Source - AI hiring intelligence platform for employers",
  description:
    "An AI-powered employer hiring platform for talent quality, recruiter productivity, candidate verification, and workforce intelligence."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
