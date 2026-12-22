# Sievestone website

A static, single-page site: plain HTML, CSS and JavaScript with no build step.

```
index.html        page content, including the terms / privacy / cookies texts
css/main.css      all styles (desktop first, breakpoints at 1920, 1600, 1366, 1023 and 767 px)
js/main.js        menu, About tabs, portfolio carousel, legal dialog, analytics consent
assets/img/       logo, photos, hero video
assets/fonts/     Outfit font (SIL Open Font License), self-hosted
```

## Preview locally

```
python -m http.server 8765
```

Then open http://localhost:8765.

## Publish on GitHub Pages

1. Create a repository on GitHub and push these files to the `main` branch.
2. In the repository: Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The site appears at `https://<account>.github.io/<repository>/` after a minute or two.

All paths are relative, so the site works both at that address and on a custom domain.

### Custom domain (for example www.sievestone.com)

1. Settings > Pages > Custom domain: enter the domain. GitHub adds a `CNAME` file to the repository.
2. At the DNS provider, add a `CNAME` record for `www` pointing to `<account>.github.io`.
   For the bare domain, add `A` records to GitHub's Pages addresses (listed in GitHub's Pages documentation).
3. Tick "Enforce HTTPS" once the certificate has been issued.

## Google Analytics

Open `js/main.js` and set `GA_MEASUREMENT_ID` to your GA4 ID. While it is empty, nothing is
loaded and no cookie banner is shown. Once set, visitors get an Accept / Decline banner and
analytics load only after Accept.

## Editing content

All text lives in `index.html`. The three legal texts are in the `<template>` blocks near the bottom.
