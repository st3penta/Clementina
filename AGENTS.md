# Project instructions

- Build mobile-first. Start with narrow-screen styles, then add `min-width` breakpoints for larger screens; check touch-sized layouts.
- Keep content in one vertically ordered page. Use semantic sections, and keep the main navigation's fragment links aligned with section IDs.
- Use Docker Compose for development and app builds. Do not rely on host Node.js or npm.
- Production is `dist/` uploaded as static files to simple web hosting. There is no server-side runtime in production: no API routes, no server-rendered pages, no server-side JS. The Raspberry Pi setup in README.md is a local/dev target only; do not assume a Pi is part of production. Never commit `dist/`.

## Photo and video upload: constraints and options

The "Capture the love" section must let guests pick photos or videos from phone or desktop and send them to a chosen Google Drive folder. The destination is Drive, and there is no third-party collection service, no server-side runtime, and no Google Form (its per-file size cap is unacceptable). This section records what was verified so the design is not re-litigated from scratch.

Verified against the live endpoints:

- Browser-direct upload is possible. Both `https://oauth2.googleapis.com/token` and `https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable` answer preflight with `access-control-allow-origin` echoing the page origin and allow `authorization`/`content-type`. Drive upload bytes never need to pass through any server.
- Drive has no anonymous write path. `files.create` always needs a Bearer token for a Google identity; an API key can only read already-public files. A publicly shared folder ("anyone with the link, Editor") grants permission to signed-in accounts through Drive's own UI, not to unauthenticated HTTP, so folder sharing alone cannot enable an in-page upload.
- The Drive request body caps simple/media uploads at 5 MB per file, so video needs resumable sessions.
- With no production server runtime, any credential the page uses is public: refresh token, client secret, and access tokens are all readable in devtools.

Options, all considered:

- Link out to a shared Drive folder. Zero credentials and zero code: the camera control opens the folder URL "anyone with the link, Editor" and guests upload through Drive. Guests need their own Google account, and uploads stay theirs, so they consume the guest's storage quota. No in-page progress.
- Baked credential in the static bundle. Put an OAuth refresh token with the `drive.file` scope in the page, mint 1h access tokens on demand, and upload resumably. Seamless, but the token is public and unrotatable without a redeploy. Bound the damage instead of trying to hide it: `drive.file` only (never `drive`), a dedicated Google account as the destination owner, and files created by this app only, so a leaked token cannot reach the rest of the account. Accepted risk: junk uploads plus read/delete of the app's own uploaded files.
- Ruled out. Service account in the bundle (ships write credentials, and it has no Drive quota outside a shared drive), per-guest OAuth with `drive.file` (files land in the guest's Drive, not the destination), Apps Script or any proxy/token service (needs a server runtime), Google Form file upload (size cap).

Open questions to settle with a real token before building: whether the resumable-init response exposes its `Location` header to JS (Drive uploads degrade to the 5 MB cap if not), whether `drive.file` can create and upload into a folder the app itself created, and that the OAuth consent screen is "In production" so the refresh token does not expire after 7 days. Uploads count against the destination account's storage (15 GB free).

Current state: the camera control in the "Capture the love" section is a placeholder link (`GOOGLE_URL` in `src/App.tsx`).
