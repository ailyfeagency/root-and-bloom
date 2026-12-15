# Root & Bloom Salon Source

Phase 1 review prototype for Bloom Ambassadors (7 steps) and Account Coordinators & Managers (12 steps). Each guide includes a searchable library, role-specific shortcuts and links to individual steps. Review tabs let a reviewer see both roles.

## Build and preview

Start in a fresh checkout with Node.js 18+ and Python 3. The build requires no package installation, keys or network connection.

```sh
node build.mjs
python -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:8080/ and http://127.0.0.1:8080/accounts/. The build maps accounts.html to accounts/index.html and groups shared assets in assets/. Publish only the newly built dist directory to the approved review host. The guides also work in a subdirectory with a trailing slash. Keep the agency homepage separate.

## Editing the guides

- Edit shared public destinations once in resources.js. Add a named key in external, then reference that key in the appropriate guides.js step. Keep the step order stable so existing links like /accounts/#step-6 still point to the intended material.
- Lessons and brand resources live in resources.js. Treat all content as trusted editorial text that may be rendered as HTML. Keep private invitations, recordings, internal documents and personal data out of public builds.
- Update both HTML templates for shared navigation changes. Shared behavior is in ui.js and styles in theme.css and garden.css. Keep the font license files with the fonts.
- Step 1 in both guides reserves two video slots in order, Amber’s welcome followed by the 10:31 retreat vision excerpt. Use approved, shareable edits when available. The site includes neither recording.
- Before a client launch, confirm the final resources and wording, the host and role access on the existing Root & Bloom site. The review tabs do not enforce access control.

## Smoke test

On desktop and phone, switch guides and count the steps. Check video order and disabled checkboxes. Expand all and collapse all. Search the library for a brand and for Step 1. Open a lesson, close it with Escape and follow a result. Jump to the last step, copy its link and open it in a new tab. Check Previous, Next step and Back to step 1. Test keyboard focus and horizontal overflow.

## Ask Amber

The virtual guide uses Amber’s original Studio artwork and a local topic matcher in amber.js. Visitors can type a question, choose a suggestion or use Ask Amber within an open step. The answers point into either role’s public roadmap. There is no external model connection, chat log or form submission. Keep replies aligned with guides.js and resources.js. Leave compensation terms, personal introductions and private schedules to the team.

Test referral handoff (Ambassador 7), team lead (Accounts 2), CRM access (Accounts 3), CRM training (Accounts 6), brands (both 5) and an unknown question. Check the motion pause button and the reduced motion preference.

## Data

Phase 1 needs no database. There are no sign-ins, completion writes or alerts. For per-person progress across devices and Lead notifications, first check whether the existing member system can store user, role, assigned Lead and completion time per step. Use an authenticated backend with role checks. Deduplicate notifications by completion event. Add a separate database only if the existing system cannot support that workflow.

