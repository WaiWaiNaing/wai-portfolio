import { type FormEvent, useState } from "react";

type SubmitState = "idle" | "submitting" | "success" | "error";

const MAX_QUOTE_LENGTH = 2000;

export function TestimonialForm() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [quote, setQuote] = useState("");
  const [state, setState] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setState("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, role, quote }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Something went wrong. Please try again later.");
      }

      setState("success");
      setName("");
      setRole("");
      setQuote("");
    } catch (error) {
      setState("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong.");
    }
  };

  if (state === "success") {
    return (
      <div className="rounded-xl border border-border bg-card p-6 text-center shadow-soft">
        <p className="text-lg font-semibold text-foreground">Thank you!</p>
        <p className="mt-2 text-muted-foreground">
          Your testimonial has been submitted and will appear on the site after review.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
          Your name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          maxLength={200}
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-foreground outline-none transition-colors focus:border-teal"
        />
      </div>

      <div>
        <label htmlFor="role" className="mb-2 block text-sm font-medium text-foreground">
          Your role and company
        </label>
        <input
          id="role"
          name="role"
          type="text"
          required
          maxLength={200}
          placeholder="e.g. Engineering Manager, Laconic Co., Ltd."
          value={role}
          onChange={(event) => setRole(event.target.value)}
          className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-foreground outline-none transition-colors focus:border-teal"
        />
      </div>

      <div>
        <label htmlFor="quote" className="mb-2 block text-sm font-medium text-foreground">
          Your testimonial
        </label>
        <textarea
          id="quote"
          name="quote"
          required
          rows={5}
          maxLength={MAX_QUOTE_LENGTH}
          value={quote}
          onChange={(event) => setQuote(event.target.value)}
          className="w-full resize-y rounded-md border border-border bg-background px-3.5 py-2.5 text-foreground outline-none transition-colors focus:border-teal"
        />
        <p className="mt-1 text-right text-xs text-muted-foreground">
          {quote.length}/{MAX_QUOTE_LENGTH}
        </p>
      </div>

      {state === "error" && (
        <p role="alert" className="text-sm text-red-600">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={state === "submitting"}
        className="inline-flex items-center justify-center rounded-md bg-teal px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft-lg hover:brightness-110 disabled:pointer-events-none disabled:opacity-60"
      >
        {state === "submitting" ? "Submitting…" : "Submit testimonial"}
      </button>
    </form>
  );
}
