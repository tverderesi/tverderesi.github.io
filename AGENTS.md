# GitHub Pages agent guide

- This repository is the old portfolio URL redirect and serves existing static assets on GitHub Pages. Keep the redirect, existing public paths and Pages behavior; the current portfolio content belongs in the separate `personal-blog` repository.
- No dependency install or build for the current redirect. Run `node --test` on Node 24 as in [.github/workflows/ci.yml](.github/workflows/ci.yml). For routing changes, serve locally and verify redirect behavior and retained links before proposing publication changes.
- Keep implementation guidance scoped to the static site. Do not repoint domains, update Pages deployment settings or duplicate the blog or compiler source as part of docs edits.
