# Project memory

## Product intent & audience

- Browser extension (Chrome, Vite + React) that surfaces a user's tracking links quickly.
- Originally included Audiences, Playbooks, Creative, and messaging sections; user removed them — the extension is now a single-purpose "access your tracking links" tool.
- Core flow: sign in → pick a workspace → view/search tracking links.
- Retained features: search bar, folder filters, workspace switcher, "open app" link, sign out.
- Full app functionality (audiences, playbooks, creative) apparently still lives in the main web app the extension links to.

## Brand personality & voice

- Not yet strongly characterized; extension copy is utilitarian and task-focused (store description now emphasizes tracking links).

## Visual design & UX direction

- Dashboard was rewritten as a single links view: search + folder filters at top, links list below.
- TrackingLinksList no longer has a back-button header since it's the root view.
- Header holds workspace switcher, open-app link, and sign out.
- Prefer flat, single-screen navigation in the extension; avoid nested detail screens unless re-added.

## Decisions, constraints & rationale

- Stripped sections rather than hiding them: unused components were deleted after confirming they were only used by the dashboard.
- Manifest description updated to match the simplified scope; description changes require a rebuild for Chrome Web Store.
- User must manually reload the unpacked extension in Chrome to see updates.

## Open questions & assumptions

- Assumed the removed features remain available in the full web app; extension is purely a quick-access surface.
- Unconfirmed whether removed code should ever return (e.g., behind a flag) or is permanently cut.
- No `.bolt/prompt` instructions present; product conventions otherwise undefined.