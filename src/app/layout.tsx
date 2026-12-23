import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brehnata.dev | Full-Stack Web Developer",
  description: "Portfolio Brehnata, Full-Stack Web Developer. Selected projects, technical skills, and ways to connect.",
  openGraph: {
    title: "Brehnata.dev | Full-Stack Web Developer",
    description: "Selected projects and work by Brehnata.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
