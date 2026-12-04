---
"@mocky-balboa/react-router": major
---

Support React Router 8 alongside React Router 7. `@react-router/express` is now a peer dependency instead of a bundled dependency, so the adapter matching your React Router version is used.

**Breaking:** install `@react-router/express` in your project if it isn't already installed (npm and pnpm install peer dependencies automatically by default):

```bash
npm install --save-dev @react-router/express
```
