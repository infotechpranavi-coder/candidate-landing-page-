import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Source - AI operating system for revenue teams",
  description:
    "A premium SaaS experience for AI workflows, analytics, automation, and executive reporting."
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
