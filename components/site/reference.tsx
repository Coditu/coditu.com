import { textLink } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import { getMessages, type Locale } from "@/lib/i18n";
import { isApproved, projectPaths } from "@/lib/projects";
import { cn } from "@/lib/utils";

import { Container } from "./container";
import { SectionHeader } from "./section-header";

/**
 * Our projects: up to four cards, the key fact before the text, then two
 * smaller projects as a compact list. A card links to its project page only once
 * the client has approved it (lib/projects.ts). Spec: data-display.md (card, tag),
 * page-sections.md (section header).
 */
export function Reference({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const r = t.referenceSection;

  return (
    <section id={t.anchors.reference} aria-labelledby="reference-title" className="py-16 md:py-24">
      <Container>
        <SectionHeader title={r.title} intro={r.intro} headingId="reference-title" />
        <ul className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {r.cards.map((card, i) => (
            <li
              key={card.kind}
              data-reveal="section"
              data-reveal-on-view
              style={{ animationDelay: `${i * 80}ms` }}
              className="flex flex-col gap-2.5 rounded-ui border border-line bg-surface p-5"
            >
              <Tag>{card.kind}</Tag>
              <h3 className="text-h3">{card.fact}</h3>
              <p className="text-[15px] leading-normal text-ink-muted">{card.text}</p>
              {card.project && isApproved(card.project) && (
                <a href={projectPaths(card.project)[locale]} aria-label={`${r.cardLink}: ${card.kind}`} className={cn(textLink, "mt-auto self-start")}>
                  {r.cardLink}
                </a>
              )}
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-mono text-label text-ink-muted uppercase">{r.moreTitle}</h3>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {r.projects.map((project) => (
            <li key={project.slug} className="flex items-start gap-4 border-t border-line pt-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/work/thumbs/${project.slug}.webp`}
                alt={project.alt}
                width={720}
                height={540}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-28 flex-none rounded-tag border border-line object-cover object-top"
              />
              <div className="min-w-0">
                <h4 className="text-[16px] font-bold">
                  {project.name} <span className="font-normal text-ink-muted">· {project.kind}</span>
                </h4>
                <p className="mt-1 text-[14px] leading-snug text-ink-muted">{project.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
