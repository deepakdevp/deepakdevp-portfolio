import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { ComponentProps } from "react";
import rehypePrettyCode, {
  type Options as PrettyCodeOptions,
  type Theme as PrettyCodeTheme,
} from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
import { createCssVariablesTheme } from "shiki";
import { publicImageSize } from "@/utils/image";
import { createSlugger } from "@/utils/toc";
import { CopyButton } from "./CopyButton";

// Syntax colours come from CSS variables (see prose.scss), so code follows the theme.
const codeTheme = createCssVariablesTheme({
  name: "site",
  variablePrefix: "--shiki-",
  variableDefaults: {},
  fontStyle: true,
});

const prettyCodeOptions: PrettyCodeOptions = {
  // Shiki accepts the registration it just made; the plugin's own type is narrower.
  theme: codeTheme as PrettyCodeTheme,
  keepBackground: false,
  bypassInlineCode: true,
  defaultLang: { block: "plaintext" },
};

type HastNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

function textOf(node: HastNode): string {
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(textOf).join("");
}

// Gives every heading an id for deep links, and renders a body-level "# heading" as an h2:
// the page title is the only h1. Ids must match `extractToc` in utils/toc.ts.
function rehypeHeadings() {
  return (tree: HastNode) => {
    const slug = createSlugger();
    const isHeading = (node: HastNode) =>
      node.type === "element" && /^h[1-4]$/.test(node.tagName ?? "");

    const mark = (node: HastNode) => {
      // A heading that arrives with an id keeps it: the footnotes heading that remark-gfm
      // adds is referenced by its own.
      if (!node.properties?.id) node.properties = { ...node.properties, id: slug(textOf(node)) };
      if (node.tagName === "h1") node.tagName = "h2";
    };

    // Top-level headings first, in document order: those are the ones `extractToc` reads
    // from the source. Headings inside a quote or a list follow, so they cannot take an id
    // that the contents list expects a section to have.
    const sections = (tree.children ?? []).filter(isHeading);
    sections.forEach(mark);

    const visit = (node: HastNode) => {
      if (isHeading(node) && !sections.includes(node)) mark(node);
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}

function MdxLink({ href = "", children, ...props }: Omit<ComponentProps<"a">, "ref">) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }

  if (href.startsWith("#") || href.startsWith("mailto:")) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

function MdxImage({ src, alt = "" }: ComponentProps<"img">) {
  if (typeof src !== "string" || !src) return null;

  const size = publicImageSize(src);
  if (!size) {
    return (
      <span className="prose-image">
        {/* biome-ignore lint/performance/noImgElement: remote images have no known size for next/image */}
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </span>
    );
  }

  return (
    <span className="prose-image" data-tall={size.height > size.width * 1.3 ? "" : undefined}>
      <Image
        src={src}
        alt={alt}
        width={size.width}
        height={size.height}
        sizes="(max-width: 760px) 100vw, 680px"
      />
    </span>
  );
}

function CodeBlock({ children, ...props }: ComponentProps<"pre"> & { "data-language"?: string }) {
  const language = props["data-language"];

  return (
    <div className="code-frame">
      <div className="code-bar">
        <span>{language && language !== "plaintext" ? language : "text"}</span>
        <CopyButton />
      </div>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: long lines scroll sideways, so keyboard users need to focus the block */}
      <pre {...props} tabIndex={0}>
        {children}
      </pre>
    </div>
  );
}

function Table(props: ComponentProps<"table">) {
  return (
    // biome-ignore lint/a11y/noNoninteractiveTabindex: wide tables scroll sideways, so keyboard users need to focus the box
    // biome-ignore lint/a11y/useSemanticElements: a focusable scroll box needs a role and a name; a fieldset is for form controls
    <div className="table-frame" tabIndex={0} role="group" aria-label="Table">
      <table {...props} />
    </div>
  );
}

const components = {
  a: MdxLink,
  img: MdxImage,
  pre: CodeBlock,
  table: Table,
};

export function CustomMDX({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      components={components}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [rehypeHeadings, [rehypePrettyCode, prettyCodeOptions]],
        },
      }}
    />
  );
}
