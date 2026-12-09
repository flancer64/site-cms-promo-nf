# Environment Overview

- Path: `ctx/docs/environment/overview.md`
- Template Version: `20261205`
- Changed: `20261209`

The host runs on Node.js 24 and listens on `0.0.0.0:3000` using HTTP. Northflank terminates public HTTPS and builds the `main` branch via CI/CD. The intended service is the existing Free combined service with one instance; do not provision extra services or change its plan. Container execution uses a non-root user and installs fresh compatible production dependencies with `npm install --omit=dev` and the application `.npmrc` policy. The generated lockfile is not versioned; fresh builds resolve dependencies anew and must fail visibly on dependency conflicts. The public canonical base URL is deployment configuration and must use the actual platform hostname when known. Before serving requests, the host generates public discovery files with `cms:generate` using the runtime configuration. The non-root process can write these generated files in `web/`; they are not versioned. Generation failure prevents startup.

Northflank collects single-line logs from the application console. Access observations use compact JSON with event `access`; other logs use the standard single-line text representation. The Northflank image explicitly trusts the public ingress's overwritten `X-Envoy-External-Address` header; local or direct deployments disable this trust and use the socket peer. This assumes only trusted internal workloads can reach the service directly; it does not authenticate internal callers. Access records contain client IPs and are restricted to authorized log access and platform retention. No extra storage or service is required.
