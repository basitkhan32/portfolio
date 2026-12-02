import type { Metadata } from "next";
import "./globals.css";

const title = "Abdul Basit Khan | DevOps & Site Reliability Engineer";
const description =
  "DevOps and Site Reliability Engineer with 4+ years of experience building and operating cloud infrastructure on AWS, Google Cloud, and Azure.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
