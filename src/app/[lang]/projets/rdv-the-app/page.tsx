import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, locales } from "@/i18n/config";
import { ogImage, rdvDict } from "@/content/rdv";
import RdvCaseStudy from "@/components/rdv/RdvCaseStudy";

type Props = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = rdvDict[lang];
  const image = { url: ogImage.src, width: ogImage.width, height: ogImage.height, alt: t.meta.title };
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: `/${lang}/projets/rdv-the-app`,
      languages: { fr: "/fr/projets/rdv-the-app", en: "/en/projets/rdv-the-app" },
    },
    openGraph: { type: "article", title: t.meta.title, description: t.meta.description, images: [image] },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description, images: [image] },
  };
}

export default async function RdvPage({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <RdvCaseStudy locale={lang} />;
}
