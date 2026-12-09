# TeqCMS promotion site

A minimal TeqCMS host serving four English Markdown publications as HTML and as raw Markdown.

The HTML presentation follows the system's light or dark theme by default. Visitors can choose a theme with the page control; their choice is remembered in the browser. The publications, navigation, and contact links remain available without JavaScript.

## Run locally

Use Node.js 24 and npm:

```sh
npm install
cp .env.example .env
npm start
```

Before starting the server, `npm start` runs `npm run generate` (`teq cms:generate`) to regenerate `web/robots.txt`, `web/llms.txt`, and `web/sitemap.xml` from the current publications and configured `TEQ_CMS__BASE_URL`. The generated files are not tracked in Git. Generation failure prevents server startup.

The server listens on port 3000. In another terminal, check the two representations:

```sh
curl -i -H 'Accept: text/html' http://localhost:3000/
curl -i http://localhost:3000/index.md
curl -i -H 'Accept: text/html' http://localhost:3000/how-it-works
curl -i http://localhost:3000/how-it-works.md
```

Configuration can be supplied through `.env` or environment variables. The example config selects English, Nunjucks, HTTP on `0.0.0.0:3000`, and disables the optional agent message endpoint. `TEQ_CMS__BASE_URL` is required and the example sets it to `http://localhost:3000` for local use. For deployment, set it to the actual public HTTPS origin without a path.

## Northflank

Use the existing Free combined service connected to this repository's `main` branch, with CI/CD enabled, one instance, and public HTTP port 3000. Northflank terminates HTTPS. Set `TEQ_CMS__BASE_URL` in the service environment to its actual public HTTPS origin. A push to `main` triggers the configured build and deployment from the Dockerfile. Confirm the build and running instance in the service dashboard, then request `/` with `Accept: text/html` and `/index.md` over HTTPS. Also verify `/robots.txt`, `/llms.txt`, and `/sitemap.xml` over HTTPS: each must return 200 and list the configured public origin where applicable. The sitemap uses the CMS default HTML representation; `llms.txt` lists Markdown URLs. Confirm the plan and usage in the dashboard.

## Access logs

The host enables HTTP access logging and selects its own console formatter. Northflank collects these records without additional services. Filter runtime logs for `"event":"access"` and parse the application payload of each matching line as JSON. Other records use the standard single-line Text Formatter.

Access records contain `event`, `time` (UTC request start, second precision), `ip`, `method`, `path`, `status`, `ua` (full User-Agent), `ref` (Referer), `type` (media type without parameters), `bytes` (response body bytes accepted by the server API), and `ms` (rounded elapsed milliseconds). `outcome` is omitted for normally finished responses and retained otherwise. Missing metadata is null where supplied as null by the server. Static assets remain included. IP and User-Agent support approximate grouping, not unique human identification. The logs exclude query strings from paths; do not share raw IPs publicly.

The Northflank Docker image explicitly enables `HOST_TRUST_NORTHFLANK_INGRESS=true`, trusting the public ingress to overwrite `X-Envoy-External-Address`. This is appropriate only with a trusted internal network; direct or local deployments must leave it false. Missing or invalid forwarded addresses fall back to the socket peer. The header may identify an upstream proxy rather than an end user.

Fresh builds install compatible dependencies using the application `.npmrc`; `package-lock.json` is generated locally by npm and is not versioned. Dependency or startup failures must be investigated rather than suppressed.
