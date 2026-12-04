# 2077 Research Website

## Prerequisites

- Node.js 22
- pnpm 10

## Development

```sh
pnpm i         # Install dependencies
pnpm dev       # Start development server
pnpm build     # Build for production
```

Copy `.env.example` to `.env` and supply the public Ghost Content API URL and key.
Algolia search credentials are optional and must be search-only credentials.

## Verification

```sh
pnpm check
pnpm lint
pnpm test:unit
pnpm build
PLAYWRIGHT_BASE_URL=https://research.2077.xyz pnpm test:integration
```

See [OPERATIONS.md](./OPERATIONS.md) for deployment, rollback, monitoring, backup,
restoration, and secret-rotation procedures.
