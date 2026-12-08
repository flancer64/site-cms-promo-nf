# Code Overview

- Path: `ctx/docs/code/overview.md`
- Template Version: `20261205`
- Changed: `20261208`

Use native ESM and published compatible packages with their installed contracts. Store publications in Markdown with valid front matter and shared presentation. Configuration examples contain no secrets. The current host configures English and disables the optional agent message endpoint. Each publication is available as HTML and raw Markdown with distinct appropriate content types and the same recognizable publication text, following the installed CMS route conventions. The shared HTML presentation emits page-specific canonical and social titles and descriptions, with one locally hosted 1200×630 preview image shared by Open Graph and Twitter Cards. Build its absolute URL from the configured canonical origin.

Derive HTML presentation from those publications using Nunjucks, local assets, native CSS and, where useful, small vanilla JavaScript modules. Keep essential content and links independent of JavaScript. Prefer local assets and system or appropriately licensed lightweight local fonts; avoid unnecessary third-party requests and runtime dependencies.
