import { getMessages, type Locale } from "@/lib/i18n";
import { confirmedResults, type ClientResult } from "@/lib/results";

/**
 * Client results as stat tiles, each with before, after and how it was
 * calculated. Unconfirmed results are dropped, and without any confirmed one
 * the whole block is gone, heading included. Spec: data-display.md (stat tile).
 */
export function ClientResults({ locale, results }: { locale: Locale; results: ClientResult[] }) {
  const shown = confirmedResults(results);
  if (shown.length === 0) return null;
  const t = getMessages(locale).clientResults;

  return (
    <section aria-labelledby="results-title">
      <h2 id="results-title" className="text-h2">
        {t.title}
      </h2>
      <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((result) => (
          <li key={result.label} className="flex flex-col gap-2.5 border border-line bg-surface px-5 py-5">
            <span className="text-[28px] leading-tight font-bold tracking-[-0.02em]">{result.value}</span>
            <span className="text-[15px] leading-snug font-semibold">{result.label}</span>
            <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 border-t border-line pt-3 text-[15px] leading-snug">
              <dt className="text-ink-muted">{t.before}</dt>
              <dd>{result.before}</dd>
              <dt className="text-ink-muted">{t.after}</dt>
              <dd>{result.after}</dd>
            </dl>
            <p className="text-[14px] leading-snug text-ink-muted">
              {t.method}: {result.method}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
