# Ghost edge configuration

These files record the production nginx policy for the Ghost origin:

- `default-reject.conf` rejects unknown HTTP hosts and TLS handshakes so a
  foreign DNS record cannot expose Ghost under another domain.
- `ghost-indexing.conf` marks Ghost-rendered pages as non-indexable while
  leaving `/content/` media and `/ghost/api/` responses untouched.
- `ghost.2077.xyz.conf` proxies the known Ghost hostname and applies that
  indexing policy.

Install them as `/etc/nginx/sites-available/default`,
`/etc/nginx/conf.d/ghost-indexing.conf`, and
`/etc/nginx/sites-available/ghost.2077.xyz.conf`. Always run `nginx -t` before
reloading nginx and retain the previous configuration under `/var/backups`.
