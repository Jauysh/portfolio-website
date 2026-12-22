import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "../globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { ALL_PROJECTS } from "@/data/projectsData";
import type { Locale } from "@/data/types";
import { BASE_URL, getAlternates, getLocalizedUrl } from "@/lib/seo";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "cyrillic-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0e1a" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const SEO_BY_LOCALE: Record<
  Locale,
  { title: string; description: string; ogLocale: string }
> = {
  kk: {
    title:
      "Азамат Жауыш — AI SaaS, Rust Systems & IT Infrastructure Architect",
    description:
      "Коммерциялық AI SaaS (Auto-Tender, OmniCheck v2), Rust жүйелері (OpenNote 2.3 МБ, UnlockBoard, Factura B2B 1.1 МБ), аппаратуралық OMR және 8-кампустық K-12 OS / SD-WAN архитекторы.",
    ogLocale: "kk_KZ",
  },
  en: {
    title:
      "Azamat Jauysh — AI SaaS, Rust Systems & IT Infrastructure Architect",
    description:
      "End-to-end architect of commercial AI SaaS (Auto-Tender, OmniCheck v2), ultra-lean Rust systems (OpenNote 2.3 MB, UnlockBoard, Factura B2B), hardware OMR, and 8-unit K-12 OS / SD-WAN infrastructure.",
    ogLocale: "en_US",
  },
  ru: {
    title:
      "Азамат Жауыш — AI SaaS, Rust Systems и IT-Архитектор",
    description:
      "End-to-End архитектор коммерческих AI SaaS (Auto-Tender, OmniCheck v2), сверхлегких Rust-систем (OpenNote 2.3 МБ, UnlockBoard, Factura B2B), аппаратного OMR и инфраструктуры SD-WAN 8 кампусов.",
    ogLocale: "ru_RU",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = (["kk", "en", "ru"].includes(locale) ? locale : "kk") as Locale;
  const seo = SEO_BY_LOCALE[loc];

  return {
    metadataBase: new URL(BASE_URL),
    title: {
      default: seo.title,
      template: `%s | Azamat Jauysh`,
    },
    description: seo.description,
    applicationName: "Azamat Jauysh Portfolio & B2B Showcase",
    authors: [{ name: "Azamat Jauysh", url: BASE_URL }],
    creator: "Azamat Jauysh",
    publisher: "Azamat Jauysh",
    keywords: [
      "Azamat Jauysh",
      "Азамат Жауыш",
      "AI SaaS Architect",
      "Rust Systems Engineer",
      "Tauri v2",
      "Rust Axum",
      "Auto-Tender",
      "OmniCheck",
      "OpenNote",
      "UnlockBoard",
      "Factura B2B",
      "Hardware OMR",
      "Next.js 16",
      "PostgreSQL 16",
      "MikroTik WireGuard SD-WAN",
      "Proxmox VE",
    ],
    alternates: getAlternates(loc, ""),
    openGraph: {
      type: "website",
      locale: seo.ogLocale,
      alternateLocale: ["kk_KZ", "en_US", "ru_RU"].filter(
        (l) => l !== seo.ogLocale
      ),
      url: getLocalizedUrl(loc, ""),
      siteName: "Azamat Jauysh — Engineering & B2B Portfolio",
      title: seo.title,
      description: seo.description,
      images: [
        {
          url: `/opengraph-image`,
          width: 1200,
          height: 630,
          alt: seo.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [`/opengraph-image`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      google: "kfMFKk3sRRQx18FyigQULpYI6xOGwrjfiwoRyBjqWu4",
    },
    other: {
      "ai-content-declaration": `${BASE_URL}/llms-full.txt`,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "kk" | "en" | "ru")) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const loc = locale as Locale;
  const seo = SEO_BY_LOCALE[loc];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${BASE_URL}/#person`,
        name: "Azamat Jauysh",
        alternateName: "Азамат Жауыш",
        jobTitle:
          "AI SaaS, Rust Systems & IT Infrastructure Architect",
        url: getLocalizedUrl(loc, ""),
        email: "mailto:a.jauysh@gmail.com",
        sameAs: ["https://github.com/jauysh", "https://t.me/jauysh"],
        knowsLanguage: ["kk", "ru", "tr", "en", "ar"],
        knowsAbout: [
          "Rust (Tauri v2, Axum, SQLx)",
          "Next.js & TypeScript",
          "Python FastAPI & Multimodal AI Systems",
          "EdTech & GovTech SaaS Architecture",
          "Ed25519 Cryptography & Offline TOTP",
          "Hardware USB OMR Integration (.NET 8)",
          "PostgreSQL 16 & SQLite WAL",
          "Google Cloud Run & Cloudflare Workers",
          "MikroTik WireGuard SD-WAN & Proxmox VE",
          "1C:Enterprise ERP & EDT",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        url: BASE_URL,
        name: "Azamat Jauysh — Full-Cycle Engineer & B2B Product Showcase",
        description: seo.description,
        inLanguage: ["kk", "en", "ru"],
        publisher: { "@id": `${BASE_URL}/#person` },
      },
      {
        "@type": "ItemList",
        "@id": `${BASE_URL}/#products`,
        name: "B2B Software Products & Production Case Studies",
        numberOfItems: ALL_PROJECTS.length,
        itemListElement: ALL_PROJECTS.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            name: project.title[loc],
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web, Cloud, Linux, iOS, Android",
            description: project.summary[loc],
            author: { "@id": `${BASE_URL}/#person` },
            offers: {
              "@type": "Offer",
              availability: "https://schema.org/InStock",
              priceCurrency: "USD",
              price: "0",
              description: project.b2bValue[loc],
            },
          },
        })),
      },
    ],
  };

  return (
    <html
      lang={locale}
      className={`${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased selection:bg-cyan-500 selection:text-white min-h-screen flex flex-col w-full max-w-[100vw] overflow-x-hidden">
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <Navigation />
            <CommandPalette />
            <main className="flex-grow z-10 pb-24 md:pb-0 w-full max-w-[100vw] overflow-x-hidden min-w-0">
              {children}
            </main>
            <Footer />
          </ThemeProvider>
        </NextIntlClientProvider>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
