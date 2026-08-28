import { useEffect, useState } from "react";
import { FadeInSection } from "./FadeInSection";

interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
}

const AUTO_ADVANCE_MS = 6000;

export function Testimonial() {
  const [items, setItems] = useState<TestimonialItem[] | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let cancelled = false;

    fetch("/api/testimonials")
      .then((response) => {
        if (!response.ok) throw new Error("Failed to load testimonials");
        return response.json() as Promise<{ testimonials: TestimonialItem[] }>;
      })
      .then((data) => {
        if (!cancelled) setItems(data.testimonials);
      })
      .catch((error: unknown) => {
        console.error(error);
        if (!cancelled) setItems([]);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!items || items.length <= 1 || isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => {
      setActiveIndex((index) => (index + 1) % items.length);
    }, AUTO_ADVANCE_MS);

    return () => clearInterval(id);
  }, [items, isPaused]);

  if (!items || items.length === 0) {
    return null;
  }

  const active = items[activeIndex];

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
          <footer className="mt-4 text-sm text-muted-foreground">
            — {active.name}, {active.role}
          </footer>
        </blockquote>

        {items.length > 1 && (
          <div className="mt-6 flex gap-2" role="tablist" aria-label="Testimonials">
            {items.map((_, index) => (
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
