# Content asset audit

Last audited: 2026-12-16

The production crawl covered 61 pages and 640 unique image requests, including lazy-loaded article media. Repository-owned images, fonts, scripts, and styles were healthy.

## Ghost export placeholders

A follow-up on 2026-12-15 found a separate rendering failure: 26 published
articles still contain Ghost's internal `__GHOST_URL__` placeholder in their
stored HTML. The referenced files can exist and return `200` while the browser
still receives an unusable URL. For example,
`starknet-unlocking-better-performance-with-cairo-native-execution` has five
affected images, and all five corresponding WebP files are present in Ghost's
production content directory.

The application now resolves these legacy placeholders through the existing
same-origin article-media proxy. This is distinct from the expired Google Docs
assets below: placeholder resolution repairs valid Ghost-owned files, whereas
the Google-hosted failures still require recovery of the original images.

A post-deployment crawl on 2026-12-16 covered 62 sitemap pages and 738 unique
rendered image URLs. Every Ghost-owned placeholder image passed after retry.
Ten external images still fail reproducibly: five in
`can-desci-save-science` and five in
`futures-of-ethereum-ii-improving-censorship-resistance`. A small number of
Ghost image requests returned transient upstream errors during the concurrent
crawl, then passed three sequential retries; they are not classified as
missing assets.

The crawl found 102 expired Google Docs image URLs across ten legacy articles. Forty-nine images were recovered from archived copies, validated as images, moved to Ghost-owned storage, and replaced by exact URL in both the Ghost HTML and Lexical content. The pre-change Ghost database and content backup is `/var/backups/ghost-2077/20261209T173404Z` on the VPS.

## Remaining external failures

| Article                                                                        | Missing images |
| ------------------------------------------------------------------------------ | -------------: |
| `futures-of-ethereum-ii-improving-censorship-resistance`                       |              5 |
| `erc-7699-erc-20-with-transfer-reference-extension`                            |              2 |
| `can-desci-save-science`                                                       |              5 |
| `a-complete-guide-to-uniswap-v4-1`                                             |             18 |
| `designing-cross-l2-interoperability-standards-the-impact-of-shared-resources` |             23 |

Total historically confirmed outstanding: 53 images. The 2026-12-16 production
re-crawl reduced the currently reproducible set to ten, but all 53 remain
externally hosted and should eventually be moved to Ghost-owned storage.

The current production HTML has been converted into a recovery worksheet at
[`MISSING_IMAGE_LOCATOR.md`](./MISSING_IMAGE_LOCATOR.md). It records all 53
remaining URLs with their article, alt text, and nearby caption/context.

The August 2025 Ghost export and its 1,067-file content archive were also inspected. The affected posts retain these images only as external Google Docs URLs. Similarly named local figures in the archive are separate images already embedded elsewhere in the same articles, so they must not be substituted for the missing assets.

## Mandatory re-audit scope

The August 2025 Ghost export contains 107 Google-hosted image placements across
11 published articles. This differs from the point-in-time production crawl
above, which observed 102 failed requests across ten articles. Every article in
this table must therefore be checked again; “recheck” does not mean that its
images are currently known to be broken or healthy.

| Article                                                                        | Google-hosted placements in export | December known outstanding |
| ------------------------------------------------------------------------------ | ---------------------------------: | -------------------------: |
| `a-complete-guide-to-uniswap-v4-1`                                             |                                 18 |                         18 |
| `how-to-make-cross-chain-tokens-fungible-again-part-ii`                        |                                  1 |                    recheck |
| `flatcoins-the-stablecoins-with-their-own-price`                               |                                  5 |                    recheck |
| `can-desci-save-science`                                                       |                                 24 |                          5 |
| `futures-of-ethereum-ii-improving-censorship-resistance`                       |                                  5 |                          5 |
| `futures-of-ethereum-i-from-beacon-chain-to-beam-chain`                        |                                 10 |                    recheck |
| `the-hitchhikers-guide-to-dark-pools-in-defi-part-three`                       |                                  5 |                    recheck |
| `spectra-finance-moving-toward-a-more-robust-defi-and-ird-ecosystem`           |                                  3 |                    recheck |
| `designing-cross-l2-interoperability-standards-the-impact-of-shared-resources` |                                 23 |                         23 |
| `erc-7699-erc-20-with-transfer-reference-extension`                            |                                  5 |                          2 |
| `csusdl-supercharging-treasury-management-with-yield-bearing-stablecoins`      |                                  8 |                    recheck |

Do not delete or guess replacements. Recover them from an author/source archive, verify that each image belongs at the corresponding position, upload it to Ghost-owned storage, and replace only the exact expired URL. Re-run the production asset crawl after each recovery batch.
