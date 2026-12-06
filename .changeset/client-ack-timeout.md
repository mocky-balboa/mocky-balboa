---
"@mocky-balboa/client": minor
---

Add an `ackTimeout` connection option to configure how long the client waits for the server to acknowledge each mocked response. It defaults to 2000ms, the previously hardcoded value. Pass it with the other connection options, for example `createClient(context, { ackTimeout: 10000 })` with Playwright, `extendTest(test, { ackTimeout: 10000 })`, or `cy.mockySetConnectionOptions({ ackTimeout: 10000 })` with Cypress.
