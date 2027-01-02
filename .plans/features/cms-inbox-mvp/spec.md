# CMS and contact inbox MVP (GRTH-59)

## Goal

Let the TAS team edit one page without a developer, and read contact messages in one place with a notice when a new one arrives. The December 1 decision is Sanity as the headless CMS.

This first step sets the boundaries and proves them with synthetic data. **There is no working editor or inbox yet.**

## Key changes in this step

- `src/lib/content/about.ts` holds the editable About copy and `parseAboutPage`, which checks untrusted editor output. The page renders from it with the same output as before.
- `src/lib/inbox/contact-inbox.ts` defines the inbox: who may read, handle or erase a message, and what a team notice may contain. No route uses it.
- `tests/support/` holds the synthetic schema, editor document, message store and notifier. Nothing under `src` imports them.

## Rules

Content:

- Only the published document counts. Drafts and release versions are rejected.
- Invalid content throws instead of rendering a partial page. A live adapter must let that error reach Next.js revalidation so the last good page stays up.
- Calls to action, metadata, audience cards, the partner section, the founder memorial, current activities and the contact form stay in code.
- The text and item limits are provisional.

Inbox:

- Anyone may submit. Reading, handling and erasing each need their own permission, checked before storage is read.
- The caller must sign the member in first. The inbox checks permission, not identity.
- The list omits names, addresses and message text. Opening a message shows them.
- A notice contains only a message id and time.
- A message is saved before the notice is sent. If the notice fails, the message is kept, the failure is visible to the team, and the visitor is not asked to resend.
- The first member to handle a message is recorded. A real store must make that update atomic.

## What remains

Needs owner approval or provisioning:

1. Approve the dependencies proposed in `context.md`.
2. Create the Sanity organization and project, choose the plan, and name the administrators and editors. Apply for the non-profit plan if the owner believes TAS qualifies.
3. Supply the project id, dataset name, allowed origins and any tokens through the host's secret store.
4. Choose where messages live, who may read or erase them, how members sign in, how long messages are kept, and which channel receives notices.

Then, for the editor:

- Turn the synthetic field list into a real schema and check it in Studio.
- Add the Sanity reader, preview, publishing and cache revalidation.
- Import the About copy, then remove the checked-in copy so there is one source.

Then, for the inbox:

- Build the store, sign-in, inbox screens and notifier adapters, including time limits and retries for failed notices.
- Connect the footer form, add spam and rate limits, and decide what happens to existing `contact_submissions` rows.
- Publish a privacy notice that matches the retention choice.

## Validation

- `bun run agentic:check`
- `bun test tests/*.test.mjs`
- `bun run check`
- Compare the built `/about` HTML and RSC output with `develop`. Only the build id may differ.
- Authenticated Brave at 375 and 1280 wide on `/about`, before the pull request leaves draft.

## Assumptions

- About is the first editable page because its copy was already static and mostly structured.
- Nov 18 review questions about the hub count and "24/7" power remain open. The copy is unchanged here.
