# Security Check

This repository is safe to upload to GitHub in its current static-prototype form.

## Current Status

- No real API keys are included.
- No backend credentials are included.
- No `.env` file is included.
- No Firebase service account file is included.
- The app runs with local mock data only.

## Notes

The README mentions Gemini API, OpenAI API, and Firebase only as future expansion options. Those are not active integrations in this prototype.

## Before Future API Integration

If this project is expanded with a real API:

1. Store secrets in a local `.env` file.
2. Keep `.env` out of GitHub.
3. Use server-side API calls for private keys.
4. Do not place API keys directly inside `index.html`, `script.js`, or public frontend code.
