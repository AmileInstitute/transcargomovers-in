import { llmsFullTxt } from "@/lib/llms";

/**
 * /llms-full.txt: the full text of every page as Markdown in one file, so an AI
 * assistant can load the whole site in a single request. Built at build time from the
 * same content as the pages (src/lib/llms.ts).
 *
 * `noindex`: the file repeats every page word for word, and a search engine should rank
 * the pages themselves, not this copy. AI tools fetch it directly, so they still read it.
 */
export function GET() {
  return new Response(llmsFullTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}
