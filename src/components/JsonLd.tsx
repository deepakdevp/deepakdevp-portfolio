type JsonLdProps = {
  data: Record<string, unknown>;
};

// Structured data for search engines. The payload is built from our own content file,
// and "<" is escaped so it can never close the script element.
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD has to be inlined, and the content is ours
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
