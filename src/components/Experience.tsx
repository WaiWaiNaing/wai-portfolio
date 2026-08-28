import { experience } from "../data/portfolio";
import { FadeInSection } from "./FadeInSection";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 bg-surface-tint px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <FadeInSection>
          <p className="mb-3 text-sm font-medium tracking-wide text-teal uppercase">Experience</p>
          <h2 className="mb-12 text-3xl font-semibold tracking-tight text-foreground">
            Recent roles
          </h2>
        </FadeInSection>

        <ol className="relative space-y-6 border-l border-border pl-8 sm:pl-10">
          {experience.map((entry) => (
            <li key={`${entry.company}-${entry.period}`} className="relative">
              <FadeInSection>
                <span
                  aria-hidden="true"
                  className="absolute -left-[calc(2rem+7px)] top-7 block h-3 w-3 rounded-full border-2 border-teal bg-background sm:-left-[calc(2.5rem+7px)]"
                />
                <article className="rounded-xl border border-border bg-card p-6 shadow-soft transition-shadow duration-200 hover:shadow-soft-lg">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      {entry.role} — {entry.company}
                      {entry.location && (
                        <span className="font-normal text-muted-foreground"> ({entry.location})</span>
                      )}
                    </h3>
                    <span className="text-sm text-muted-foreground">{entry.period}</span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {entry.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="relative max-w-prose pl-5 text-base leading-relaxed text-muted-foreground"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-[0.7em] block h-1.5 w-1.5 rounded-full bg-teal/60"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </article>
              </FadeInSection>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
