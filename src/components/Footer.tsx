import { personalInfo } from "../data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface-tint px-6 py-10">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-3 text-sm text-muted-foreground sm:flex-row">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-teal/40 bg-teal/10 text-[0.7rem] font-semibold tracking-[0.08em] text-teal"
          >
            {personalInfo.initials}
          </span>
          <p>
            © {year} {personalInfo.name}. All rights reserved.
          </p>
        </div>
        <p>Built with care in Bangkok, Thailand.</p>
      </div>
    </footer>
  );
}
