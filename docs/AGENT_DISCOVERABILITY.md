# Agent and AI-search discoverability

This checklist separates established web fundamentals from emerging agent
conventions. It is intentionally conservative: no file or markup guarantees an
AI citation, and discoverability must not be confused with permission to train
on the publication.

## Current audit

| Surface                                       | State                                                                                                   | Decision                                                                                                                                                                                          |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Server-rendered article HTML                  | Present                                                                                                 | Keep. It is the most important machine-readable representation.                                                                                                                                   |
| `robots.txt`                                  | Allows search and user-directed crawlers, blocks named training/archive crawlers, and links the sitemap | Keep the distinction current as crawler names and policies change. `OAI-SearchBot` and ordinary search engines remain allowed; `GPTBot`, `Google-Extended`, `ClaudeBot`, and `CCBot` are blocked. |
| XML sitemap                                   | Present, including articles                                                                             | Keep and submit it to Google Search Console and Bing Webmaster Tools.                                                                                                                             |
| Canonical, Open Graph, and article metadata   | Present                                                                                                 | Keep and validate during releases.                                                                                                                                                                |
| Article, organization, and breadcrumb JSON-LD | Present                                                                                                 | Keep canonical article identity, first-party author profile URLs, publisher identity, and visible breadcrumb structure synchronized.                                                              |
| RSS/Atom feed                                 | Present at `/rss.xml`                                                                                   | Keep the feed generated from canonical Ghost metadata and advertise it in page heads.                                                                                                             |
| Generic/Markdown HTTP requests                | Fixed                                                                                                   | Generic endpoint requests contain the full sanitized body. `Accept: text/markdown` and stable `.md` article URLs return the full Ghost plaintext representation.                                  |
| `llms.txt`                                    | Present and generated                                                                                   | Keep it generated from canonical publication data so it cannot drift. It is a resource index, not permission to train models.                                                                     |
| Markdown article representation               | Present                                                                                                 | Advertised with HTML `<link>` and HTTP `Link` alternates. Keep sanitization, caching, and full-body regression tests.                                                                             |
| IndexNow                                      | Missing                                                                                                 | Implement after Bing Webmaster Tools ownership is established; notify only on publish/update/delete.                                                                                              |
| Cloudflare Markdown for Agents                | Not applicable                                                                                          | DNS is now on Namecheap, so Cloudflare's edge conversion is unavailable. A small origin implementation avoids changing DNS providers.                                                             |
| AI crawler telemetry                          | Missing                                                                                                 | Add bot-class reporting to server/CDN logs before paying for specialized “GEO” tooling. Verify crawler IPs rather than trusting user-agent strings.                                               |

## Recommended order

1. Submit and monitor the sitemap in Google Search Console and Bing Webmaster
   Tools; enable IndexNow for content changes.
2. Add bot-class reporting to server/CDN logs and measure RSS, Markdown, and
   `llms.txt` requests before expanding agent-specific tooling.
3. Keep the explicit policy distinction for training crawlers. Search access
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
