# Project instructions

- Build mobile-first. Start with narrow-screen styles, then add `min-width` breakpoints for larger screens; check touch-sized layouts.
- Keep content in one vertically ordered page. Use semantic sections, and keep the main navigation's fragment links aligned with section IDs.
- Use Docker Compose for development and app builds. Do not rely on host Node.js or npm.
- Deployment is documented in README.md: build `dist/` locally, copy it to the Raspberry Pi at `/var/www/wedding`, and serve it with the `wedding-site` systemd unit (Python `http.server` on port 8080). Never commit `dist/`.
