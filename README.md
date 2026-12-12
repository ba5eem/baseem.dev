# baseem.dev

Personal site of Baseem Missaghi: resume, projects and the nerd spot. Twin of [cyclebyte.dev](https://cyclebyte.dev).

- `site/` is the whole site: plain HTML, no build step. Each page carries its own CSS and JS.
- `site/img/` holds screenshots of the live Cyclebyte projects.
- Every push to `main` deploys to GitHub Pages (`.github/workflows/pages.yml`). Custom domain is set by `site/CNAME`.

Preview locally:

```bash
npx serve site
```
