import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { SITE_NAME, SITE_URL } from "@/data/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-inter",
});

const description =
  "Разрабатываю Telegram-ботов на aiogram и современные веб-приложения на Next.js: запись клиентов, интеграции с CRM и API, автоматизация бизнес-процессов.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: "%s | Андрей",
  },
  description,
  keywords: [
    "Telegram-боты",
    "aiogram",
    "Python-разработчик",
    "Next.js",
    "React",
    "веб-разработка",
    "автоматизация бизнеса",
    "Андрей",
  ],
  authors: [{ name: "Андрей" }],
  creator: "Андрей",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: "Telegram-боты и веб-приложения, которые решают бизнес-задачи.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Андрей — Fullstack-разработчик",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: "Telegram-боты и веб-приложения, которые решают бизнес-задачи.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0e27",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className={`${inter.variable} ${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
