import { faqs } from "@/content/portfolio";

/**
 * Native <details> rather than a scripted accordion: keyboard behaviour,
 * screen-reader semantics and open-by-default printing all come free, and it
 * works before any JavaScript loads.
 */
export function Faq() {
  return (
    <section id="faq" data-act="light" className="u-light pb-(--space-act)">
      <div className="u-shell">
        <div className="grid gap-(--space-block) lg:grid-cols-[1fr_3fr]">
          <h2
            className="u-heading text-(length:--text-h2) text-soot"
            data-reveal
          >
            Asked often.
          </h2>

          <ul className="border-t border-rule-light">
            {faqs.map((faq) => (
              <li key={faq.q} className="border-b border-rule-light" data-reveal>
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-(length:--text-h4) text-soot marker:hidden">
                    {faq.q}
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-soot-faint transition-transform duration-(--dur-base) ease-(--ease-standard) group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="u-measure pb-6 text-(length:--text-lead) text-soot-muted">
                    {faq.a}
                  </p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
