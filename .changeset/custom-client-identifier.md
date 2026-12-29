---
"@mocky-balboa/client": minor
"@mocky-balboa/playwright": minor
"@mocky-balboa/cypress": minor
---

Add a `clientIdentifier` connection option to replace the random UUID used to identify each client, for example to correlate server logs and traces with the test that made the request. With `@mocky-balboa/playwright`'s `extendTest` the function receives Playwright's `TestInfo`. The identifier must be unique across concurrently running tests and only contain printable ASCII characters.
