# Environment Overview

- Path: `ctx/docs/environment/overview.md`
- Template Version: `20261205`
- Changed: `20261208`

The host runs on Node.js 24 and listens on `0.0.0.0:3000` using HTTP. Northflank terminates public HTTPS and builds the `main` branch via CI/CD. The intended service is the existing Free combined service with one instance; do not provision extra services or change its plan. Container execution uses a non-root user and installs production dependencies from the committed lockfile with `npm ci --omit=dev`. The public canonical base URL is deployment configuration and must use the actual platform hostname when known.
