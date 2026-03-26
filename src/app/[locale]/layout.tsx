import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
import "../globals.css";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "../../i18n/routing";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Paint Szpont",
  description:
    "Twórz, rysuj i dziel się swoimi dziełami. Wszechstronne narzędzie do rysowania online.",
  authors: [
    {
      name: "Nort1346",
    },
    {
      name: "Klonix1357",
    },
    {
      name: "Monnnkey",
    },
    {
      name: "JanMatysik19",
    },
    {
      name: "szpeek",
    },
  ],
};

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function RootLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <NextIntlClientProvider>
          <Theme scaling="100%" radius="medium" accentColor="violet">
            {children}
          </Theme>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
