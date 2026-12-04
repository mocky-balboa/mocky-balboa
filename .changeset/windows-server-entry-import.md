---
"@mocky-balboa/cli-utils": patch
---

Fix the framework CLIs crashing on Windows with `ERR_UNSUPPORTED_ESM_URL_SCHEME` when loading the server build. The server entry is now imported via a `file://` URL, and the CommonJS build keeps the native dynamic `import()` instead of compiling it to `require()`.
