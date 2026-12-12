# SEO and agent-discovery runbook

Canonical domain: `https://josuegodeme.com` (apex, no www). Hosted on Vercel.
Decided 2026-09-10.

## How it works

`lib/site.ts` is the route table: one row per page with title, description,
and indexing flags. It drives page head tags, `app/sitemap.ts`,
`app/robots.ts`, the `llms.txt` index, and the markdown-twin links. Adding a
page means adding one row there, plus a rewrite in `next.config.ts` if the
page needs a `.md` twin.

`lib/agent.ts` builds the agent-readable content from the same modules that
render the HTML, so the markdown copies can never drift out of date.

## Languages

The site has three languages. Each one has its own URLs, and the server
renders each page in its language, so search engines and link previews read
French and Chinese text directly.

| Language | Home | Other pages |
|----------|------|-------------|
| English  | `/`  | `/research` |
| French   | `/fr` | `/fr/research` |
| Chinese  | `/zh` | `/zh/research` |

Every page lives under `app/[lang]/` and is built once per language. The
proxy (`proxy.ts`) maps public URLs onto that folder:

```mermaid
flowchart TD
  req["Request"] --> file{"Path has a file extension?<br/>(llms.txt, sitemap.xml, .md, .pdf)"}
  file -- yes --> serve["Served as is"]
  file -- no --> q{"?lang= in the URL?"}
  q -- yes --> r1["307 to the localized URL,<br/>remember the language in a cookie"]
  q -- no --> en{"Starts with /en?"}
  en -- yes --> r2["307 to the bare URL"]
  en -- no --> pre{"Starts with /fr or /zh?"}
  pre -- yes --> page["Render that language,<br/>remember it in a cookie"]
  pre -- no --> c{"Cookie says fr or zh?"}
  c -- yes --> r3["307 to /fr/... or /zh/..."]
  c -- no --> rw["Rewrite to /en/... (English)"]
```

Search engines send no cookies, so they always get English at bare URLs and
find the other two languages through the `hreflang` links.

- `lib/i18n/locale.ts` holds the language list, the URL helpers, and
  `TRANSLATED_PATHS`, the pages whose body text is translated. Only those
  pages get `hreflang` links and appear three times in the sitemap. The
  other pages (project write-ups, essays) exist under `/fr` and `/zh` so the
  navigation stays in the reader's language, but their canonical URL is the
  English one.
- `components/language/LocaleLink.tsx` replaces `next/link` everywhere: an
  internal link on a French page points at the French URL.
- The language switcher sets the cookie and moves to the same page in the
  new language without reloading.
- Old shareable links such as `/?lang=zh` redirect to `/zh`.

## Search Console (Google)

1. Add a URL-prefix property for `https://josuegodeme.com` — the bare
   domain, never a subpath, and never the sitemap URL.
2. Verify with the HTML file method: drop the file Google gives you into
   `public/`, deploy, and confirm it loads at the site root.
3. In the Sitemaps box, type `sitemap.xml` only — no leading slash, no
   trailing slash, no full URL.
4. Use URL Inspection on `/` and confirm the rendered HTML contains the hero
   text, not an empty page.

## Bing Webmaster Tools

1. Add the site as `https://josuegodeme.com`.
2. Verify with `BingSiteAuth.xml` in `public/`, deployed to the root.
3. Submit the same sitemap: `sitemap.xml`.

## Canonical host

Serve everything from the apex domain. In the Vercel dashboard, set
`josuegodeme.com` as the primary domain and redirect `www` to the apex and
`http` to `https` there. Never let the `*.vercel.app` address get indexed
alongside the real domain.

## Common mistakes (learned from the playbook)

- Do not submit `sitemap.xml/` with a trailing slash: it is a file, and the
  slashed version is a 404.
- Do not list `.md` or `.txt` URLs in the sitemap: it holds HTML pages only.
- A verification file added locally but never deployed fails verification on
  both Google and Bing.
- `NEXT_PUBLIC_SITE_URL` must be the production origin. The production build
  fails on purpose if it ever points at localhost.

## IndexNow (optional)

Generates faster indexing on Bing and ChatGPT search. Create a stable key,
serve it at `https://josuegodeme.com/{key}.txt`, and POST the URL list to
`https://api.indexnow.org/indexnow` on each deploy.

## Smoke tests

Replace nothing: these already use the real domain.

```bash
# AI crawlers see content, not an empty shell (the bio is in the HTML)
curl -sA 'GPTBot' https://josuegodeme.com/ | grep -c 'grew up in'
curl -s https://josuegodeme.com/fr | grep -c 'ai grandi au'
curl -s https://josuegodeme.com/zh | grep -c '达特茅斯毕业生'

# hreflang links on the home page
curl -s https://josuegodeme.com/ | grep -o 'hrefLang="[^"]*"'

# Old ?lang= links redirect to the language URL
curl -so /dev/null -w '%{http_code} %{redirect_url}\n' 'https://josuegodeme.com/?lang=fr'

# Sitemap: 200 and application/xml (no trailing slash)
curl -sI https://josuegodeme.com/sitemap.xml | grep -i content-type
curl -s https://josuegodeme.com/sitemap.xml | head -5

# Robots names AI crawlers and points at the sitemap
curl -s https://josuegodeme.com/robots.txt

# Agent files
curl -s https://josuegodeme.com/llms.txt | head -10
curl -sI https://josuegodeme.com/research.md | grep -i content-type

# Real 404, not a soft-404 home page
curl -so /dev/null -w '%{http_code}\n' https://josuegodeme.com/this-does-not-exist
```

## Build checklist

- [ ] `next build` passes (fails on localhost site URL in production)
- [ ] `/robots.txt` names AI crawlers and the sitemap
- [ ] `/sitemap.xml` holds HTML URLs only, no `.md` or `.txt`
- [ ] `/llms.txt`, `/llms-full.txt`, and one `.md` twin per page resolve
- [ ] Share image renders at `/opengraph-image`
- [ ] Unknown URL returns the 404 page with a 404 status
- [ ] `/`, `/fr` and `/zh` each hold their own bio text in the HTML
- [ ] Home pages carry `hreflang` links for en, fr, zh-Hans and x-default
