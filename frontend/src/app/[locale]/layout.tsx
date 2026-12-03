import type { Metadata } from "next";
import localFont from "next/font/local";
import { Geist, Geist_Mono } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import "../globals.css";
import { cn } from "@/lib/utils";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { routing } from "@/i18n/routing";

const SITE_URL = "https://www.vistateam.tech";

const proximaNova = localFont({
  src: [
    {
      path: "../../../public/fonts/ProximaNova/ProximaNovaRegular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/fonts/ProximaNova/ProximaNovaBold.woff",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../../public/fonts/ProximaNova/ProximaNovaBlack.woff",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-proxima-nova",
  display: "swap",
});

const estedad = localFont({
  src: [
    {
      path: "../../../public/fonts/Estedad/Estedad-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/fonts/Estedad/Estedad-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../../public/fonts/Estedad/Estedad-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../../public/fonts/Estedad/Estedad-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-estedad",
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = localFont({
  src: [
    {
      path: "../../../public/fonts/Inter/Inter-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/fonts/Inter/Inter-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../../public/fonts/Inter/Inter-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../../public/fonts/Inter/Inter-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

const localeMetadata = {
  fa: {
    title: "ویستا | تولید محتوای خلاقانه و راهکارهای دیجیتال",
    description:
      "ویستا با تولید محتوای حرفه‌ای، ویدیوهای سینمایی و کمپین‌های خلاقانه به برندها کمک می‌کند متمایز دیده شوند و رشد کنند.",
    ogLocale: "fa_IR",
  },
  ar: {
    title: "فيستا | صناعة المحتوى الإبداعي والحلول الرقمية",
    description:
      "تساعد فيستا العلامات التجارية على التميّز والنمو من خلال صناعة محتوى احترافي، وفيديوهات سينمائية، وحملات إبداعية.",
    ogLocale: "ar_AR",
  },
} as const;

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  // if (!hasLocale(routing.locales, locale)) {
  //   notFound();
  // }

  const current = localeMetadata[locale as keyof typeof localeMetadata];

  return {
    metadataBase: new URL(SITE_URL),

    title: {
      absolute: current.title,
    },

    description: current.description,

    alternates: {
      canonical: `/${locale}`,
      languages: {
        fa: "/fa",
        ar: "/ar",
        "x-default": "/fa",
      },
    },

    openGraph: {
      title: current.title,
      description: current.description,
      url: `${SITE_URL}/${locale}`,
      siteName: "Vista",
      locale: current.ogLocale,
      type: "website",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "Vista — Create. Innovate. Grow.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: current.title,
      description: current.description,
      images: ["/og-image.jpg"],
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({
    locale,
  }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  // if (!hasLocale(routing.locales, locale)) {
  //   notFound();
  // }

  setRequestLocale(locale);

  const messages = await getMessages();
  const isRtl = locale === "fa" || locale === "ar";

  return (
    <html
      lang={locale}
      dir={isRtl ? "rtl" : "ltr"}
      suppressHydrationWarning
      className={cn(
        "h-full",
        "antialiased",
        estedad.variable,
        geistSans.variable,
        geistMono.variable,
        proximaNova.variable,
        inter.variable,
        isRtl
          ? "font-[family-name:var(--font-estedad)]"
          : "font-[family-name:var(--font-proxima-nova)]",
      )}
    >
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider messages={messages}>
          <SmoothScroll>{children}</SmoothScroll>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
