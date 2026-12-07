# Project memory

## Product intent & audience

- Chrome extension ("Wonderflow", Vite + React) serving as a quick-access surface for a user's tracking links; sign in → pick workspace → view/search links.
- Retained features: search bar, folder filters, workspace switcher, "open app" link, sign out. Full app functionality (audiences, playbooks, creative) lives in the main web app.

## Brand personality & voice

- Utilitarian, task-focused copy; no strongly defined brand voice yet.

## Visual design & UX direction

- Single-screen dashboard: search + folder filters at top, links list below; header holds workspace switcher, open-app link, sign out.
- Prefer flat navigation; avoid nested detail screens.

## Decisions, constraints & rationale

- Removed sections (Audiences, Playbooks, Creative) were deleted, not hidden; manifest description updated to match the simplified scope.
- Google sign-in was reworked into a popup window flow that redirects back to the extension's own page (`chrome-extension://<ID>/index.html`); a session-capture effect on that page stores the auth where the extension can read it, then the popup self-closes. Client uses token-based Google flow for reliability inside extensions.
- Fixed `chrome.storage.local` crash when previewing in a normal browser.
- User must manually reload the unpacked extension in Chrome to see updates locally.

- Store release: version bumped to **1.2.0** and packaged as `wonderflow-extension-v1.2.0.zip` for Chrome Web Store upload. Steps given: upload via Developer Dashboard → update listing description/screenshots to match new scope → submit for review.
- Anticipated review friction: Google will require justification for the sign-in-related permission change (suggested one-liner: "used for Google sign-in"); review may take longer than usual.

## Open questions & assumptions

- User still must add the extension redirect URL to Supabase Auth → Google provider allowlist (and ensure the Supabase callback is authorized in Google Cloud OAuth client); login won't work until then.
- Store submission pending: whether upload/review succeeds, and screenshots/description updates the user will actually provide, are unconfirmed.
- Whether removed features should ever return (e.g., behind a flag) is unresolved; assumed they remain in the web app.