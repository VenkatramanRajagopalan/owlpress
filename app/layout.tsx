import type { Metadata } from "next";
import "./globals.css";
import { dosis } from "./fonts";
import { SITE_URL } from "./shared/_constants/routes";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    template: '%s | Owlpress',
    default: 'Welcome to Owlpress | 100% safe PDF/Image toolkit',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/home?v=${new Date().getTime()}`,
    title: 'OwlPress',
    description: 'Compress, convert, merge, and split images & PDFs directly in your browser. Zero uploads, zero servers.',
    images: [
      {
        url: `${SITE_URL}/opengraph-image.jpeg?v=${new Date().getTime()}`,
        width: 1200,
        height: 675,
        alt: 'OwlPress workbench preview',
        type: 'image/jpeg'
      },
    ],
  },
  keywords: [
    'OwlPress',
    'online image tools',
    'online PDF tools',
    'client-side PDF toolkit',
    'no upload PDF tools',
    'compress image online free',
    'compress pdf online free',
    'image to PDF converter',
    'merge PDF in browser',
    'split PDF online',
    'PDF to image converter',
  ],
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: {
    index: true,
    follow: true,
  },
  description: 'Free, zero-upload browser tools to compress images/pdf, convert JPG/JPEG/PNG to PDF, merge PDFs, and convert PDF pages to images. Fast, private, client-side.',
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full antialiased`}
    >
      <body className={`${dosis.className} min-h-full flex flex-col`}>{children}</body>
    </html>
  );
}
