# Local lab deployment

Use a disposable development machine and fictional records only. Never deploy this academic application on a public server. The Compose configuration publishes the frontend only on loopback; MongoDB and Express use Docker-internal networks. MongoDB is unauthenticated within the data network in this local lab configuration.

Copy the root .env.example to an ignored .env and generate a fresh random JWT secret (at least 32 characters). Do not reuse passwords or commit secrets. Build and start with Docker Compose only after reviewing dependencies and confirming the machine is isolated. The app is intended at http://127.0.0.1:3000.

The first administrator must be provisioned using backend/scripts/create-admin.js from a trusted local console inside the backend environment, with a fresh LAB_ADMIN_PASSWORD, LAB_ADMIN_ID and LAB_ADMIN_EMAIL supplied securely. Public administrator self-registration is not supported. The regular member registration endpoint requires an authenticated administrator. Do not place the provisioning password in a committed file or shared shell transcript.

The backend uses Node 22 and a non-root runtime user. The frontend uses Vite 7 with React 17, VITE_API_URL and a reproducible npm lockfile. The preview build passed, but older Material UI and Bootstrap packages remain deprecated. Full integrated build validation, startup readiness, browser flows, database operations and isolation require verification. Docker and npm packages are still subject to future vulnerability review.
