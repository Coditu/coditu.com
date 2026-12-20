import { existsSync } from "node:fs";
import { join } from "node:path";

import { ButtonLink } from "@/components/ui/button";
import { getMessages, type Locale } from "@/lib/i18n";
import { BOOKING_URL, CONTACT_EMAIL } from "@/lib/site-config";

import { Container } from "./container";
import { HeroStage } from "./hero-stage/stage.client";

/**
 * Hero: the text on the left, and beside it the one picture of what we do:
 * you pick building blocks, they become the app (<HeroStage>, rebuilt
 * 2026-11-01 to match the "Sie wählen die Bausteine…" headline — it used to
 * draw a literal mail → app sequence, built for the retired "Von der Mail
 * zur App" headline). On phones the stage comes after the text. Spec:
 * docs/design-system/components/page-sections.md → Hero. The three numbers sit
 * right under the buttons so a laptop shows them without scrolling; short
 * screens (1366 × 768) get a smaller headline for the same reason.
 */
export function Hero({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const h = t.hero;
  const freeTaskMailto =
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(h.freeTask.subject)}` +
    `&body=${encodeURIComponent(h.freeTask.body)}`;

  return (
    <section aria-labelledby="hero-title">
      <Container>
        <div className="grid gap-12 pt-10 pb-16 lg:grid-cols-12 lg:items-center lg:pt-12 lg:pb-20 [@media(min-width:64rem)_and_(max-height:44rem)]:pt-6">
          <div className="min-w-0 lg:col-span-7">
            <p className="text-[15px] font-semibold text-blueprint">{h.label}</p>
            <h1 id="hero-title" className="mt-4 max-w-[16ch] text-display text-balance [@media(min-width:64rem)_and_(max-height:44rem)]:text-[3.75rem]">
              {h.title}
              <span className="text-blueprint">.</span>
            </h1>
            <p className="mt-5 max-w-[52ch] text-lead text-pretty text-ink-muted">{h.lead}</p>
            <div className="mt-7 flex flex-wrap gap-4">
              <ButtonLink href={freeTaskMailto} variant="cta" size="lg">
                {h.cta}
              </ButtonLink>
              <ButtonLink href={BOOKING_URL ?? `#${t.anchors.contact}`} variant="outline" size="lg">
                {h.booking}
              </ButtonLink>
            </div>
            <ul className="mt-7 grid gap-x-4 gap-y-2 border-t border-ink pt-4 sm:grid-cols-3">
              {h.numbers.map((number) => (
                <li key={number.text} className="flex items-baseline gap-3 sm:flex-col sm:gap-0.5">
                  <span className="min-w-[7.5rem] text-[28px] leading-tight font-bold tracking-[-0.02em] whitespace-nowrap">
                    {number.value}
                  </span>
                  <span className="text-[14px] leading-snug text-ink-muted">{number.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-[52ch] text-[15px] text-ink-muted">{h.freeTask.line}</p>
            <p className="mt-2 font-mono text-label text-ink-muted uppercase">{h.freeTask.fine}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <ul aria-label={h.team.listLabel} className="flex gap-2">
                {h.team.members.map((member) => (
                  <li key={member.slug}>
                    <TeamTile {...member} />
                  </li>
                ))}
              </ul>
              <p className="font-mono text-label text-ink-muted uppercase">{h.team.line}</p>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-5">
            <HeroStage labels={h.request} />
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * A square portrait from public/team/<slug>.jpg, checked at build time. Without
 * one: the drawing placeholder from the team-card spec, which must not reach
 * production.
 */
export function TeamTile({ slug, name, role }: { slug: string; name: string; role: string }) {
  const tooltip = `${name} · ${role}`;
  if (existsSync(join(process.cwd(), "public", "team", `${slug}.jpg`))) {
    return (
      // A 40 px square needs no optimiser, and next/image would add client JS to the hero.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`/team/${slug}.jpg`}
        alt={name}
        title={tooltip}
        width={40}
        height={40}
        className="size-10 border border-line object-cover"
      />
    );
  }
  return (
    <span role="img" aria-label={name} title={tooltip} className="block size-10 border border-line bg-surface-sunk text-line-input">
      <svg aria-hidden="true" viewBox="0 0 40 40" className="size-full">
        <path d="M0 0 40 40M40 0 0 40" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  );
}
