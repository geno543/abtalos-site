# AB Talos site: deploy notes

This is a static export (Next.js `output: 'export'`): plain HTML, CSS, JS and WebP in `out/`. There is no server, no database and no form backend. Every call to action is a WhatsApp link.

## Vercel (what we use)

The repository is this `site` folder, and it needs no settings on Vercel:
1. On vercel.com, go to Add New → Project, import the GitHub repository, and press Deploy. The framework is detected as Next.js; leave the root directory as it is.
2. **The site address** is read automatically (`VERCEL_PROJECT_PRODUCTION_URL`, see `src/site/env.ts`). It becomes abtalos.com by itself once the domain is attached, at the next deploy.
3. **The WhatsApp number** is in `.env.production`. Change it there, or override it in Vercel's environment variables.
4. **Domain:** Project → Settings → Domains → add `abtalos.com`. Vercel shows the DNS records to set at the registrar. Then press Redeploy once, so the sitemap and canonical links switch to abtalos.com.
5. **Plan:** Vercel's free plan is for non-commercial use only. A company site belongs on Pro (about $20 a month), or on Cloudflare Pages (free, see below).

## Alternative host: Cloudflare Pages

- It is free, including for commercial use.
- It is fast in Egypt and the Gulf.
- It can also be the registrar for abtalos.com (at cost), which keeps the DNS in one place.
- `public/_headers` (security headers and caching) is read by Cloudflare Pages and Netlify.

Vercel works too, but its free (Hobby) plan is for non-commercial use only. A company site needs Vercel Pro (about $20 a month). Vercel ignores `_headers`; set headers in `vercel.json` if you go that way.

## Build

| What | Value |
|---|---|
| Install | `pnpm install` (the repo has a pnpm lockfile) or `npm install` |
| Build command | `npm run build` |
| Output folder | `out` |
| Node | 22 or newer |
| Pictures | already in `public/photos/` and `public/seq/unit/`. After new renders, run `node tools/prepare-photos.mjs` (family and Unit 01 renders from `../3d/renders`). |

## Environment variables (set them on the host, read at build time)

| Name | Value | What it does |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://abtalos.com` | Canonical links, hreflang, sitemap, OG URLs. With this set to the real domain, placeholders that have not been supplied (`[EMAIL]`, `[COURSE DETAILS]`, team names) are left out of the page instead of shown. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `201027267877` (set in `.env.production`) | Every "Send your idea" button and the composer open a chat with this number. If unset, WhatsApp opens its own contact picker with the message written: it works, but goes to nobody in particular. **Set it before launch.** |
| `NEXT_PUBLIC_SHOW_PLACEHOLDERS` | `1` (previews only) | Shows the marked placeholders even on the real domain, to review what is missing. |

## Two ways to publish

**A. Upload the folder (no Git needed, fastest)**
1. Build locally, with the real number:
   ```
   NEXT_PUBLIC_SITE_URL=https://abtalos.com NEXT_PUBLIC_WHATSAPP_NUMBER=20XXXXXXXXXX npm run build
   ```
2. In the Cloudflare dashboard, go to Workers & Pages → Create → Pages → Upload assets. Name the project `abtalos` and drop the `out` folder.
3. Or, from the terminal, after `npx wrangler login` (you sign in yourself):
   ```
   npx wrangler pages deploy out --project-name abtalos
   ```

**B. Connect a Git repository (automatic deploys on every push)**
1. Put the `site` folder in a repository, then in Cloudflare go to Pages → Connect to Git.
2. Set the root directory to `site`, the build command to `npm run build` and the output to `out`.
3. Add the two environment variables above.

## Domain, in a safe order

1. Deploy first, then check the `*.pages.dev` address:
   - both languages (`/` and `/ar`);
   - a phone;
   - the WhatsApp buttons (they must open a chat with the right number).
2. In the Pages project, go to Custom domains and add `abtalos.com` and `www.abtalos.com`.
3. If the domain is on Cloudflare, the records are created for you. If it is at another registrar (Spaceship, for example), add the records Cloudflare shows only once the deploy is live:
   - a CNAME for `www`;
   - a CNAME or ALIAS for the apex.
4. Never touch email records (MX, SPF, DKIM) while doing this.
5. Wait for HTTPS. Then make the apex the main address and redirect `www` to it (in Cloudflare: Rules → Redirect Rules).
6. Check `http://`, `https://`, `www` and the apex: all four must land on `https://abtalos.com`.

## After launch

- **Google Search Console:** add the domain and submit `https://abtalos.com/sitemap.xml`.
- **Google Business Profile:** create it with the same name and description as the site, if you want to show up on Maps (no address is on the site, since the company is not registered yet).
- **Bing Webmaster Tools:** it feeds Copilot and other AI assistants, which helps GEO.

## Still the owner's to supply

- The email: `footer.email` in both `messages/*.json`, for example `hello@abtalos.com` once the mailbox exists.
- Course dates, length and prices: `coursesPage.prices`.
- Team names, roles and photos: `aboutPage.team.people`.
- Whether abtalos.com is bought. `brand/naming-and-domain.md` still has it as an open task.
