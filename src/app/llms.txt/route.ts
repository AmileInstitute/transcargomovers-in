import { llmsTxt } from "@/lib/llms";

/**
 * /llms.txt (llmstxt.org): a curated map of the site for AI assistants and answer
 * engines: who we are, the key facts, and every page with a one-line summary.
 * Built at build time from the same content as the pages (src/lib/llms.ts).
 */
export function GET() {
  return new Response(llmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
