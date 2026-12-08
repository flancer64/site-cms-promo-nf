# Architecture Overview

- Path: `ctx/docs/architecture/overview.md`
- Template Version: `20260702`
- Changed: `20261208`

The site is a minimal TeqCMS host composed with the standard TeqFW CLI, CMS bootstrap configurator, Nunjucks, and TeqFW Web. A Markdown publication is the source for rendered HTML and raw Markdown. Agents maintain localization outside runtime. No custom runtime code is required unless the installed contracts demonstrate a need. Credentials, language-model APIs, databases, persistent volumes, and private dependencies are not required.
