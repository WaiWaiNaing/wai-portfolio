import { neon } from "@neondatabase/serverless";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("DATABASE_URL is not set. Run with: npm run testimonials");
  process.exit(1);
}

const sql = neon(databaseUrl);
const statusFilter = process.argv[2];

const rows = statusFilter
  ? await sql`SELECT id, name, role, quote, status, sort_order, created_at FROM testimonial_submissions WHERE status = ${statusFilter} ORDER BY sort_order ASC, created_at DESC`
  : await sql`SELECT id, name, role, quote, status, sort_order, created_at FROM testimonial_submissions ORDER BY sort_order ASC, created_at DESC`;

if (rows.length === 0) {
  console.log("No submissions found.");
  process.exit(0);
}

for (const row of rows) {
  console.log(`\n#${row.id} [${row.status}] sort_order=${row.sort_order} ${new Date(row.created_at).toLocaleString()}`);
  console.log(`  ${row.name} — ${row.role}`);
  console.log(`  "${row.quote}"`);
}
