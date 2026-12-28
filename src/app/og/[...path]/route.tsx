import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { baseURL, person } from "@/resources";
import { shareCards } from "@/utils/share";

// Share images, 1200 by 630. Every one is drawn while the site builds and served as a
// file: nothing is fetched or rendered when a link is shared, and no address can make the
// site draw a card with someone else's text on it. The fonts are the files in
// `assets/fonts`; for a character they lack (Japanese, emoji) `next/og` downloads a
// fallback during the build.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return shareCards().map((card) => ({ path: card.path }));
}

// The light theme's colours (styles/globals.scss).
const paper = "#f6f3ec";
const ink = "#1a1814";
const ink2 = "#57524a";
const rule = "rgba(26, 24, 20, 0.24)";
const accent = "#b0371f";
const accentInk = "#fbf9f4";

const font = (file: string) => readFile(join(process.cwd(), "src", "assets", "fonts", file));

// Long titles are set smaller, so every title fits in three lines.
function titleSize(length: number) {
  if (length <= 26) return 112;
  if (length <= 44) return 96;
  if (length <= 64) return 80;
  if (length <= 88) return 68;
  return 58;
}

// The title, word by word, so that part of it can be set in italics and still wrap.
function Title({ text, emphasis }: { text: string; emphasis?: string }) {
  const start = emphasis ? text.indexOf(emphasis) : -1;
  if (!emphasis || start === -1) return <span style={{ textWrap: "balance" }}>{text}</span>;

  const end = start + emphasis.length;

  // A word is cut where the italic phrase starts or ends inside it, so punctuation that
  // touches the phrase stays on its word instead of wrapping or standing apart.
  const words = [...text.matchAll(/\S+/g)].map((match) => {
    const from = match.index;
    const to = from + match[0].length;
    const cuts = [from, ...[start, end].filter((at) => at > from && at < to), to];
    return cuts.slice(0, -1).map((at, index) => ({
      text: text.slice(at, cuts[index + 1]),
      marked: at >= start && at < end,
    }));
  });

  return (
    <span style={{ display: "flex", flexWrap: "wrap", columnGap: "0.24em" }}>
      {words.map((pieces, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: a fixed list drawn once
        <span key={index} style={{ display: "flex" }}>
          {pieces.map((piece, at) => (
            <span
              // biome-ignore lint/suspicious/noArrayIndexKey: a fixed list drawn once
              key={at}
              style={piece.marked ? { fontStyle: "italic", color: accent } : undefined}
            >
              {piece.text}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  const card = shareCards().find((entry) => entry.path.join("/") === path.join("/"));
  if (!card) return new Response("Not found", { status: 404 });

  const [serif, serifItalic, mono] = await Promise.all([
    font("InstrumentSerif-Regular.ttf"),
    font("InstrumentSerif-Italic.ttf"),
    font("GeistMono-Regular.ttf"),
  ]);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "64px 72px 56px",
        background: paper,
        color: ink,
        fontFamily: "Geist Mono",
        fontSize: 24,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 84,
            height: 84,
            borderRadius: 21,
            background: accent,
            transform: "rotate(-4deg)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 16,
              border: "3px solid rgba(251, 249, 244, 0.55)",
              color: accentInk,
              fontFamily: "Instrument Serif",
              fontSize: 46,
              letterSpacing: "-0.02em",
            }}
          >
            DP
          </div>
        </div>
        <span style={{ color: ink2 }}>{new URL(baseURL).host.replace(/^www\./, "")}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <span style={{ color: accent }}>{card.kicker}</span>
        <div
          style={{
            display: "flex",
            maxWidth: 1056,
            fontFamily: "Instrument Serif",
            fontSize: titleSize(card.title.length),
            lineHeight: 1.04,
            letterSpacing: "-0.02em",
          }}
        >
          <Title text={card.title} emphasis={card.emphasis} />
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          paddingTop: 24,
          borderTop: `1px solid ${rule}`,
          color: ink2,
        }}
      >
        <span style={{ color: ink }}>{person.name}</span>
        <span>
          {person.role}, {person.location}
        </span>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Instrument Serif", data: serif, style: "normal", weight: 400 },
        { name: "Instrument Serif", data: serifItalic, style: "italic", weight: 400 },
        { name: "Geist Mono", data: mono, style: "normal", weight: 400 },
      ],
    },
  );
}
