# CMS and contact inbox context (GRTH-59)

Checked January 2, 2027 against the npm registry and official Sanity pages. Nothing here has been installed or tried with a real project.

## Current state

- The repo has no Sanity dependency.
- The footer form on public pages calls `src/app/actions/contact.ts`, which saves `contact_submissions` rows in Postgres. Nothing in this repo reads those rows or notifies anyone. This step does not change that path.
- `src/components/about/AboutContactForm.tsx` is not imported anywhere.

## Proposed dependencies (not approved, not installed)

| Package | Version | License | Requires | This repo |
| --- | --- | --- | --- | --- |
| `next-sanity` | 13.6.1 | MIT | Next `^16.0.0-0`, React `^19.2.3`, Node `>=22.21`, `sanity` 5.29+, 6 or 7 | Next 16.1.6, React 19.2.3, Node 22.22.1: fits |
| `sanity` | 6.28.2 | MIT | React `^19.2.2`, Node `>=22.12`, `styled-components` `^6.1.15` | fits |
| `@sanity/client` | 8.18.0 | MIT | Node `>=22.12.0` | fits |
| `styled-components` | 6.7.0 | MIT | React `>=16.8.0` | fits |

- **Do not take `sanity` latest (7.1.0) yet.** It needs React `^19.3.1`, and this repo pins 19.2.3.
- Version 6 is tagged `maintenance-v6`. Plan a React upgrade to reach version 7.
- Next.js 16 with live content needs `next-sanity` 13. Sanity warns that version 12 can multiply API requests.
- All four versions are older than the repo's three-day release-age gate.
- Licenses are for the named packages only. `sanity` 6.28.2 has 108 direct dependencies, whose licenses and advisories still need review.
- Peer ranges show declared compatibility, not a working build. This repo enables React Compiler, so an embedded Studio needs its own build and browser check.

## Plans and privacy

- **Do not store contact messages in a Sanity Free project.** Free allows public datasets only, so published documents can be read without signing in.
- A Growth trial is not a safe alternative. When it ends, private datasets become public, and upgrading later does not make them private again.
- Uploaded assets are public to anyone with the URL, even in a private dataset.
- Free has two roles, Administrator and Viewer. Every editor would be an administrator. Growth costs $15 per seat each month and adds the Editor role.
- The non-profit plan mirrors Growth at no charge within its quotas, with 25 users and 3 datasets. Going over quota needs a credit card, and add-ons are not available.
- Sanity offers that plan to eligible small and mid-sized organizations run for public benefit, smaller educational institutions, and unmonetized open-source projects. Applying needs a valid project id, and Sanity says to expect a reply within 14 business days.
- **TAS eligibility is not established.** The owner must apply, and Sanity decides. No application, trial or project was created.

Keeping messages outside Sanity is the safer starting point. The existing Postgres database is one option for the owner to consider.

## Sources

- Registry: https://registry.npmjs.org/next-sanity, https://registry.npmjs.org/sanity, https://registry.npmjs.org/@sanity%2Fclient, https://registry.npmjs.org/styled-components
- React versions: https://www.sanity.io/docs/help/react-19
- Next.js: https://www.sanity.io/docs/nextjs/introduction, https://www.sanity.io/docs/nextjs/embedding-sanity-studio-in-nextjs, https://www.sanity.io/docs/help/nextjs-16-sanitylive-status
- Data visibility: https://www.sanity.io/docs/content-lake/datasets, https://www.sanity.io/docs/content-lake/keeping-your-data-safe
- Plans: https://www.sanity.io/pricing, https://www.sanity.io/docs/platform-management/growth-plan-trial, https://www.sanity.io/docs/platform-management/non-profit-plan
