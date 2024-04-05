import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SEHA+ Indonesia",
  description: "Providing the best healthcare services to you and your family",
  openGraph: {
    title: 'SEHA+ Indonesia',
    description: 'Providing the best healthcare services to you and your family',
    url: 'https://seha.web.id',
    siteName: 'SEHA+ Indonesia',
    images: [
      {
        url: '/loving-nurse-with-bg.png',
        width: 800,
        height: 600,
      },
      {
        url: '/loving-nurse-with-bg.png',
        width: 1800,
        height: 1600,
        alt: 'loving-nurse-with-bg.png',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
     
    </html>
  );
}
