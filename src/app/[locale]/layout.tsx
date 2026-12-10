import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AdvertisingLayout, ToolsIndexAdvertising } from "@/components/advertising";
import { CopyToast } from "@/components/copy-toast";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { getMessages } from "@/i18n/messages";
import { getLocaleConfig, isLocale, isOpenTargetLocale, type Locale, openTargetLocales } from "@/i18n/routing";
import { SITE_NAME, SITE_ORIGIN } from "@/lib/seo";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const dynamicParams = false;

export function generateStaticParams() {
  return openTargetLocales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: { default: "Woori Tools", template: "%s" },
  applicationName: SITE_NAME,
  icons: {
    icon: "/_assets/tools/icons/icon.png",
    apple: "/_assets/tools/icons/apple-icon.png",
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isOpenTargetLocale(rawLocale) || !isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const messages = getMessages(locale);

  const intlLocale = getLocaleConfig(locale)?.intlLocale ?? "en-US";
  return (
    <html lang={intlLocale} className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900">
        <SiteHeader locale={locale} />
        <AdvertisingLayout locale={locale}><ToolsIndexAdvertising locale={locale} /><div className="flex-1">{children}</div></AdvertisingLayout>
        <SiteFooter locale={locale} messages={messages} />
        <CopyToast locale={locale} />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
