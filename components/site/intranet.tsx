import type { ReactNode } from "react";

import {
  ArrowRight,
  CircleHelp,
  Globe,
  HeartPulse,
  Laptop,
  Plus,
  Search,
  Settings,
  Utensils,
} from "lucide-react";

import { ButtonLink, textLink } from "@/components/ui/button";
import { getMessages, type Locale } from "@/lib/i18n";
import { landingPaths } from "@/lib/landing-pages";
import { CONTACT_EMAIL } from "@/lib/site-config";
import { cn } from "@/lib/utils";

import { CompareSlider } from "./compare-slider.client";
import { Container } from "./container";
import { SectionHeader } from "./section-header";
import { Window } from "./window";

type S = ReturnType<typeof getMessages>["intranetSection"];
type Post = S["news"][number];

/** One icon per post in `news`. */
export const NEWS_ICONS = [Utensils, HeartPulse, Laptop];

/**
 * The intranet offer: heading → before/after slider (classic SharePoint vs.
 * our design) → the free-task CTA, marked „Intranet“. The steps, the news desk
 * and the trust points are on the web parts service page (web-part-details.tsx).
 *
 * Mockups are pictures in the hero's window frame (`aria-hidden`, nothing
 * focusable); the figure's caption carries a sentence for screen readers.
 */
export function Intranet({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const s = t.intranetSection;
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(s.subject)}&body=${encodeURIComponent(s.body)}`;

  return (
    <section id={t.anchors.intranet} aria-labelledby="intranet-title" className="py-16 md:py-24">
      <Container>
        <SectionHeader title={s.title} intro={s.intro} headingId="intranet-title" />

        <figure className="mt-12" data-reveal="section" data-reveal-on-view>
          <div className="@container">
            <CompareSlider
              before={<ClassicPage s={s} />}
              after={<ModernPage s={s} />}
              label={s.compare.control}
              beforeLabel={s.compare.before}
              afterLabel={s.compare.after}
            />
          </div>
          <figcaption className="mt-3 flex flex-wrap justify-between gap-x-4 gap-y-1 font-mono text-label text-ink-muted uppercase">
            <span>{s.compare.hint}</span>
            <span>
              <span className="sr-only">{s.compare.summary} </span>
              {s.caption}
            </span>
          </figcaption>
        </figure>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ButtonLink href={mailto} variant="cta" className="h-auto min-h-11 py-2 whitespace-normal">
            {s.cta}
          </ButtonLink>
          <a href={`${landingPaths("sharepointWebparts")[locale]}#${s.stepsId}`} className={textLink}>
            {s.stepsTitle}
          </a>
        </div>
        <p className="mt-3 font-mono text-label text-ink-muted uppercase">{s.fine}</p>
      </Container>
    </section>
  );
}

// --- Before / after ------------------------------------------------------------

export function BrowserBar({ site, page }: { site: string; page: string }) {
  return (
    <>
      <Globe className="size-4 flex-none text-ink-muted" strokeWidth={1.5} />
      <span className="text-[14px] font-semibold">{site}</span>
      <span className="truncate text-[13px] text-ink-muted">/ {page}</span>
    </>
  );
}

