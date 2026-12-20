import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SheetLabel } from "@/components/blueprint/sheet-label";
import { Container } from "@/components/site/container";
import { SecurityDetails } from "@/components/site/security";
import { getMessages, hasLocale, pages, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

/**
 * Impressum, Datenschutz and Daten & Sicherheit, each under its own slug per
 * language. One route for all three: Next.js allows only one dynamic segment here.
 */
const slugPages = ["imprint", "privacy", "security"] as const;

const slugOf = (page: (typeof slugPages)[number], locale: Locale) => pages[page][locale].split("/")[2];

export const dynamicParams = false;
export const generateStaticParams = ({ params }: { params: { lang: string } }) =>
  hasLocale(params.lang) ? slugPages.map((page) => ({ legal: slugOf(page, params.lang as Locale) })) : [];

async function resolve(params: PageProps<"/[lang]/[legal]">["params"]) {
  const { lang, legal } = await params;
  if (!hasLocale(lang)) notFound();
  const page = slugPages.find((key) => slugOf(key, lang) === legal);
  if (!page) notFound();
  return { lang, page, t: getMessages(lang) };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[legal]">): Promise<Metadata> {
  const { lang, page, t } = await resolve(params);
  const { title, description } = page === "security" ? t.securitySection.meta : t.legal[page];
  return pageMetadata(lang, pages[page], { title, description });
}

export default async function SlugPage({ params }: PageProps<"/[lang]/[legal]">) {
  const { lang, page, t } = await resolve(params);
  if (page === "security") return <SecurityDetails locale={lang} />;
  const content = t.legal[page];

  return (
    <Container className="py-16 md:py-24">
      <article className="max-w-[68ch]">
        <SheetLabel>{t.legal.sheetLabel}</SheetLabel>
        <h1 className="mt-5 text-h1">{content.title}</h1>
        <div className="mt-12 flex flex-col gap-8">
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-h3">{section.heading}</h2>
              <div className="mt-2 flex flex-col gap-1 text-body text-ink-muted">
                {section.lines.map((line) =>
                  typeof line === "string" ? (
                    <p key={line}>{line}</p>
                  ) : (
                    <p key={line.href}>
                      <a href={line.href} className="text-blueprint underline underline-offset-4">
                        {line.label}
                      </a>
                    </p>
                  )
                )}
              </div>
            </section>
          ))}
        </div>
      </article>
    </Container>
  );
}
