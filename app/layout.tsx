import type { Metadata } from "next";
import "./globals.css";
import { dosis } from "./fonts";

export const metadata: Metadata = {
  title: {
    template: '%s | Owlpress',
    default: 'Welcome to Owlpress',
  },
  description: 'One stop shop for all image & pdf tools',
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
