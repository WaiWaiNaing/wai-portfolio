import { TestimonialForm } from "../components/TestimonialForm";
import { personalInfo } from "../data/portfolio";

export function SubmitTestimonialPage() {
  return (
    <main className="min-h-screen px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-xl">
        <p className="mb-3 text-sm font-medium tracking-wide text-teal uppercase">
          Testimonial request
        </p>
        <h1 className="mb-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Write a testimonial for {personalInfo.name}
        </h1>
        <p className="mb-10 max-w-prose text-base leading-relaxed text-muted-foreground">
          If we've worked together, I'd really appreciate a short note about what that was like —
          it'll help show future teams what to expect. It only takes a minute, and I'll review
          before anything goes on my site.
        </p>

        <TestimonialForm />
      </div>
    </main>
  );
}
