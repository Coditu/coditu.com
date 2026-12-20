import { Check } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { Sheet } from "@/components/blueprint/sheet";
import { RevealScope } from "@/components/motion/reveal-scope.client";
import { ClientResults } from "@/components/site/client-results";
import { Container } from "@/components/site/container";
import { NewsDesk } from "@/components/site/news-desk";
import { OnboardingMock } from "@/components/site/onboarding-mock";
import { PlannerFilterDemo } from "@/components/site/planner-filter-demo.client";
import { ButtonLink } from "@/components/ui/button";
import { getMessages, hasLocale, locales, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { findProject, isApproved, projectPaths, visibleProjects, type ProjectKey } from "@/lib/projects";
import { CONTACT_EMAIL } from "@/lib/site-config";

export const dynamicParams = false;
export const generateStaticParams = () =>
  locales.flatMap((lang) => visibleProjects().map((key) => ({ lang, slug: getMessages(lang).projectPages[key].slug })));

async function resolve(params: PageProps<"/[lang]/projects/[slug]">["params"]) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const key = findProject(lang, slug);
  if (!key) notFound();
  return { lang, key, t: getMessages(lang), page: getMessages(lang).projectPages[key] };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, key, page } = await resolve(params);
  return {
    ...pageMetadata(lang, projectPaths(key), page.meta),
    ...(!isApproved(key) && { robots: { index: false, follow: false } }),
  };
}

/**
 * One template for every project: title, facts, problem, solution with its
 * coded mockup, results, call to action. Results show only confirmed data, so
 * without any the section is gone. Nothing here may identify the client: no
 * names, departments, screenshots or wording from their project.
 */
export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, key, t, page: p } = await resolve(params);
  const labels = t.projectPages.labels;
  const task = t.hero.freeTask;
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(task.subject)}&body=${encodeURIComponent(task.body)}`;

  return (
    <Container className="py-16 md:py-24">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h1 className="text-h1 text-balance lg:col-span-7">{p.title}</h1>
        <p className="max-w-[46ch] text-lead text-ink-muted lg:col-span-5">{p.intro}</p>
      </div>

      <Sheet
        className="mt-12"
        titleBlock={[
          { label: labels.field, value: p.field },
          { label: labels.time, value: p.time },
          { label: labels.tools, value: p.tools },
        ]}
        footer={[labels.example]}
      >
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <section aria-labelledby="problem-title">
            <h2 id="problem-title" className="text-h3">
              {labels.problem}
            </h2>
            <p className="mt-3 max-w-[56ch] text-body text-ink-muted">{p.problem}</p>
          </section>
          <section aria-labelledby="solution-title">
            <h2 id="solution-title" className="text-h3">
              {labels.solution}
            </h2>
            <p className="mt-3 max-w-[56ch] text-body text-ink-muted">{p.solution}</p>
            <ul className="mt-5">
              {p.points.map((point) => (
                <li key={point} className="flex items-start gap-3 border-t border-line py-3 text-[15px] leading-snug">
                  <Check aria-hidden="true" className="size-5 flex-none text-blueprint" strokeWidth={1.5} />
                  {point}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Sheet>

      <div className="my-16">{mockup(key, lang)}</div>

      <ClientResults locale={lang} results={p.results} />

      <section aria-labelledby="next-title" className="mt-16 border-t border-ink pt-8">
        <h2 id="next-title" className="text-h2">
          {labels.next}
        </h2>
        <p className="mt-3 max-w-[56ch] text-body text-ink-muted">{task.line}</p>
        <ButtonLink href={mailto} variant="cta" className="mt-6 h-auto min-h-11 py-2 whitespace-normal">
          {t.hero.cta}
        </ButtonLink>
        <p className="mt-3 font-mono text-label text-ink-muted uppercase">{task.fine}</p>
      </section>
      <RevealScope />
    </Container>
  );
}

function mockup(key: ProjectKey, locale: Locale): ReactNode {
  if (key === "news") return <NewsDesk locale={locale} />;
  if (key === "onboarding") return <OnboardingMock locale={locale} />;
  const s = getMessages(locale).servicesSection;
  return (
    <figure>
      <PlannerFilterDemo s={s} />
      <figcaption className="mt-3 text-right font-mono text-label text-ink-muted uppercase">
        <span className="sr-only">{s.rows[1].summary} </span>
        {s.caption}
      </figcaption>
    </figure>
  );
}
