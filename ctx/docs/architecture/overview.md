# Architecture Overview

- Path: `ctx/docs/architecture/overview.md`
- Template Version: `20260702`
- Changed: `20261209`

The demonstration is a minimal TeqCMS host. Markdown publications supply both rendered HTML for people and raw Markdown for agents. The host uses the standard TeqFW CLI, CMS bootstrap configurator, Nunjucks, and TeqFW Web. Agents maintain localization outside runtime. Host-owned runtime configuration enables HTTP access observation and selects a host formatter through DI. The formatter renders access observations as compact flat JSON records and delegates other records to the standard Text Formatter. Formatting changes representation only; request processing and access observation remain framework responsibilities. The web server emits one access record per completed or prematurely terminated response. Hosting collects the records; agents analyze them outside the public host. No separate analytics runtime, browser tracking, or persistence is required.

GPT / Codex or another suitable model or agent supports dialogue and execution. GitHub holds version-controlled context, content, and implementation. Authorized agent access to needed resources can use plugins or MCP where supported. The agent works with accepted changes in the repository; Northflank builds and deploys the configured branch to publish the result. These are selected means of realizing the product, not its identity; replacement can change integration and configuration without changing product meaning. No adapters, compatibility layers, or alternative implementations are required solely for hypothetical substitution.

The public host itself does not require credentials, language-model APIs, databases, persistent volumes, or private dependencies. Agent access and authorization are separate prerequisites for the dialogue-driven workflow.
