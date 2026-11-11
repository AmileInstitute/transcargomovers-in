import { jsonLdString } from "@/lib/schema";

/** Renders a JSON-LD <script>. Build `data` with the helpers in `@/lib/schema`. */
export default function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />;
}
