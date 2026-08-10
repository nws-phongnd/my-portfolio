import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";

import { siteConfig } from "@/config/site";
import { getLocale } from "@/i18n/get-locale";

import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();

  return (
    <html lang={locale} className={`${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
