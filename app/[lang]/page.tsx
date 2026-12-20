import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { RevealScope } from "@/components/motion/reveal-scope.client";
import { Contact } from "@/components/site/contact";
import { Faq } from "@/components/site/faq";
import { Hero } from "@/components/site/hero";
import { Intranet } from "@/components/site/intranet";
import { Process } from "@/components/site/process";
import { Reference } from "@/components/site/reference";
import { Security } from "@/components/site/security";
import { Services } from "@/components/site/services";
import { Testimonial } from "@/components/site/testimonial";
import { getMessages, hasLocale, pages } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getMessages(lang);
  return pageMetadata(lang, pages.home, { title: { absolute: t.meta.title }, description: t.meta.description });
}

/**
 * Order and reasons: docs/02-POSITIONING.md "Page order". The long versions
 * live on their own pages: the intranet project on the web parts service page,
 * data and security on `pages.security`.
 */
export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <>
      <Hero locale={lang} />
      <Intranet locale={lang} />
      <Services locale={lang} />
      <Reference locale={lang} />
      <Process locale={lang} />
      <Testimonial testimonial={getMessages(lang).testimonial} />
      <Security locale={lang} />
      <Faq locale={lang} />
      <Contact locale={lang} />
      {/* One observer for every [data-reveal-on-view] on the page. */}
      <RevealScope />
    </>
  );
}
