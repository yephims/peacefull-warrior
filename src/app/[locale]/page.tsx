import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Site } from "@/components/Site";
import { content, type Locale } from "@/content";

type Props = { params: Promise<{ locale: string }> };

export const instant = false;

export function generateStaticParams() {
  return [{ locale: "uk" }, { locale: "en" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "uk" && locale !== "en") return {};

  const t = content[locale];
  return {
    title: locale === "uk" ? "Мирний воїн — проєкт відновлення" : "Peaceful Warrior — recovery project",
    description: t.hero.text,
  };
}

export default async function LocalePage({ params }: Props) {
  const { locale } = await params;
  if (locale !== "uk" && locale !== "en") notFound();
  return <Site locale={locale as Locale} />;
}