/** Generic classic SharePoint: grey bar, ribbon tabs, a list of links, a small table. No Microsoft marks. */
function ClassicPage({ s }: { s: S }) {
  const c = s.classic;
  return (
    <Window className="h-full" bar={<BrowserBar site={c.site} page={c.heading} />}>
      <div className="flex-1 text-[12px] leading-snug">
        <div className="flex h-8 items-center gap-4 border-b border-line-input bg-surface-sunk px-3 text-ink-muted">
          <span className="font-semibold text-ink">{c.site}</span>
          {c.suite.map((item) => (
            <span key={item} className="hidden @min-[30rem]:inline">
              {item}
            </span>
          ))}
          <span className="ml-auto flex gap-3">
            <Settings className="size-3.5" strokeWidth={1.5} />
            <CircleHelp className="size-3.5" strokeWidth={1.5} />
          </span>
        </div>
        <div className="flex items-center gap-4 border-b border-line px-3 py-1 text-[11px] text-ink-muted uppercase">
          {c.tabs.map((tab, i) => (
            <span key={tab} className={cn(i === 0 && "font-semibold text-blueprint")}>
              {tab}
            </span>
          ))}
          <span className="ml-auto hidden gap-3 @min-[36rem]:flex">
            {c.actions.map((action) => (
              <span key={action}>{action}</span>
            ))}
          </span>
        </div>
        <div className="flex items-center gap-3 px-4 pt-4 pb-3">
          <span className="size-10 flex-none border border-line-input bg-surface-sunk" />
          <div className="min-w-0">
            <p className="text-[20px] leading-tight text-blueprint">{c.site}</p>
            <p className="truncate text-ink-muted">{c.breadcrumb}</p>
          </div>
        </div>
        <div className="flex gap-4 px-4 pb-6">
          <ul className="hidden w-28 flex-none flex-col gap-1.5 border-r border-line pr-3 @min-[30rem]:flex">
            {c.nav.map((item, i) => (
              <li key={item} className={cn("text-blueprint", i === 1 && "font-semibold text-ink")}>
                {item}
              </li>
            ))}
          </ul>
          <div className="min-w-0 flex-1">
            <p className="text-[16px]">{c.heading}</p>
            <p className="mt-1 flex items-center gap-1 text-blueprint">
              <Plus className="size-3.5 rounded-full border border-blueprint" strokeWidth={1.5} />
              {c.add}
            </p>
            <table className="mt-2 w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-line-input text-ink-muted">
                  {c.columns.map((column, i) => (
                    <th key={column} className={cn("py-1 pr-2 font-normal", i === 2 && "hidden @min-[36rem]:table-cell")}>
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.news.map((post, i) => (
                  <tr key={post.title} className={cn("align-top", i % 2 === 1 && "bg-surface-sunk")}>
                    <td className="py-1 pr-2 text-blueprint underline">{post.title}</td>
                    <td className="py-1 pr-2 whitespace-nowrap text-ink-muted tabular-nums">{post.date}</td>
                    <td className="hidden py-1 pr-2 text-ink-muted @min-[36rem]:table-cell">{post.by}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-ink-muted">{s.news[0].teaser}</p>
          </div>
        </div>
      </div>
    </Window>
  );
}

function ModernPage({ s }: { s: S }) {
  const m = s.modern;
  return (
    <Window className="h-full" bar={<BrowserBar site={m.site} page={m.heading} />}>
      <div className="flex-1 bg-paper">
        <div className="flex h-12 items-center gap-4 border-b border-line bg-surface px-4">
          <span className="size-5 flex-none rounded-tag bg-blueprint" />
          <span className="text-[14px] font-bold">{m.site}</span>
          <span className="hidden gap-4 text-[13px] @min-[36rem]:flex">
            {m.nav.map((item, i) => (
              <span key={item} className={i === 1 ? "font-semibold text-blueprint" : "text-ink-muted"}>
                {item}
              </span>
            ))}
          </span>
          <span className="ml-auto hidden h-7 w-36 items-center gap-1.5 rounded-full border border-line px-2.5 text-[12px] text-ink-muted @min-[30rem]:flex">
            <Search className="size-3.5" strokeWidth={1.5} />
            {m.search}
          </span>
        </div>
        <div className="p-4 @min-[36rem]:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[22px] leading-tight font-bold tracking-tight">{m.heading}</p>
            <span className="flex flex-wrap gap-1.5">
              {m.filters.map((filter, i) => (
                <span
                  key={filter}
                  className={cn(
                    "rounded-tag px-2 py-1 text-[12px] font-semibold",
                    i === 0 ? "bg-blueprint text-blueprint-ink" : "border border-line bg-surface text-ink-muted",
                    i === 3 && "hidden @min-[30rem]:inline"
                  )}
                >
                  {filter}
                </span>
              ))}
            </span>
          </div>
          <div className="mt-4 grid gap-3 @min-[36rem]:grid-cols-3">
            {s.news.map((post, i) => (
              <NewsCard key={post.title} post={post} Icon={NEWS_ICONS[i]} read={m.read} className={cn(i === 2 && "hidden @min-[36rem]:flex")} />
            ))}
          </div>
          <p className="mt-4 flex items-center gap-1 text-[13px] font-semibold text-blueprint">
            {m.more}
            <ArrowRight className="size-3.5" strokeWidth={1.5} />
          </p>
        </div>
      </div>
    </Window>
  );
}

function NewsCard({ post, Icon, read, className }: { post: Post; Icon: typeof Utensils; read: string; className?: string }) {
  return (
    <div className={cn("flex flex-col overflow-hidden rounded-ui border border-line bg-surface", className)}>
      <span className="flex h-20 items-center justify-center bg-blueprint-light text-blueprint">
        <Icon className="size-6" strokeWidth={1.5} />
      </span>
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <Meta post={post} />
        <span className="text-[14px] leading-snug font-semibold">{post.title}</span>
        <span className="line-clamp-2 text-[12px] leading-snug text-ink-muted">{post.teaser}</span>
        <span className="mt-auto pt-1 text-[12px] font-semibold text-blueprint">{read}</span>
      </div>
    </div>
  );
}

export function Meta({ post, children }: { post: Post; children?: ReactNode }) {
  return (
    <span className="flex items-center gap-2">
      <span className="rounded-tag bg-surface-sunk px-1.5 py-px text-[12px]">{post.area}</span>
      <span className="font-mono text-label text-ink-muted tabular-nums">{post.date}</span>
      {children}
    </span>
  );
}
