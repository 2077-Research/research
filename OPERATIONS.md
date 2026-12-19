# Production operations

This runbook describes the current 2077 Research production stack without
recording credentials, account recovery codes, or private server addresses.

## Service map

- Website: Vercel project `2077-research`, served at `research.2077.xyz`.
- Source: `2077-Research/research`; release commits live on `main`.
- Deployment: Vercel CLI from a clean checkout of the intended `main` commit. The
  project is not currently connected to automatic Git deployments.
- Content: Ghost at `cms.2077.xyz`, hosted separately from the website.
- DNS and domain registration: Namecheap.
- Search: Algolia. The browser search and protected Ghost synchronization endpoint
  remain inert until their credentials are configured.
- Analytics: cookieless Vercel Web Analytics provides aggregate visitors and page
  views without query strings or URL fragments. Google Analytics loads only after
  consent.

## Required environment variables

Configure these in Vercel for Production and Preview. Never commit their values.

- `PUBLIC_GHOST_URL`
- `PUBLIC_GHOST_KEY`
- `VITE_BASE_URL`
- `INDEXNOW_WEBHOOK_SECRET` (server only; generate a high-entropy value)
- `VITE_ALGOLIA_APP_ID` (optional)
- `VITE_ALGOLIA_SEARCH_KEY` (optional, search-only key)
- `ALGOLIA_APP_ID` (server only)
- `ALGOLIA_ADMIN_KEY` (server only)
- `ALGOLIA_INDEX_NAME` (server only; defaults to `ghost-cms-articles`)
- `ALGOLIA_WEBHOOK_SECRET` (server only; generate a high-entropy value)

Never prefix the admin key with `VITE_` or expose it to browser code. Review
Vercel environment access after personnel changes and rotate a value immediately
if it is exposed.

After adding the Algolia values, deploy once, then:

1. send an authenticated `POST` to `/api/algolia-sync?action=reindex` with
   `Authorization: Bearer <ALGOLIA_WEBHOOK_SECRET>`;
2. add Ghost webhooks for post published, post unpublished, and post deleted;
3. point them at `/api/algolia-sync` with `event` and `key` query parameters; and
4. verify a publish, edit, and unpublish against the search UI.

The endpoint never logs webhook bodies or credentials. Prefer the Authorization
header for manual calls; Ghost webhook URLs may require the query-string form.

### IndexNow

After setting `INDEXNOW_WEBHOOK_SECRET`, deploy once, then:

1. send an authenticated `POST` to `/api/indexnow?action=reindex` with
   `Authorization: Bearer <INDEXNOW_WEBHOOK_SECRET>` to submit every published article;
2. add Ghost webhooks for post published, edited, unpublished, and deleted; and
3. point them at `/api/indexnow?event=<published|edited|unpublished|deleted>&key=<INDEXNOW_WEBHOOK_SECRET>`,
   using the event that corresponds to each webhook.

The public IndexNow verification key is intentionally committed at
`/2784d19fa1c5aa1aecbae6e494ecc3fc.txt`; it is not a credential. The webhook
secret is private and must never be committed or logged. Unpublish and delete
events submit the former article URL so participating search engines can recrawl
the resulting `404`.

## Release and rollback

For content releases, complete the
[per-article publication checklist](./docs/ARTICLE_PUBLICATION_CHECKLIST.md).

1. Merge a small, reviewed commit into `main` only after `pnpm check`, `pnpm lint`,
   `pnpm test:unit`, and `pnpm build` pass.
2. Create a clean checkout of that commit, link it to the `2077-research` Vercel
   project, and run `npx vercel@latest deploy --prod --yes` from that checkout.
   Never deploy from a working tree with unrelated changes.
3. Verify `/healthcheck`, `/`, `/reports`, and at least two articles at
   `research.2077.xyz`, including a second article load in the same browser profile.
4. If production regresses, use Vercel's deployment history to promote the last
   known-good deployment. Revert the isolated commit in Git rather than rewriting
   shared history, then deploy the revert.

## Monitoring

- Vercel should monitor deployment failures and function errors.
- Add an external uptime check for `https://research.2077.xyz/healthcheck` and a
  content check for the home page. Send alerts to an owner-controlled address.
- Check Ghost separately; a healthy website shell does not prove that content is
  available.
- Review dependency and CodeQL/CI alerts weekly.

## Backups and restoration

- Ghost: create encrypted scheduled backups of the database and `content/`
  directory. Keep at least one copy outside the VPS and test restoration quarterly.
- Source: GitHub is the primary code copy; retain the frozen legacy branch/archive.
- DNS: export the Namecheap host-record configuration after changes and store it
  with the encrypted operations records.
- Vercel: record the project name, domain mapping, environment-variable names, and
  account recovery ownership. Secrets belong in a password manager, not this file.

To restore Ghost, provision a supported Ghost host, restore the database and
`content/` directory from the same backup point, configure the canonical URL and
mail settings, then validate the Content API before switching `cms.2077.xyz`.

## Rotation and incident response

Rotate Ghost, Algolia, analytics, GitHub, VPS, and Vercel credentials when a team
member leaves, a secret is exposed, or at least annually. For a suspected incident:

1. preserve relevant logs and note the timeline;
2. revoke affected credentials and sessions;
3. contain the affected service without destroying evidence;
4. restore from a known-good release or backup;
5. verify DNS, content integrity, and browser behavior; and
6. document the cause and prevention work.

Security reports go to `admin@2077.xyz`, as published in `security.txt`.
