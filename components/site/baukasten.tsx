import { Blocks, ClipboardList, Server, UserCheck } from "lucide-react";

import { Tag } from "@/components/ui/tag";
import { getMessages, type Locale } from "@/lib/i18n";

/**
 * One icon per `baukastenSection.points` entry, in the SAME order, in BOTH
 * `messages/de.ts` and `messages/en.ts`. Positional, no other check — the
 * same pattern in `security.tsx` silently showed wrong icons after a point
 * was cut without updating its array. Keep this list's length and order in
 * sync with `points` in the same change that touches either.
 */
const POINT_ICONS = [Blocks, UserCheck, Server, ClipboardList];

/**
 * The Baukasten, our flagship offer: the closing part of Services, with its own
 * anchor. Four points as feature items (page-sections.md), then a real,
 * anonymised number and the kinds of app it builds — never the client's name.
 */
export function Baukasten({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const b = t.baukastenSection;
  if (process.env.NODE_ENV !== "production" && b.points.length !== POINT_ICONS.length) {
    throw new Error(
      `Baukasten: baukastenSection.points has ${b.points.length} entries but POINT_ICONS has ${POINT_ICONS.length} — keep them in sync.`
    );
  }

  return (
    <section id={t.anchors.baukasten} aria-labelledby="baukasten-title" className="mt-16 grid gap-8 lg:mt-24 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <h3 id="baukasten-title" className="text-h2">
          {b.title}
        </h3>
        <p className="mt-4 max-w-[46ch] text-body text-ink-muted">{b.intro}</p>
        <p className="mt-6 border-t border-ink pt-4 text-[16px] leading-snug font-semibold">{b.proof.text}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {b.proof.types.map((kind) => (
            <li key={kind} className="flex">
              <Tag>{kind}</Tag>
            </li>
          ))}
        </ul>
      </div>
      <ul className="grid gap-x-6 sm:grid-cols-2 lg:col-span-8">
        {b.points.map((point, i) => {
          const Icon = POINT_ICONS[i];
          return (
            <li
              key={point.title}
              data-reveal="section"
              data-reveal-on-view
              style={{ animationDelay: `${i * 80}ms` }}
              className="flex items-start gap-4 border-t border-ink py-5"
            >
              <span className="inline-flex size-[46px] flex-none items-center justify-center border border-blueprint text-blueprint">
                <Icon aria-hidden="true" className="size-6" strokeWidth={1.4} />
              </span>
              <div>
                <h4 className="text-[18px] leading-snug font-bold">{point.title}</h4>
                <p className="mt-1.5 text-[15px] leading-normal text-ink-muted">{point.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
