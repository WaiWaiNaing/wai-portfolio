import { useEffect, useState } from "react";
import { testimonials } from "../data/portfolio";
import { FadeInSection } from "./FadeInSection";

const AUTO_ADVANCE_MS = 6000;

export function Testimonial() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || testimonials.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => {
      setActiveIndex((index) => (index + 1) % testimonials.length);
    }, AUTO_ADVANCE_MS);

    return () => clearInterval(id);
  }, [isPaused]);

  const active = testimonials[activeIndex];

  return (
    <section
      className="scroll-mt-24 bg-surface-teal px-6 py-24 sm:py-28"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <FadeInSection className="mx-auto max-w-3xl">
        <blockquote key={activeIndex} className="animate-fade-in border-l-4 border-teal pl-6">
          <p className="max-w-prose text-xl font-light italic leading-relaxed text-foreground sm:text-2xl">
            “{active.quote}”
          </p>
          <footer className="mt-4 text-sm text-muted-foreground">{active.author}</footer>
        </blockquote>

        {testimonials.length > 1 && (
          <div className="mt-6 flex gap-2" role="tablist" aria-label="Testimonials">
            {testimonials.map((_, index) => (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Testimonial ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  index === activeIndex ? "w-6 bg-teal" : "w-2 bg-border hover:bg-teal/50"
                }`}
              />
            ))}
          </div>
        )}
      </FadeInSection>
    </section>
  );
}
