import { readFile } from "node:fs/promises";
import path from "node:path";
import decks from "@/deck/decks.json";

/**
 * Client pitch decks. Unlisted on purpose: not in the nav, sitemap or
 * robots.txt (listing them there would reveal them), and marked noindex.
 * Anyone with a URL can open it, so keep private notes out of src/deck.
 *
 * /deck          company overview
 * /deck/<slug>   one product or service
 * /deck/all      list of every deck
 */
export const dynamic = "force-static";
export const dynamicParams = false;

const DECK_DIR = path.join(process.cwd(), "src/deck");
const FONTS =
  "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400..800&family=Inter:wght@400;600&display=swap";

type Deck = (typeof decks)[number];

const read = (file: string) => readFile(path.join(DECK_DIR, file), "utf8");
const deckUrl = (deck: Deck) =>
  deck.kind === "overview" ? "/deck" : `/deck/${deck.slug}`;

export function generateStaticParams() {
  return [
    { slug: [] },
    { slug: ["all"] },
    ...decks
      .filter((deck) => deck.kind !== "overview")
      .map((deck) => ({ slug: [deck.slug] })),
  ];
}

function page(title: string, css: string, body: string) {
  // The email_off comments stop Cloudflare rewriting the address on the last slide.
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${title}</title>
<link rel="icon" href="/logo/swiftly-favicon.svg">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<style>${css}</style>
</head>
<body>
<!--email_off-->${body}<!--/email_off-->
</body>
</html>`;

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

async function listPage() {
  const group = (title: string, kind: string) => `<section>
<h2>${title}</h2>
<ul>${decks
    .filter((deck) => deck.kind === kind)
    .map(
      (deck) => `<li>
<a href="${deckUrl(deck)}"><strong>${deck.name}</strong><span>${deck.for}</span></a>
<button type="button" data-copy="${deckUrl(deck)}" aria-label="Copy link to ${deck.name}">Copy link</button>
</li>`,
    )
    .join("")}</ul>
</section>`;

  return page(
    "Swiftly PH pitch decks",
    await read("list.css"),
    `<main>
<h1>Pitch decks</h1>
${group("Overview", "overview")}
${group("Products", "product")}
${group("Services", "service")}
</main>
<script>${await read("list.js")}</script>`,
  );
}

async function deckPage(deck: Deck) {
  const [deckCss, viewerCss, viewerJs, ...slides] = await Promise.all([
    read("deck.css"),
    read("viewer.css"),
    read("viewer.js"),
    ...deck.slides.map((id) => read(`slides/${id}.html`)),
  ]);

  return page(
    `${deck.name} | Swiftly PH`,
    deckCss + viewerCss,
    `<main id="stage">${slides.join("")}</main>
<nav id="bar" aria-label="Slide controls">
<button id="prev" type="button">Back</button>
<span id="count" aria-live="polite"></span>
<button id="next" type="button">Next</button>
<button id="full" type="button">Full screen</button>
</nav>
<script>${viewerJs}</script>`,
  );
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug?: string[] }> },
) {
  const { slug = [] } = await params;
  if (slug.length === 1 && slug[0] === "all") return listPage();

  const deck =
    slug.length === 0
      ? decks.find((item) => item.kind === "overview")
      : slug.length === 1
        ? decks.find((item) => item.kind !== "overview" && item.slug === slug[0])
        : undefined;
  return deck ? deckPage(deck) : new Response("Not found", { status: 404 });
}
