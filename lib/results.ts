/** One result a client got, in one language. The copy lives in `messages/*.ts`. */
export type ClientResult = {
  /**
   * `true` only when value, before and after are measured and the client agreed
   * to publish them. Estimates stay `false` and are never rendered.
   */
  confirmed: boolean;
  value: string;
  label: string;
  before: string;
  after: string;
  /** „So haben wir gerechnet“: what was measured, when, with how many people. */
  method: string;
};

export const confirmedResults = (results: ClientResult[]) => results.filter((result) => result.confirmed);
