# Agent and AI-search discoverability

This checklist separates established web fundamentals from emerging agent
conventions. It is intentionally conservative: no file or markup guarantees an
AI citation, and discoverability must not be confused with permission to train
on the publication.

## Current audit

| Surface                                     | State                                                                                                   | Decision                                                                                                                                                                                          |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Server-rendered article HTML                | Present                                                                                                 | Keep. It is the most important machine-readable representation.                                                                                                                                   |
| `robots.txt`                                | Allows search and user-directed crawlers, blocks named training/archive crawlers, and links the sitemap | Keep the distinction current as crawler names and policies change. `OAI-SearchBot` and ordinary search engines remain allowed; `GPTBot`, `Google-Extended`, `ClaudeBot`, and `CCBot` are blocked. |
| XML sitemap                                 | Present, including articles                                                                             | Keep and submit it to Google Search Console and Bing Webmaster Tools.                                                                                                                             |
| Canonical, Open Graph, and article metadata | Present                                                                                                 | Keep and validate during releases.                                                                                                                                                                |
| `Article` JSON-LD                           | Present                                                                                                 | Keep. Add stable author profile URLs and organization identity when those records are ready.                                                                                                      |
| RSS/Atom feed                               | Missing                                                                                                 | Implement. It is mature, useful outside AI systems, and gives agents/readers a clean update stream.                                                                                               |
| Generic/Markdown HTTP requests              | Problematic                                                                                             | Fix first. The article endpoint currently returns only title/summary metadata for `Accept: text/markdown` and generic `*/*` requests, rather than the article body.                               |
| `llms.txt`                                  | Missing                                                                                                 | Pilot after fixing content negotiation. It is a community proposal, not a ranking signal or standards-body specification. Generate it from canonical publication data so it cannot drift.         |
| Markdown article representation             | Missing                                                                                                 | Implement as an alternate representation (`Accept: text/markdown` and/or a stable `.md` URL) only after sanitization and caching tests. Advertise it with an HTTP `Link` header.                  |
| IndexNow                                    | Missing                                                                                                 | Implement after Bing Webmaster Tools ownership is established; notify only on publish/update/delete.                                                                                              |
| Cloudflare Markdown for Agents              | Not applicable                                                                                          | DNS is now on Namecheap, so Cloudflare's edge conversion is unavailable. A small origin implementation avoids changing DNS providers.                                                             |
| AI crawler telemetry                        | Missing                                                                                                 | Add bot-class reporting to server/CDN logs before paying for specialized “GEO” tooling. Verify crawler IPs rather than trusting user-agent strings.                                               |

## Recommended order

1. Remove the metadata-only content-negotiation trap so every legitimate crawler
   can retrieve the full article.
2. Add and advertise an RSS feed.
3. Add `Organization`, author profile, and breadcrumb structured data where the
   visible page supports it.
4. Submit and monitor the sitemap in Google Search Console and Bing Webmaster
   Tools; enable IndexNow for content changes.
5. Add generated Markdown article representations and a generated `/llms.txt` as
   a low-cost experiment. Measure requests before expanding it.
6. Make a separate explicit policy decision for training crawlers. Search access
   (`OAI-SearchBot`, Googlebot, Bingbot) and model-training access (`GPTBot`,
   `Google-Extended`, and equivalents) are not the same product decision.

## Evidence used for the decisions

- [Google's generative-AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
  says normal search fundamentals remain the basis for eligibility; special AI
  files are not required.
- [OpenAI's crawler documentation](https://developers.openai.com/api/docs/bots)
  distinguishes `OAI-SearchBot` from `GPTBot`, allowing search visibility and
  training permissions to be considered separately.
- [Bing's IndexNow documentation](https://www.bing.com/webmasters/help/indexnow-0z209wby)
  describes change notification, while explicitly not guaranteeing indexing.
- [Cloudflare's Markdown for Agents documentation](https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/)
  documents `Accept: text/markdown` content negotiation as an emerging delivery
  mechanism.
- [`llms.txt`](https://llmstxt.org/) is an emerging community proposal. Treat it
  as a resource map for compatible clients, not as access control or an SEO
  guarantee.
