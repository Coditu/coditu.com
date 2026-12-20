import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { RevealScope } from "@/components/motion/reveal-scope.client";
import { Container } from "@/components/site/container";
import { FaqList } from "@/components/site/faq";
import { WebPartDetails } from "@/components/site/web-part-details";
import { ButtonLink } from "@/components/ui/button";
import { BOOKING_URL, CONTACT_EMAIL } from "@/lib/site-config";
import { allLandingParams, findLanding, landingPaths, type LandingKey } from "@/lib/landing-pages";
import { getMessages, hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const dynamicParams = false;
export const generateStaticParams = () => allLandingParams();

async function resolve(params: PageProps<"/[lang]/services/[slug]">["params"]) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const key = findLanding(lang, slug);
  if (!key) notFound();
  return { lang, key, t: getMessages(lang), page: getMessages(lang).landingPages[key] };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { lang, key, page } = await resolve(params);
  return pageMetadata(lang, landingPaths(key), { title: page.meta.title, description: page.meta.description });
}

/** Which of the intranet project's real numbers (messages `intranetProject.facts`) each page shows. */
const PROOF: Record<LandingKey, number[]> = {
  sharepointWebparts: [0, 1, 2, 3],
  spfxDeveloper: [0, 1],
  berlin: [0, 3],
  bavaria: [1, 3],
  nrw: [2, 3],
};

/**
 * Keyword landing pages — docs/02-POSITIONING.md "Search" phase 2. One page
 * per real search phrase (playbook move #7), content drawn only from facts
 * already published elsewhere (servicesSection, intranetProject) — see
 * messages/de.ts "landingPages" doc comment. No price figures: see "Prices"
 * in docs/02-POSITIONING.md. No two pages share a sentence
 * (tests/landing-pages.test.ts). The web parts page also carries examples, the
 * steps and the intranet project.
 */
export default async function LandingPage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { lang, key, t, page: p } = await resolve(params);
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(p.subject)}&body=${encodeURIComponent(p.body)}`;
  const isWebParts = key === "sharepointWebparts";
  const proof = PROOF[key].map((i) => t.intranetProject.facts[i]);

  return (
    <Container className="py-16 md:py-24">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h1 className="text-h1 lg:col-span-7">{p.title}</h1>
        <p className="max-w-[46ch] text-lead text-ink-muted lg:col-span-5">{p.intro}</p>
      </div>

      <ul className="mt-12 grid gap-4 border-t border-ink pt-8 md:grid-cols-3">
        {p.points.map((point) => (
          <li key={point.title} className="flex flex-col gap-2 border border-line bg-surface px-5 py-5">
            <span className="text-[16px] font-bold">{point.title}</span>
            <span className="text-[14px] leading-snug text-ink-muted">{point.text}</span>
          </li>
        ))}
      </ul>

      <p className="mt-10 font-mono text-label text-ink-muted uppercase">{p.proofLabel}</p>
      <ul className={cn("mt-4 grid gap-4 sm:grid-cols-2", isWebParts && "lg:grid-cols-4")}>
        {proof.map((fact) => (
          <li key={fact.value} className="flex flex-col gap-2.5 border border-line bg-surface px-5 py-5">
            <span className="text-[28px] leading-tight font-bold tracking-[-0.02em]">{fact.value}</span>
            <span className="text-[14px] leading-snug text-ink-muted">{fact.text}</span>
          </li>
        ))}
      </ul>

      <p className="mt-6 max-w-[64ch] text-[15px] leading-normal text-ink-muted">{p.priceLine}</p>

      <div className="mt-10 flex flex-wrap gap-4">
        <ButtonLink href={mailto} variant="cta" size="lg" className="h-auto min-h-[54px] py-2 whitespace-normal">
          {p.cta}
        </ButtonLink>
        {BOOKING_URL && (
          <ButtonLink href={BOOKING_URL} variant="outline" size="lg">
            {t.nav.booking}
          </ButtonLink>
        )}
      </div>

      {isWebParts && <WebPartDetails locale={lang} />}

      <section aria-labelledby="faq-title" className="mt-16 md:mt-24">
        <h2 id="faq-title" className="text-h2">
          {p.faq.title}
        </h2>
        <FaqList locale={lang} items={p.faq.items} />
      </section>
      <RevealScope />
    </Container>
  );
}
