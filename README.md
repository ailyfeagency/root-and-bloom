# Root & Bloom Salon Source

[Ambassador](https://ailyfeagency.github.io/root-and-bloom/) · [Accounts](https://ailyfeagency.github.io/root-and-bloom/accounts.html) · [Public pilot report](https://ailyfeagency.github.io/root-and-bloom/admin.html)

GitHub Pages serves the main branch root. All files here are public. The Cloudflare Worker runs independently. It uses Cloudflare Access email PINs for the login route and D1 for shared progress. The roster refreshes every 15 seconds. No email addresses appear in the public report. Each participant explicitly joins each roadmap. Manage → Leave this report hides that roadmap while keeping saved items.

## Development

Use Node 22. Run `node build.mjs` to produce a flat static copy in a fresh dist directory. For Worker development install the pinned packages with `npm install`, then use `npx wrangler d1 execute DB --local --file schema.sql` once on an empty local database and `npx wrangler dev --local`. Use `npx wrangler deploy --dry-run` to validate. Local tests need a separate application origin, API URL, test database and Access configuration. Never reuse production credentials in a test. Opening a local HTML copy alone cannot establish an authenticated session.

## Deployment boundaries

Publishing to main only updates the frontend. Deploy the Worker separately using the authorized Cloudflare account. The Access policy must cover /login and require the email PIN provider. Worker audience and database binding identifiers are public configuration. Keep tokens and secrets outside this repository. Do not reapply the initialization SQL to a populated database. Freeze existing item keys in catalog.js and update guide text separately. The server derives ownership from verified identity and never accepts a participant ID from the client. Session access lasts one hour in the current tab. Sign out before sharing a device.

The report is deliberately public for this pilot. Anyone with the URL can read shared names, checklist items and timestamps. Use an alias. Existing public copies cannot be recalled. Restrict both the report API and the admin page before handling confidential records. Manager assignment and automatic email alerts are outside this pilot.

## Editing the guides

- Edit shared public destinations once in resources.js. Add a named key in external, then reference that key in the appropriate guides.js step. Keep the step order stable so existing links like /accounts.html#step-6 still point to the intended material.
- Lessons and brand resources live in resources.js. Treat all content as trusted editorial text that may be rendered as HTML. Keep private invitations, recordings, internal documents and personal data out of public builds.
- Update both HTML templates for shared navigation changes. Shared behavior is in ui.js and styles in theme.css and garden.css. Keep the font license files with the fonts.
- Both hero buttons and Step 1 use films.js for the same two on-demand videos. Only the approved web editions, thumbnail and English captions belong in this checkout. Keep originals, share links and the full retreat private. The retreat excerpt spans 53:19 through 1:03:50 with the slide area framed separately. Serve MP4 with byte ranges and captions as text/vtt.
- Before a client launch, confirm the final resources and wording, the host and role access on the existing Root & Bloom site. The review tabs do not enforce access control.

## Smoke test

On desktop and phone, switch guides and count the steps. Check video order and guest-disabled checkboxes, sign-in, consent and saved progress. Expand all and collapse all. Search the library for a brand and for Step 1. Open a lesson, close it with Escape and follow a result. Jump to the last step, copy its link and open it in a new tab. Check Previous, Next step and Back to step 1. Test keyboard focus and horizontal overflow.

## Ask Amber

The virtual guide uses Amber’s original Studio artwork and a local topic matcher in amber.js. Visitors can type a question, choose a suggestion or use Ask Amber within an open step. The answers point into either role’s public roadmap. There is no external model connection, chat log or form submission. Keep replies aligned with guides.js and resources.js. Leave compensation terms, personal introductions and private schedules to the team.

Test referral handoff (Ambassador 7), team lead (Accounts 2), CRM access (Accounts 3), CRM training (Accounts 6), brands (both 5) and an unknown question. Check the motion pause button and the reduced motion preference.



