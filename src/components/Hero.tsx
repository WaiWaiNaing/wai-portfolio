import profileImage from "../img/profile.jpg";
import { personalInfo } from "../data/portfolio";
import { FadeInSection } from "./FadeInSection";

export function Hero() {
  return (
    <section id="home" className="scroll-mt-24 px-6 py-24 sm:py-28">
      <FadeInSection className="mx-auto max-w-5xl">
        <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16">
          <div>
            <p className="mb-3 text-sm font-medium tracking-wide text-teal uppercase">
              {personalInfo.title}
            </p>
            <h1 className="mb-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {personalInfo.name}
            </h1>
            <p className="mb-6 text-base text-muted-foreground">{personalInfo.location}</p>
            <p className="max-w-prose text-lg leading-relaxed text-foreground">
              {personalInfo.summary}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={personalInfo.resumeUrl}
                download="WaiWaiNaing_Resume.pdf"
                className="inline-flex items-center justify-center rounded-md border border-teal/40 bg-background px-5 py-2.5 text-sm font-medium text-teal transition-colors hover:bg-teal/10"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-md bg-teal px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft-lg hover:brightness-110"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="order-first flex justify-center md:order-none">
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -inset-4 rounded-full border border-teal/20"
              />
              <div className="h-44 w-44 overflow-hidden rounded-full sm:h-70 sm:w-70">
                <img
                  src={profileImage}
                  alt="Portrait of Wai Wai Naing"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </FadeInSection>
    </section>
  );
}
