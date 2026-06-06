import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Open_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Geleceğin Liderleri | Simülasyon Türkiye',
  description: 'Hukuk, İnsan Hakları ve Siyaset simülasyonlarıyla gençlerin karar alma ve liderlik becerilerini geliştiren prestijli platform.',
  openGraph: {
    "title": "Geleceğin Liderleri | Simülasyon Türkiye",
    "description": "Hukuk, İnsan Hakları ve Siyaset simülasyonlarıyla gençlerin karar alma ve liderlik becerilerini geliştiren prestijli platform.",
    "url": "https://www.simulasyonturkiye.org",
    "siteName": "Simülasyon Türkiye",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/corporate-team-workers-it-company_1303-19454.jpg",
        "alt": "Geleceğin Karar Vericileri Burada Yetişiyor"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Geleceğin Liderleri | Simülasyon Türkiye",
    "description": "Hukuk, İnsan Hakları ve Siyaset simülasyonlarıyla gençlerin karar alma ve liderlik becerilerini geliştiren prestijli platform.",
    "images": [
      "http://img.b2bpic.net/free-photo/corporate-team-workers-it-company_1303-19454.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${inter.variable} ${openSans.variable} antialiased`}>
          
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
