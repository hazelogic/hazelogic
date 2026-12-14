import { notFound } from "next/navigation";
import { ComingSoonStage } from "@/components/ComingSoonStage";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function LocalePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) {
    notFound();
  }

  const dict = await getDictionary(lang);

  return <ComingSoonStage locale={lang} dict={dict} />;
}

