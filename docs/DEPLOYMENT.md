# Deploy StudentHub

The public site is [stackiid.github.io/studenthub/](https://stackiid.github.io/studenthub/). GitHub Pages serves the static output of the Vite build. The dashboard uses a single document, so each section shares the same canonical address.

## Build locally

Use the Node.js requirements in [Run locally](../README.md#run-locally). From the project root, run the same installation, source lint and build steps as the Pages workflow, then start a local preview.

```bash
npm ci
npx oxlint src
npm run build
npm run preview
```

Open the URL printed by Vite. Verify that the roster appears and that selecting a profile renders the charts. Serve the build over HTTP. Opening the HTML directly from disk can prevent JavaScript modules from loading.

## Publish with GitHub Actions

1. In the repository, open **Settings > Pages** and choose **GitHub Actions** as the deployment source.
2. Keep `package.json`, `index.html` and the [workflow](../.github/workflows/deploy.yml) at their current repository paths.
3. Push a qualifying change to `main` or run **Deploy to GitHub Pages** manually from **Actions**.
4. Check that both the build and deployment jobs finish, then open the public site in a fresh browser profile.

Changes under `src/` or `public/` trigger a build, as do changes to the HTML entry point, package manifests, Vite, Tailwind or PostCSS configuration and the deployment workflow itself. A Markdown-only push skips automatic deployment.

The workflow installs dependencies with `npm ci`, runs `npx oxlint src` and publishes the generated `dist/` directory. Update the source files and rebuild to make lasting changes. The output directory is ignored by Git.

## Check link previews

Inspect the delivered HTML source before JavaScript runs. The metadata belongs in the document head so a link preview can read it without selecting a profile.

| Check                          | Expected result                                                                                                                                                    |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Canonical link and `og:url`    | Both use `https://stackiid.github.io/studenthub/`, including the trailing slash.                                                                                   |
| Open Graph and X sharing cards | `og:image` and `twitter:image` both reference the [public JPEG](https://stackiid.github.io/studenthub/social-preview.jpg). The card type is `summary_large_image`. |
| Image response                 | The public URL returns a JPEG measuring 2400 × 1260. The declared type, dimensions and alternative text describe the file.                                         |
| Structured data                | The `WebApplication` entry uses the same name, public URL, description and image as the page.                                                                      |
| Sitemap                        | The [published sitemap](https://stackiid.github.io/studenthub/sitemap.xml) lists the single public page.                                                           |

The GitHub repository preview has a separate setting. Upload the 1280 × 640 PNG under **Settings > General > Social preview**. Changing that image has no effect on links to the published site.

## Troubleshoot a deployment

**Missing assets.** Check the requested file paths in the network panel. [Vite](../vite.config.js) uses a relative base so JavaScript, styles and the favicon resolve under `/studenthub/`. The sharing image uses an absolute URL with the same project path.

**Old preview.** Open the public JPEG directly and check the page source first. If both are current, the sharing service may still have its previous card cached.

**No workflow run.** Check the branch and the workflow path filters. Use the manual trigger when the change falls outside those filters.

**Moving to another address.** Update canonical, Open Graph, card and structured data URLs in [index.html](../index.html), the [sitemap](../public/sitemap.xml) and the documentation links together.

[Testing](TESTING.md) · [Architecture](ARCHITECTURE.md) · [Project overview](../README.md)
