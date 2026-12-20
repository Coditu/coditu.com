import { Check, Database, FolderGit2, KeyRound, LockKeyhole } from "lucide-react";

import { Connector } from "@/components/blueprint/connector";
import { ButtonLink, textLink } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import { getMessages, pages, sectionHref, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { Container } from "./container";

type S = ReturnType<typeof getMessages>["securitySection"];

/**
 * One icon per `securitySection.points` entry, in the SAME order, in BOTH
 * `messages/de.ts` and `messages/en.ts` (the two must already agree, or
 * TypeScript already caught it). This array is positional and has no other
 * check — a 5th icon (`ShieldCheck`, for the DSGVO/AVV point) was left here
 * after that point was cut to four, silently showing the wrong icon for two
 * of the remaining four. If you add, remove or reorder a point, update this
 * list in the same change, not after.
 */
const POINT_ICONS = [Database, KeyRound, FolderGit2, LockKeyhole];

/** The short block on the home page: three lines and the way to the full page. */
export function Security({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const s = t.securitySection;

  return (
    <section id={t.anchors.security} aria-labelledby="security-title" className="py-16 md:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 id="security-title" className="max-w-[18ch] text-h2 lg:col-span-5">
            {s.title}
          </h2>
          <div className="lg:col-span-7">
            <ul className="border-b border-line">
              {s.short.map((line) => (
                <li key={line} className="flex items-start gap-3 border-t border-line py-3 text-[16px] leading-snug font-semibold">
                  <Check aria-hidden="true" className="mt-0.5 size-5 flex-none text-blueprint" strokeWidth={1.5} />
                  {line}
                </li>
              ))}
            </ul>
            <a href={pages.security[locale]} className={cn(textLink, "mt-3")}>
              {s.more}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * The full page: the points as feature items, next to our own drawing of the
 * client's tenant with our work inside it. Spec: page-sections.md (section
 * header, feature item), blueprint-motifs.md (connector, „Beispiel“).
 */
export function SecurityDetails({ locale }: { locale: Locale }) {
  const s = getMessages(locale).securitySection;
  if (process.env.NODE_ENV !== "production" && s.points.length !== POINT_ICONS.length) {
    throw new Error(
      `Security: securitySection.points has ${s.points.length} entries but POINT_ICONS has ${POINT_ICONS.length} — keep them in sync.`
    );
  }

  return (
    <Container className="py-16 md:py-24">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h1 className="text-h1 lg:col-span-7">{s.title}</h1>
        <p className="max-w-[46ch] text-lead text-ink-muted lg:col-span-5">{s.intro}</p>
      </div>
      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        <ul className="lg:col-span-7">
          {s.points.map((point, i) => {
            const Icon = POINT_ICONS[i];
            return (
              <li key={point.title} className="flex items-start gap-4 border-t border-ink py-5">
                <span className="inline-flex size-[46px] flex-none items-center justify-center border border-blueprint text-blueprint">
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.4} />
                </span>
                <div>
                  <h2 className="text-[18px] leading-snug font-bold">{point.title}</h2>
                  <p className="mt-1.5 max-w-[56ch] text-[15px] leading-normal text-ink-muted">{point.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="lg:col-span-5">
          <Tenant tenant={s.tenant} />
        </div>
      </div>
      <ButtonLink href={sectionHref(locale, "contact")} variant="cta" className="mt-10">
        {s.cta}
      </ButtonLink>
    </Container>
  );
}

/** The client's tenant as a boundary, our web parts and apps inside, Coditu outside. */
function Tenant({ tenant }: { tenant: S["tenant"] }) {
  return (
    <figure className="flex flex-col gap-3">
      <Tag variant="example">{tenant.example}</Tag>
      <div aria-hidden="true" className="flex flex-col items-center">
        <div className="w-full border border-blueprint bg-paper p-3 sm:p-4">
          <span className="font-mono text-label text-blueprint uppercase">{tenant.tenant}</span>
          <div className="mt-3 flex flex-col gap-3 border border-line bg-surface p-3 shadow-lift">
            <span className="font-mono text-label text-ink-muted uppercase">{tenant.site}</span>
            <div className="grid grid-cols-2 gap-3">
              {tenant.parts.map((part) => (
                <div key={part} className="flex flex-col gap-2.5 border border-dashed border-blueprint/60 p-3">
                  <span className="font-mono text-label text-blueprint uppercase">{part}</span>
                  <span className="block h-1.5 w-4/5 bg-line" />
                  <span className="block h-1.5 w-3/5 bg-line" />
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Rotated to point up into the tenant; py-3 makes room for the turn. */}
        <div className="relative py-3">
          <Connector className="-rotate-90" />
          <span className="absolute top-1/2 left-full -translate-y-1/2 font-mono text-label text-blueprint uppercase">
            {tenant.build}
          </span>
        </div>
        <span className="border border-ink bg-surface px-4 py-2 font-mono text-label uppercase">{tenant.us}</span>
      </div>
      <figcaption className="text-[14px] leading-snug text-ink-muted">{tenant.caption}</figcaption>
    </figure>
  );
}
