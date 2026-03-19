import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Paint Szpont | Kreatywne rysowanie online",
  description: "Twórz, rysuj i dziel się swoimi dziełami. Wszechstronne narzędzie do rysowania online.",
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
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <Theme scaling="100%" radius="medium" accentColor="violet">
          {children}
        </Theme>
      </body>
    </html>
  );
}
