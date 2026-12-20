import { Database, KeyRound, ShieldCheck } from "lucide-react";

import { getMessages, type Locale } from "@/lib/i18n";

import { CalendarFilterDemo } from "./calendar-filter-demo.client";
import { IntranetProject } from "./intranet-project";
import { NewsDesk } from "./news-desk";

const TRUST_ICONS = [ShieldCheck, KeyRound, Database];

/** The long version of the intranet offer, on the web parts service page: examples, steps, news desk, trust points, the project. */
export function WebPartDetails({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const s = t.intranetSection;
  const services = t.servicesSection;
  const examples = t.landingPages.examples;
  return (
    <div className="mt-16 flex flex-col gap-16 md:mt-24 md:gap-24">
      <section aria-labelledby="examples-title">
        <h2 id="examples-title" className="text-h2">{examples.title}</h2>
        <p className="mt-3 max-w-[60ch] text-lead text-ink-muted">{examples.intro}</p>
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <figure className="min-w-0 lg:col-span-7">
            <CalendarFilterDemo s={services} />
            <figcaption className="mt-3 text-right font-mono text-label text-ink-muted uppercase">
              <span className="sr-only">{services.rows[0].summary} </span>
              {services.caption}
            </figcaption>
          </figure>
          <ul className="grid content-start gap-x-6 sm:grid-cols-2 lg:col-span-5">
            {examples.items.map((item) => (
              <li key={item.title} className="border-t border-line py-4">
                <h3 className="text-[16px] leading-snug font-bold">{item.title}</h3>
                <p className="mt-1 text-[14px] leading-snug text-ink-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id={s.stepsId} aria-labelledby="steps-title" className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="steps-title" className="text-h2">{s.stepsTitle}</h2>
          <p className="mt-3 max-w-[44ch] text-body text-ink-muted">{s.stepsIntro}</p>
        </div>
        <div className="lg:col-span-8">
          <ol className="grid gap-x-6 sm:grid-cols-2">
            {s.steps.map((step, i) => (
              <li key={step.title} className="border-t border-ink py-5">
                <p className="font-mono text-label text-blueprint uppercase">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-[18px] leading-snug font-bold">{step.title}</h3>
                <p className="mt-1.5 text-[15px] leading-normal text-ink-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="news-desk-title">
        <h2 id="news-desk-title" className="mb-8 text-h2">
          {s.admin.title}
        </h2>
        <NewsDesk locale={locale} />
        <ul className="mt-10 grid gap-x-6 md:grid-cols-3">
          {s.trust.map((item, i) => {
            const Icon = TRUST_ICONS[i];
            return (
              <li key={item.title} className="flex items-start gap-4 border-t border-ink py-5">
                <span className="inline-flex size-[46px] flex-none items-center justify-center border border-blueprint text-blueprint">
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.4} />
                </span>
                <div>
                  <h3 className="text-[18px] leading-snug font-bold">{item.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-normal text-ink-muted">{item.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <IntranetProject locale={locale} />
    </div>
  );
}
