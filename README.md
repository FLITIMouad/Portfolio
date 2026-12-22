# Portfolio

## Engineering notes

Copy an entry in [src/constants/linkedin.js](src/constants/linkedin.js) and edit its details. The **Read preview** button displays the local `preview.title` and `preview.paragraphs` inline. Omit `preview.example` for a text-only preview and `artwork` to leave out the CPU illustration.

The secondary link opens `article` or falls back to the original post `url`. A quoted URL alone creates a link without a preview. The page never fetches content from LinkedIn.

## Deploy to Vercel

[Deploy portfolio to Vercel](.github/workflows/deploy-vercel.yml) builds and publishes production on every push to `main`. To redeploy, select **Actions → Deploy portfolio to Vercel → Run workflow** on `main`. Other branches are skipped.

### One-time setup

1. In the repository root, run `npx vercel@69.7.0 link` and select the portfolio project. Use the Vite preset, Node.js 24 and the `dist` output directory in Vercel.
2. Create a [Vercel access token](https://vercel.com/account/tokens) scoped to the project's team. Add these three [GitHub Actions secrets](https://github.com/FLITIMouad/Portfolio/settings/secrets/actions) before merging to `main`.

   | Secret | Value |
   | --- | --- |
   | `VERCEL_TOKEN` | Vercel access token |
   | `VERCEL_ORG_ID` | `orgId` from `.vercel/project.json` |
   | `VERCEL_PROJECT_ID` | `projectId` from `.vercel/project.json` |

3. If Vercel already deploys pushes through its Git integration, disable automatic production deployments there to avoid deploying twice.

For EmailJS, set `VITE_APP_EMAILJS_SERVICE_ID`, `VITE_APP_EMAILJS_TEMPLATEID` and `VITE_APP_EMAILJS_PUBLIC_KEY` in Vercel's **Production** environment before deploying. The optional `VITE_APP_EMAILJS_RECEIVERID` and `VITE_APP_EMAILJS_USER_ID` override the recipient defaults. Vite exposes `VITE_` values to visitors, so keep private credentials out of these variables.
