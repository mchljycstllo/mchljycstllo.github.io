import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { publicResume } from "@/content/portfolio";

export const dynamic = "force-static";

export async function GET() {
  if (!publicResume) return new Response(null, { status: 404 });

  const pdf = await readFile(
    join(process.cwd(), "assets", "resume", publicResume.filename),
  );
  return new Response(new Uint8Array(pdf), {
    headers: { "Content-Type": "application/pdf" },
  });
}
