import type { Metadata } from "next";
import "./globals.css";
import { dosis } from "./fonts";
import { SITE_URL } from "./shared/_constants/routes";

export const metadata: Metadata = {
  title: {
    template: '%s | Owlpress',
    default: 'Welcome to Owlpress',
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/home?v=${new Date().getTime()}`,
    title: 'OwlPress',
    description: 'One stop shop for all image & PDF tools, right in your browser.',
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
  description: 'One stop shop for all image & PDF tools',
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
