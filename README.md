# Info Point — Ca del Baldo

A mobile-first guest guide for the **Ca del Baldo / Dimore del Baldo Garda** accommodation near Monte Baldo and Lake Garda: restaurants, activities and wine tastings.

Built with [Astro](https://astro.build) and deployed to GitHub Pages at
**https://cadelbaldo.github.io/infopoint**.

## Editing the content

All listings live as plain data — no HTML needed:

| What        | File                        |
| ----------- | --------------------------- |
| Restaurants | `src/data/restaurants.yaml` |
| Wineries    | `src/data/wineries.yaml`    |
| Activities  | `src/data/activities.yaml`  |

Edit the YAML, commit, and the site redeploys automatically. Schemas are defined
in `src/content.config.ts`. Travel times and distances are stored in the data
files but hidden from the site, which is shared by two properties.

## Local development

```sh
npm install
npm run dev      # http://localhost:4321/infopoint/
npm run build    # output to dist/
npm run preview  # preview the production build
```

Requires Node 24+.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site
and publishes it to GitHub Pages.

> One-time setup: in the repo, go to **Settings → Pages → Build and deployment →
> Source** and select **GitHub Actions**.

## License

Copyright © 2026 cadelbaldo.

Licensed under the **GNU Affero General Public License v3.0 or later**
([AGPL-3.0-or-later](LICENSE)). You are free to use, study, share and modify
this site, but any distributed or network-hosted version — including
modifications — must remain open source under the same license.
