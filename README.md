# TeqCMS promotion site

A minimal TeqCMS host serving four English Markdown publications as HTML and as raw Markdown.

The HTML presentation follows the system's light or dark theme by default. Visitors can choose a theme with the page control; their choice is remembered in the browser. The publications, navigation, and contact links remain available without JavaScript.

## Run locally

Use Node.js 24 and npm:

```sh
npm ci
cp .env.example .env
npm start
```

The server listens on port 3000. In another terminal, check the two representations:

```sh
curl -i -H 'Accept: text/html' http://localhost:3000/
curl -i http://localhost:3000/index.md
curl -i -H 'Accept: text/html' http://localhost:3000/how-it-works
curl -i http://localhost:3000/how-it-works.md
```

Configuration can be supplied through `.env` or environment variables. The example config selects English, Nunjucks, HTTP on `0.0.0.0:3000`, and disables the optional agent message endpoint. `TEQ_CMS__BASE_URL` is required and the example sets it to `http://localhost:3000` for local use. For deployment, set it to the actual public HTTPS origin without a path.

## Northflank

Use the existing Free combined service connected to this repository's `main` branch, with CI/CD enabled, one instance, and public HTTP port 3000. Northflank terminates HTTPS. Set `TEQ_CMS__BASE_URL` in the service environment to its actual public HTTPS origin. A push to `main` triggers the configured build and deployment from the Dockerfile. Confirm the build and running instance in the service dashboard, then request `/` with `Accept: text/html` and `/index.md` over HTTPS. Confirm the plan and usage in the dashboard.
