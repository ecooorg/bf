# ImmoGR — Standalone source-first search

## Current owner directive (2026-11-30)

The earlier source-first implementation was only an extra button alongside the legacy search and was therefore insufficient. It has been replaced by a single foreground search flow.

- The primary Search button calls only POST /api/immogr/source-first-benchmark.
- The route reads only config/immogr/tschiertschen-benchmark-targets.json (28 benchmark targets and their explicitly recorded source URLs).
- The engine fetches the registered URLs live, then expands the Chur Tourismus catalogue to same-host property-detail links and its known pagination.
- Each card uses the actual fetched page's title, URL, visible text, locality, price and rooms when present. Unknown facts stay unknown.
- No benchmark title is used as a card title. No result is loaded from the manifest itself.
- No Serper, Gemini, Jina, old discovery handler, old /api/immogr/search, old deterministic extractor, old page classifier, old source registry, old database listing table or monthly-rent gate is invoked.
- The shared page fetcher is used only as a public HTTP safety transport: DNS/SSRF validation, robots.txt, same-host redirects, timeout and response-size bounds. Jina fallback is explicitly off.
- All legacy /api/immogr source, locality, manual-review, run-history, saved-listing, scorecard, LLM-analysis, discovery, search and pilot endpoints return HTTP 410. Legacy source-registry polling and background queue continuation are removed.
- PDF files are surfaced as unsupported; the crawler must not pretend they were parsed.

## Card semantics

A card means: a public property-detail page was fetched successfully in the current run and its actual page content identifies accommodation/property detail. It does not mean the object is currently available for long-term rent or meets a CHF/monthly budget. Those facts are shown only when present on the page.

## Operational truth

A successful build or HTTP 200 is not proof that 28 objects were found. The run's per-URL observations and actual card count are the evidence. Failed, blocked, unsupported, catalogue and fetched-detail outcomes remain distinguishable.
