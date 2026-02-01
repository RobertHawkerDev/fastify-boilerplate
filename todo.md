
## 5) Add CI (quick win)

A small GitHub Actions pipeline:

* install deps
* `pnpm check`
* `pnpm build`
* run tests

**Result:** no broken main branch.

## 6) Add deployment target (Docker or serverless)

If you plan to deploy:

* Dockerfile + healthcheck
* or adapt to a platform (Fly.io, Render, Railway, etc.)

**Result:** “it runs anywhere”.
 