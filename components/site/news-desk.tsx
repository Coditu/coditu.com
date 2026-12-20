import { ArrowRight, CalendarDays, Check, Lock, Syringe } from "lucide-react";

import { buttonClasses } from "@/components/ui/button";
import { getMessages, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { BrowserBar, Meta, NEWS_ICONS } from "./intranet";
import { Window } from "./window";

type S = ReturnType<typeof getMessages>["intranetSection"];

/**
 * An editor publishes a post in the news desk app and it lands on the intranet.
 * A picture (`aria-hidden`) with a sentence for screen readers. The publish plays
 * once on view through the page's reveal system (CSS animations held until
 * `<RevealScope>` releases them, so the page needs one): no JS of its own, the
 * end state without JS, a 120 ms fade under reduced motion.
 */
export function NewsDesk({ locale }: { locale: Locale }) {
  const s = getMessages(locale).intranetSection;
  return (
    <figure data-reveal="section" data-reveal-on-view>
      <div aria-hidden="true" className="grid items-start gap-8 lg:grid-cols-12">
        <div className="@container min-w-0 lg:col-span-7">
          <AdminMock s={s} />
        </div>
        <div className="@container min-w-0 lg:col-span-5">
          <LiveIntranet s={s} />
        </div>
      </div>
      <figcaption className="mt-3 text-right font-mono text-label text-ink-muted uppercase">
        <span className="sr-only">{s.admin.summary} </span>
        {s.caption}
      </figcaption>
    </figure>
  );
}

/** Holds until on view, then plays once (globals.css → reveal system). */
const ON_VIEW = { "data-reveal-on-view": "" };
const PUBLISH = "animate-[cd-fade_300ms_ease-out_1200ms_both]";

function AdminMock({ s }: { s: S }) {
  const a = s.admin;
  const field = "rounded-ui border border-line-input bg-surface px-3 text-[13px]";
  const label = "text-[12px] font-semibold";
  return (
    <Window
      bar={
        <>
          <span className="size-3 flex-none rounded-tag bg-blueprint" />
          <span className="truncate text-[14px] font-semibold">{a.app}</span>
          <span className="ml-auto flex flex-none items-center gap-2">
            <span className="flex items-center gap-1 text-[13px] text-ink-muted">
              <Lock className="size-3.5" strokeWidth={1.5} />
              {a.login}
            </span>
            <span className="flex size-7 items-center justify-center rounded-full bg-blueprint text-[11px] font-semibold text-blueprint-ink">
              {a.initials}
            </span>
          </span>
        </>
      }
    >
      <div className="flex flex-col gap-4 p-4 @min-[30rem]:p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[18px] leading-tight font-bold tracking-tight">{a.heading}</p>
          <span className="grid text-[12px] font-semibold">
            <span {...ON_VIEW} className="animate-[cd-fade_300ms_ease-out_1200ms_reverse_both] rounded-full bg-warning-bg px-2 py-0.5 text-warning [grid-area:1/1]">
              {a.draft}
            </span>
            <span {...ON_VIEW} className={cn(PUBLISH, "rounded-full bg-success-bg px-2 py-0.5 text-success [grid-area:1/1]")}>
              {a.published}
            </span>
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className={label}>{a.fields.area}</span>
          <span className="flex flex-wrap gap-1.5">
            {s.modern.filters.slice(1).map((area) => (
              <span
                key={area}
                className={cn(
                  "flex items-center gap-1 rounded-tag border px-2 py-1 text-[12px]",
                  area === a.post.area ? "border-blueprint bg-blueprint-light font-semibold text-blueprint" : "border-line-input"
                )}
              >
                {area === a.post.area && <Check className="size-3.5" strokeWidth={2} />}
                {area}
              </span>
            ))}
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className={label}>{a.fields.title}</span>
          <span className={cn(field, "flex min-h-10 items-center py-2 font-semibold")}>{a.post.title}</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className={label}>{a.fields.teaser}</span>
          <span className={cn(field, "py-2 leading-snug")}>{a.post.teaser}</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className={label}>{a.fields.date}</span>
          <span className={cn(field, "flex h-10 w-40 items-center gap-2 tabular-nums")}>
            <CalendarDays className="size-4 text-ink-muted" strokeWidth={1.5} />
            {a.post.date}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3 border-t border-line pt-4">
          <span {...ON_VIEW} className={cn(PUBLISH, "flex items-center gap-1.5 text-[13px] font-semibold text-success")}>
            <Check className="size-4" strokeWidth={2} />
            {a.done}
          </span>
          <span className="ml-auto flex flex-wrap justify-end gap-2">
            <span className="hidden h-9 items-center rounded-ui border border-line-input px-3 text-[13px] font-semibold @min-[26rem]:flex">
              {a.save}
            </span>
            <span className={buttonClasses({ variant: "app" }, "h-9 px-3 text-[13px]")}>{a.publish}</span>
          </span>
        </div>
      </div>
    </Window>
  );
}

/**
 * The intranet home beside the admin: the list moves down a row and the new
 * post slides in on top, out from under the box's clipped edge. Four rows of equal height (gap as padding) in a box three
 * rows high, so `cd-push` (−25 %) is exactly one row.
 */
function LiveIntranet({ s }: { s: S }) {
  const a = s.admin;
  const rows = [a.post, ...s.news];
  return (
    <Window bar={<BrowserBar site={s.modern.site} page={a.page} />}>
      <div className="bg-paper p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[18px] leading-tight font-bold tracking-tight">{s.modern.heading}</p>
          <span className="flex items-center gap-1 text-[12px] font-semibold text-blueprint">
            {s.modern.more}
            <ArrowRight className="size-3.5" strokeWidth={1.5} />
          </span>
        </div>
        <div className="mt-3 h-69 overflow-hidden">
          <div {...ON_VIEW} className="animate-[cd-push_700ms_var(--ease-entrance)_1600ms_both]">
            {rows.map((post, i) => {
              const Icon = i === 0 ? Syringe : NEWS_ICONS[i - 1];
              return (
                <div key={post.title} className="pb-3">
                  <div className={cn("flex h-20 gap-3 rounded-ui border bg-surface p-3", i === 0 ? "border-blueprint" : "border-line")}>
                    <span className="flex size-14 flex-none items-center justify-center rounded-tag bg-blueprint-light text-blueprint">
                      <Icon className="size-5" strokeWidth={1.5} />
                    </span>
                    <span className="flex min-w-0 flex-col gap-1">
                      <Meta post={post}>
                        {i === 0 && (
                          <span className="hidden rounded-full bg-blueprint-light px-2 text-[12px] font-semibold text-blueprint @min-[22rem]:inline">{a.fresh}</span>
                        )}
                      </Meta>
                      <span className="line-clamp-2 text-[13px] leading-tight font-semibold">{post.title}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Window>
  );
}
