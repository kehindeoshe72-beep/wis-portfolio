# Wisdom's-hub portfolio

This is a static website. The production site is published from the `main`
branch of `wportfolio/wportfolio.github.io` with GitHub Pages.

## Production and staging

- Production: push portfolio changes to `main`.
- Staging: push changes to the `staging` branch. The workflow syncs the static
  site files to `wportfolio/portfolio-staging`, where GitHub Pages publishes
  them separately.

Create `wportfolio/wportfolio.github.io` as a public, empty repository so its
`main` branch can be pushed from this local repository. Create
`wportfolio/portfolio-staging` as a public repository with an initial commit on
`main` (for example, initialize it with a README). Enable GitHub Pages with the
GitHub Actions source in each repository's **Settings → Pages**.

For staging sync, create a fine-grained personal access token limited to the
`portfolio-staging` repository with **Contents: read and write** permission.
Add it as the `STAGING_REPO_TOKEN` Actions secret in
`wportfolio/wportfolio.github.io`.

The staging URL is `https://wportfolio.github.io/portfolio-staging/`. The
production URL is `https://wportfolio.github.io/`.

## Updating the site

Edit `index.html`, `style.css`, and `script.js`. Optional images and documents
can go in an `assets/` directory; it is included in both deployments. The
nested `projects/fintrack` directory is intentionally excluded from publishing.
