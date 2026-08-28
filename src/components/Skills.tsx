import { skillCategories } from "../data/portfolio";
import type { SkillTint } from "../types/portfolio";
import { FadeInSection } from "./FadeInSection";

const tintClasses: Record<SkillTint, string> = {
  "tint-1": "bg-tint-1 border-tint-1",
  "tint-2": "bg-tint-2 border-tint-2",
  "tint-3": "bg-tint-3 border-tint-3",
  "tint-4": "bg-tint-4 border-tint-4",
  "tint-5": "bg-tint-5 border-tint-5",
  "tint-6": "bg-tint-6 border-tint-6",
};

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <FadeInSection>
          <p className="mb-3 text-sm font-medium tracking-wide text-teal uppercase">Skills</p>
          <h2 className="mb-12 text-3xl font-semibold tracking-tight text-foreground">
            Tools &amp; technologies
          </h2>
        </FadeInSection>

        <div className="grid gap-8 sm:grid-cols-2">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <FadeInSection key={category.title}>
                <h3 className="mb-4 flex items-center gap-2.5 text-base font-semibold text-foreground">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-teal/10 text-teal">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {category.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className={`rounded-full border px-3.5 py-1.5 text-sm text-foreground ${tintClasses[category.tint]}`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </FadeInSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
