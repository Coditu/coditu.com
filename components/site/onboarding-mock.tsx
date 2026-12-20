import { Check, Circle, UserRound } from "lucide-react";

import { getMessages, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { Window } from "./window";

/** A new colleague's checklist. A picture (`aria-hidden`) with a sentence for screen readers, example data only. */
export function OnboardingMock({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const m = t.projectPages.onboardingMock;
  return (
    <figure className="mx-auto max-w-3xl">
      <div aria-hidden="true" className="@container">
        <Window
          bar={
            <>
              <span className="size-3 flex-none rounded-tag bg-blueprint" />
              <span className="text-[14px] font-semibold">{m.app}</span>
            </>
          }
        >
          <div className="p-4 @min-[30rem]:p-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="flex size-11 flex-none items-center justify-center rounded-full bg-blueprint-light text-blueprint">
                <UserRound className="size-5" strokeWidth={1.5} />
              </span>
              <div className="min-w-[11rem] flex-1">
                <p className="text-[18px] leading-tight font-bold tracking-tight">{m.person}</p>
                <p className="mt-1 text-[13px] text-ink-muted">{m.start}</p>
              </div>
              <p className="text-[13px] font-semibold text-blueprint">{m.progress}</p>
            </div>
            <div className="mt-4 grid grid-cols-5 gap-1">
              {m.tasks.map((task) => (
                <span key={task.title} className={cn("h-2.5", task.done ? "bg-blueprint" : "bg-surface-sunk")} />
              ))}
            </div>
            <ul className="mt-5">
              {m.tasks.map((task) => {
                const Icon = task.done ? Check : Circle;
                return (
                  <li key={task.title} className="flex items-center gap-3 border-t border-line py-2.5 text-[14px]">
                    <Icon className={cn("size-4 flex-none", task.done ? "text-success" : "text-ink-muted")} strokeWidth={2} />
                    <span className="min-w-0 flex-1 font-semibold">{task.title}</span>
                    <span className="hidden rounded-tag bg-surface-sunk px-1.5 py-px text-[12px] @min-[26rem]:inline">{task.team}</span>
                    <span className="w-16 text-right text-[12px] text-ink-muted">{task.done ? m.done : m.open}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </Window>
      </div>
      <figcaption className="mt-3 text-right font-mono text-label text-ink-muted uppercase">
        <span className="sr-only">{m.summary} </span>
        {t.intranetSection.caption}
      </figcaption>
    </figure>
  );
}
