import { Container } from "./container";

/** A client's own words. Renders nothing until `testimonial` in `messages/*.ts` holds a real, approved quote. */
export function Testimonial({ testimonial }: { testimonial: { quote: string; from: string } | null }) {
  if (!testimonial) return null;

  return (
    <div className="py-16 md:py-24">
      <Container>
        <figure className="border-t border-ink pt-8">
          <blockquote className="max-w-[40ch] text-h2 text-balance">{testimonial.quote}</blockquote>
          <figcaption className="mt-5 text-[15px] text-ink-muted">{testimonial.from}</figcaption>
        </figure>
      </Container>
    </div>
  );
}
