# Information Architecture

- Path: `ctx/docs/architecture/information.md`
- Changed: `20261217`

The public demonstration has complementary sections, progressing from possibility through understanding and evidence to action:

| Publication | Responsibility |
| --- | --- |
| Home | Explain the opportunity and customer value in plain language, introduce the paid offer, and link to it. |
| How it works | Explain human intent, dialogue with AI, durable context, the connected environment, ongoing evolution, and publication. Describe ownership, authorization, human responsibility, practical prerequisites, and limits without tying the concept to a vendor. |
| In practice | Collect real examples of website evolution through AI dialogue for nontechnical potential customers. Each example uses a compact neutral story, selected authentic excerpts, a result, links to evidence when available, and a contextual platform visual when verified and available. |
| Proof | Present this public website and its open repository, relevant issues and commits, and the actual tool combination. Identify TeqCMS as the publication layer used here and link its official engineering site and source repository for technical inspection; these are secondary evidence links, not prerequisites for ordering the service. Distinguish documented evidence from authorial claims; Git history establishes changes, not independent proof of AI authorship of every line. Include operating costs only when verified. Link to results. |
| Get started | Explain the service deliverable, acceptance, price, payment, customer responsibilities, exclusions, and a usable contact method. |

Each publication is understandable on its own to an AI agent, readable by people, and offers a clear path to the commercial offer. Minimal shared navigation connects the publications. Markdown is the common source for human-readable HTML and raw Markdown; do not maintain a separate agent-only content corpus. Routes follow the installed CMS conventions. Public discovery files (`robots.txt`, `llms.txt`, `sitemap.xml`) are derived from the current publication inventory through the CMS generator. The sitemap lists canonical HTML publications; `llms.txt` lists their Markdown representations. Public indexing is permitted.

Every rendered publication provides secondary footer links to TeqCMS, its current Markdown representation, and the corresponding authored Markdown file in the public GitHub repository. Page-specific links derive from publication data; the footer does not displace the commercial navigation.

The shared presentation is mobile-first and coherent on desktop, with recognizable branding, clear navigation and current-page indication. Warm orange and amber are primary accents, with restrained green from the original Tequila Framework family icon; use that original icon as both visible brand mark and favicon. Light and dark themes use readable contrast. The site initially follows the system theme and lets visitors choose a theme that persists across visits.

The In practice section uses an adaptive grid of compact example cards (at most three columns) with local platform visuals linked to their platforms and a separate offer. The section navigation remains highlighted on example pages. Each example provides a brief platform description and prioritizes the full AI conversation among its evidence links. Example pages distinguish speakers in conversation excerpts, keep the story primary, and place platform and source information alongside the narrative on wide screens and in a single reading flow on narrow screens. Section-specific presentation remains independent of other pages.

Reading, navigation and the ordering action remain usable without JavaScript. Controls are keyboard accessible with visible focus; motion respects reduced-motion preferences. Presentation may enhance the publications but must not introduce scripts or layout-specific markup into their Markdown source.
