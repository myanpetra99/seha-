import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Head from "next/head";


const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Home | SEHA+ Indonesia",
  description: "Providing the best healthcare services to you and your family",
  openGraph: {
    title: 'SEHA+ Indonesia',
    description: 'Providing the best healthcare services to you and your family',
    url: 'https://seha.web.id',
    siteName: 'SEHA+ Indonesia',
    images: [
      {
        url: './loving-nurse-with-bg.png',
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

export default function RootLayout({ children = null }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <Head>
      <meta property="og:image" content="https://seha.web.id/loving-nurse-with-bg.png" />
      </Head>
      <body className={inter.className}>{children}</body>
     
    </html>
  );
}
