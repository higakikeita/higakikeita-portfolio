import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Keita Higaki - Cloud Security & DevOps Engineer",
  description: "Portfolio of Keita Higaki - Cloud Security, DevSecOps, Kubernetes, Terraform, OSS Contributor",
  alternates: {
    types: {
      "application/rss+xml": "https://higakikeita-portfolio.vercel.app/feed.xml",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
