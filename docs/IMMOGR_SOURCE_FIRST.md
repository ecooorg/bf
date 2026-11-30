# ImmoGR — Source-first search reset

## Owner directive

The Tschiertschen 28-object benchmark is now handled by an independent source-first retrieval pass. The previous general discovery/acquisition/qualification pipeline is not the benchmark's retrieval mechanism.

## Why the previous pipeline produced zero visible results

The saved benchmark describes mostly holiday apartments, holiday houses, chalets and alpine huts. Prices are commonly per night, per week, seasonal or on request; room counts are frequently absent.

The previous Search Results contract required apartment/house only; 3.5–5.5 rooms; CHF monthly rent <= CHF 2,000; and seven same-page evidence facts (rental offer, locality, property type, rooms, price amount, currency and price period).

The saved-listings API additionally selected only qualified rows with a numeric monthly rent and rooms in the 3.5–5.5 range. These conditions are valid only for the separate long-term rental qualification stage. They are not valid discovery gates for the 28-object accommodation benchmark.

A read-only database inspection of the latest recorded run at the time of this reset showed 119 discovered URLs, 88 fetched pages, 33 fetched detail pages, 33 extracted candidates and zero qualified listings. All 33 candidate rows had price_period='unknown' and no monthly rent. This is consistent with a qualification mismatch, not an absence of source material. Treat this as historical run evidence, not proof about a later deployment.

## Source-first manifest

config/immogr/tschiertschen-benchmark-targets.json contains 28 benchmark target references (identifier and expected title), 48 source-page URLs grouped under those references, source IDs and declared HTML/PDF format, and explicit policy that these URLs are retrieval targets only and must never be injected as discovered results.

The manifest is not a listing database. The crawler must fetch the public URLs at run time. A target is only reported as retrieved when at least one source page was successfully fetched during that run.

## New retrieval endpoint

Authenticated owner-only endpoint: POST /api/immogr/source-first-benchmark with { "benchmarkId": "tschiertschen" }.

Properties:
- provider-free; no Serper or Gemini call;
- fetches only the exact URLs in the committed manifest;
- respects robots.txt, public DNS checks, same-host redirect scope, request size limits and access controls through the existing public page fetcher;
- exposes per-URL HTTP/retrieval outcomes, actual page title, locality mention, visible-text excerpt and deterministic extraction observations;
- does not apply monthly-price, room-count, long-term availability or seven-field admission rules;
- does not persist the manifest's expected objects as listings.

The ImmoGR page offers a separate 'Run source-first Tschiertschen check' action. Its output is explicitly labelled as live source observations, not qualified rentals.

## Known limitation

PDF URLs are listed and surfaced as unsupported by this HTML-only first pass. Historical archive objects depending solely on PDFs cannot be confirmed until a dedicated bounded PDF text extraction path is added. Do not report a target as found solely because its expected title exists in the manifest.

## Two-stage product model

1. Discovery / source observation: report any publicly retrieved accommodation or rental source page, preserving unknown price period, room count and availability as unknown.
2. Long-term rental qualification: apply the strict apartment/house, locality, room and monthly-price criteria only when deciding whether an observation qualifies for the long-term rental Search Results category.

Never collapse these stages. A page can be a valid discovery observation and still fail long-term rental qualification.
