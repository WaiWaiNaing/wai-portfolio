import { contactInfo } from "../data/portfolio";
import { FadeInSection } from "./FadeInSection";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <FadeInSection>
          <p className="mb-3 text-sm font-medium tracking-wide text-teal uppercase">Contact</p>
          <h2 className="mb-12 text-3xl font-semibold tracking-tight text-foreground">
            Get in touch
          </h2>
        </FadeInSection>

        <FadeInSection>
          <dl className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-5 shadow-soft transition-shadow duration-200 hover:shadow-soft-lg">
              <dt className="mb-1 text-sm font-medium text-muted-foreground">Email</dt>
              <dd>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="break-words text-base font-medium text-foreground transition-colors hover:text-teal"
                >
                  {contactInfo.email}
                </a>
              </dd>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 shadow-soft transition-shadow duration-200 hover:shadow-soft-lg">
              <dt className="mb-1 text-sm font-medium text-muted-foreground">Phone</dt>
              <dd>
                <a
                  href={`tel:${contactInfo.phoneHref}`}
                  className="break-words text-base font-medium text-foreground transition-colors hover:text-teal"
                >
                  {contactInfo.phone}
                </a>
              </dd>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 shadow-soft transition-shadow duration-200 hover:shadow-soft-lg">
              <dt className="mb-1 text-sm font-medium text-muted-foreground">LinkedIn</dt>
              <dd>
                <a
                  href={contactInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-words text-base font-medium text-foreground transition-colors hover:text-teal"
                >
                  {contactInfo.linkedinLabel}
                </a>
              </dd>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 shadow-soft transition-shadow duration-200 hover:shadow-soft-lg">
              <dt className="mb-1 text-sm font-medium text-muted-foreground">GitHub</dt>
              <dd>
                <a
                  href={contactInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-words text-base font-medium text-foreground transition-colors hover:text-teal"
                >
                  {contactInfo.githubLabel}
                </a>
              </dd>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 shadow-soft">
              <dt className="mb-1 text-sm font-medium text-muted-foreground">Location</dt>
              <dd className="text-base font-medium text-foreground">{contactInfo.location}</dd>
            </div>
          </dl>
        </FadeInSection>
      </div>
    </section>
  );
}
