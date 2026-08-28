import type { VercelRequest, VercelResponse } from "@vercel/node";
import { neon } from "@neondatabase/serverless";

const MAX_NAME_LENGTH = 200;
const MAX_ROLE_LENGTH = 200;
const MAX_QUOTE_LENGTH = 2000;

function getSql() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL environment variable is not set");
  }
  return neon(connectionString);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body ?? {});
  const { name, role, quote } = body as Record<string, unknown>;

  if (typeof name !== "string" || typeof role !== "string" || typeof quote !== "string") {
    return res.status(400).json({ error: "name, role, and quote are required strings" });
  }

  const trimmedName = name.trim();
  const trimmedRole = role.trim();
  const trimmedQuote = quote.trim();

  if (!trimmedName || !trimmedRole || !trimmedQuote) {
    return res.status(400).json({ error: "name, role, and quote cannot be empty" });
  }

  if (
    trimmedName.length > MAX_NAME_LENGTH ||
    trimmedRole.length > MAX_ROLE_LENGTH ||
    trimmedQuote.length > MAX_QUOTE_LENGTH
  ) {
    return res.status(400).json({ error: "One or more fields exceed the maximum length" });
  }

  try {
    const sql = getSql();
    await sql`
      INSERT INTO testimonial_submissions (name, role, quote)
      VALUES (${trimmedName}, ${trimmedRole}, ${trimmedQuote})
    `;
    return res.status(201).json({ success: true });
  } catch (error) {
    console.error("Failed to save testimonial submission", error);
    return res.status(500).json({ error: "Something went wrong. Please try again later." });
  }
}
