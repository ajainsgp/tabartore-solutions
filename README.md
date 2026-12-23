# Tabartore Solutions website

This repository contains the public Tabartore Solutions website. It is a React single-page application built with Vite. The production build is static and is written to `dist/`; there is no application server or start command.

## Project details

- GitHub repository: [ajainsgp/tabartore-solutions](https://github.com/ajainsgp/tabartore-solutions)
- Main website: [tabartore.com](https://www.tabartore.com/)
- Build command: `npm run build`
- Build output: `dist/`
- Package manager: npm (`package-lock.json` is committed)
- Routing and static-host rules: `public/.htaccess`

## Option 1: Automatic deployment with the existing GitHub Actions workflow

This is the first option to check because the repository already contains [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). It deploys the production build to Hostinger by FTP whenever code is pushed to `main`. Merging a branch into `main` triggers it when the merge updates `main`.

Before relying on it, confirm the following in GitHub:

1. Open the repository’s **Settings → Secrets and variables → Actions** and add these repository secrets with values from your Hostinger FTP setup:
   - `FTP_SERVER`
   - `FTP_USERNAME`
   - `FTP_PASSWORD`
   - `FTP_PORT`
2. Confirm the workflow’s `server-dir: ./` corresponds to the website’s live document root for that FTP account (commonly `public_html`). If the FTP account starts in a different directory, update `server-dir` in `deploy.yml` to the correct path.
3. Make sure the workflow is present on `main` and GitHub Actions is enabled for the repository.
4. Merge a change into `main` (or push directly to `main`), then open the repository’s **Actions** tab and confirm **Deploy to Hostinger** finishes successfully.
5. Visit the live website and check the pages and public files listed below. A failed workflow must be fixed and rerun before the change is live.

The workflow installs dependencies, runs `npm run build`, and uploads `dist/` using FTP. You do not need to configure Hostinger’s separate Git deployment integration for this workflow. Continue using this path for future releases if the FTP workflow is working as expected.

## Option 2: Deploy from GitHub to Hostinger Web App

Use this option for Git-based deployments and automatic redeployment after pushes. Hostinger’s current setup supports Vite web apps and lets you choose a repository, branch, build command, and output directory.

1. Sign in to Hostinger hPanel and open **Websites**.
2. Choose **Create site → Web App**. Select `tabartore.com` if it is available for this new app. If the domain already hosts a site, check the existing website and plan before replacing or removing it.
3. Choose **Import your Git repository**, connect GitHub if prompted, then select `ajainsgp/tabartore-solutions`.
4. Select the branch that contains the version you want to publish. The agent-readiness changes were pushed to `make_ai_ready`. If those changes have since been merged into your production branch, select that branch instead.
5. Review the detected build settings and use:

   | Setting | Value |
   | --- | --- |
   | Framework | Vite (or React with Vite) |
   | Package manager | npm |
   | Build command | `npm run build` |
   | Output directory | `dist` |
   | Entry file / start command | Leave empty; this is a static frontend |

6. Start deployment and wait for Hostinger to report success. If it fails, open the deployment details and build logs in hPanel.
7. Open the live domain and check the homepage, `/about`, `/services`, `/contact`, `/privacy`, and `/terms`. Also check that an unknown URL shows a not-found response and that the sitemap, `llms.txt`, and Markdown homepage load.
8. For future updates, commit and push to the branch Hostinger is tracking. With auto-deployment enabled, Hostinger should build and publish the new commit. Check **Deployments** in hPanel if it does not.

Hostinger changes its hPanel labels occasionally. Its current guides are [Deploy a Node.js web app](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/) and [Git deployment for PHP/HTML websites](https://www.hostinger.com/support/1583302-how-to-deploy-a-git-repository-in-hostinger/). The Node.js Web App flow is the Git-based flow intended for this Vite project.

## Option 3: Deploy to regular Hostinger web hosting by uploading the build

Use this option if the domain is already set up as a regular static/PHP website and you do not want to convert it into a Web App.

1. On your computer, open this repository in a terminal and check out the branch you intend to publish.
2. Install dependencies and build the site:

   ```sh
   npm ci
   npm run build
   ```

3. In Hostinger hPanel, open **Websites → Manage/Dashboard → Files → File Manager** for the domain, then open its `public_html` directory.
4. Back up the existing site files before replacing anything. Upload the **contents of `dist/`** into `public_html` (including `.htaccess` if the file manager hides dotfiles, enable showing hidden files first). Do not upload the repository source as the live site.
5. Open the live domain and check the pages and URLs listed in step 7 above.
6. Repeat the build and upload after each update. Uploading files does not automatically deploy future GitHub pushes.

The `public/.htaccess` file is copied into `dist/` by Vite. It provides React route fallback, a 404 for unknown routes, Markdown content negotiation, and the homepage `Link` response header. These rules need Apache with `mod_rewrite` and `mod_headers`; if the hosting plan ignores `.htaccess`, the related HTTP behaviors will need to be configured in that host’s control panel or server instead.

## Local development

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:3000`). To create a production build locally, run `npm run build`; Vite writes the output to `dist/`. Do not edit `dist/` directly because it is generated.

## Before publishing

- Check that the intended branch contains the changes you want to publish.
- Make sure `npm run build` completes successfully.
- Check Hostinger’s deployment log if the deploy fails.
- After deployment, verify the site over HTTPS and check the routes and public files.
- Keep changes in the repository, then deploy again; edits made directly to generated files can be overwritten by the next build.
