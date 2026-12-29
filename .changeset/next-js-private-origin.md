---
"@mocky-balboa/next-js": patch
---

Set Next.js private self-request origin from the configured hostname, port, and protocol. This prevents custom Next.js servers from falling back to incorrect defaults and avoids HTTPS redirect failures behind proxies.
