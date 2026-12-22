import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/data/types";
import { BASE_URL, getAlternates, getLocalizedUrl } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = (routing.locales.includes(locale as Locale) ? locale : "kk") as Locale;

  const title =
    loc === "kk"
      ? "Бизнесті Автоматтандыру, AI және IT Жүйелер | ЖК «NIAZ»"
      : loc === "ru"
      ? "Автоматизация бизнеса, AI и ИТ-системы под ключ | ИП «NIAZ»"
      : "B2B Automation, AI Products & Turnkey IT Systems | NIAZ Studio";

  const description =
    loc === "kk"
      ? "Excel хаосын, қол еңбегін және IT-ақауларды жоямыз. CRM, шот төлеу, 1С, тендерлік AI, мектеп жүйелері және филиал желісі. Тегін 15-мин диагностика."
      : loc === "ru"
      ? "Убираем хаос в Excel, ручной труд и ИТ-сбои. CRM, оплата счетов, 1С, тендерный AI, школьные системы и сеть филиалов. Бесплатный разбор 15 мин."
      : "Eliminate manual work, Excel chaos, and IT downtime with turnkey AI & software systems. Free 15-minute diagnostic.";

  return {
    metadataBase: new URL(BASE_URL),
    title,
    description,
    alternates: getAlternates(loc, "/business"),
    openGraph: {
      title,
      description,
      url: getLocalizedUrl(loc, "/business"),
    },
  };
}

export default function BusinessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
