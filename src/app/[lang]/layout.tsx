import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Montserrat,
  Noto_Sans_Devanagari,
  Noto_Sans_JP,
  Noto_Sans_Malayalam,
} from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, LOCALES } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import "../globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["300", "400", "500"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

const notoMalayalam = Noto_Sans_Malayalam({
  subsets: ["malayalam"],
  weight: ["300", "400", "500"],
  variable: "--font-noto-malayalam",
  display: "swap",
});

const notoJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-noto-jp",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) {
    return {};
  }
  const dict = await getDictionary(lang);

  return {
    title: dict.metadata.title,
    description: dict.metadata.description,
    keywords: ["HazeLogic", "MitFloww", "Coming Soon", "Client Portal", "Workflow"],
    alternates: {
      languages: Object.fromEntries(LOCALES.map((code) => [code, `/${code}`])),
    },
    openGraph: {
      title: dict.metadata.ogTitle,
      description: dict.metadata.ogDescription,
      type: "website",
      locale: lang,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#050506",
  colorScheme: "dark",
};

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) {
    notFound();
  }

  return (
    <html
      lang={lang}
      className={`${montserrat.variable} ${notoDevanagari.variable} ${notoMalayalam.variable} ${notoJp.variable} ${jetbrainsMono.variable} h-full dark antialiased`}
    >
      <body className="h-dvh bg-[#09090b] font-sans text-white selection:bg-white selection:text-black overflow-hidden">
        {children}
      </body>
    </html>
  );
}

