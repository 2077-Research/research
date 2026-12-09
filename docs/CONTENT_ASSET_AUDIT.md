# Content asset audit

Last audited: 2026-12-09

The production crawl covered 61 pages and 640 unique image requests, including lazy-loaded article media. Repository-owned images, fonts, scripts, and styles were healthy.

The crawl found 102 expired Google Docs image URLs across ten legacy articles. Forty-nine images were recovered from archived copies, validated as images, moved to Ghost-owned storage, and replaced by exact URL in both the Ghost HTML and Lexical content. The pre-change Ghost database and content backup is `/var/backups/ghost-2077/20261209T173404Z` on the VPS.

## Remaining external failures

| Article                                                                        | Missing images |
| ------------------------------------------------------------------------------ | -------------: |
| `futures-of-ethereum-ii-improving-censorship-resistance`                       |              5 |
| `erc-7699-erc-20-with-transfer-reference-extension`                            |              2 |
| `can-desci-save-science`                                                       |              5 |
| `a-complete-guide-to-uniswap-v4-1`                                             |             18 |
| `designing-cross-l2-interoperability-standards-the-impact-of-shared-resources` |             23 |

Total outstanding: 53 images.

The August 2025 Ghost export and its 1,067-file content archive were also inspected. The affected posts retain these images only as external Google Docs URLs. Similarly named local figures in the archive are separate images already embedded elsewhere in the same articles, so they must not be substituted for the missing assets.

Do not delete or guess replacements. Recover them from an author/source archive, verify that each image belongs at the corresponding position, upload it to Ghost-owned storage, and replace only the exact expired URL. Re-run the production asset crawl after each recovery batch.
