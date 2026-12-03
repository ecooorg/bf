# ImmoGR remediation and contact audit — 2026-12-03

## Scope

- Pre-remediation canonical registry: 549 records.
- Backup: `data/immogr/backups/properties-2026-12-03-pre-remediation-549.jsonl` (549 records; commit `a647c30e1a48727d269dabce2807b7f03341f793`).
- New candidate set: 96 cards across 15 localities.
- Archived source documents inspected in those localities: 420.

## Contact findings for the 96 new candidates

| Measure | Result |
|---|---:|
| New candidates | 96 |
| Cards with any captured contact | 1 |
| Cards without contact data | 95 |
| Cards with a phone | 1 |
| Cards with an email | 0 |
| Cards with a named role | 0 |
| Confirmed owners/landlords | 0 |
| Additional contact points safely added | 0 |

The only captured public contact is the existing phone `+41 78 636 02 63` on `supplied-20261203-b1-029` (Ferienwohnung La Scala), sourced from `https://bnb.ch/bb-la-scala-3095/`. Its role remains `public_contact_role_unverified` and review status remains `requires_confirmation`; it is not attributed to a confirmed owner.

The supplied candidates' source document IDs did not match any of the 420 archived documents inspected. The two original input files contain two phone contacts: La Scala (part of the 96 and already preserved above) and Kurhaus Praden (not part of the 96; excluded from the residential set as a whole guesthouse). No additional contact could be added to the 96. No contact was invented, and no agency or tourism-office contact was relabelled as an owner.

## Duplicate reconciliation

The previous audit states 18 exact-duplicate groups. Rechecking the current 549-record registry by locality, normalized display name, address, unit type, room count and area reproduces 16 groups (32 records) before remediation; one group was a pair of document excerpts, leaving 15 residential field-match groups (30 records). These are exact card-field matches, but the available evidence is generally a locality/category page rather than a unique dwelling-detail URL; no unique GWR dwelling EWID or explicit unit identifier was established. Consequently **zero groups were merged**. All 16 groups were flagged for identity review. The two-group discrepancy with the prior audit remains unresolved rather than being filled by guesswork.

## Source-backed data corrections

- Normalized 40 address strings containing listing-language prefixes.
- Cleared 2 address fields that contained a CHF price rather than a physical property address.
- Cleared 25 dwelling-area values that exactly repeated a source-labelled GWR building area (explicitly marked “not dwelling area”).
- Corrected 8 source-backed title/address/room mismatches.
- Preserved ambiguous units and added review flags instead of merging them by address alone.

## Excluded from the runtime residential registry

- `backup-c55a7e6ec923084b96` — Hapimag Resort Flims (flims): Complex-level resort record; no independently identified apartment or dwelling unit.
- `backup-3cea4088a8c7c5ed0b` — Alp Resort Ski In/Ski Out (laax): Complex-level resort record; no independently identified apartment or dwelling unit.
- `backup-926dc298a2312546d0` — Curnera I/6 (laax): GWR classifies the building as non-residential collective accommodation; no dwelling-level identity is evidenced.
- `backup-24e3da6c7cfdd500d5` — Peaks Place (laax): GWR classifies the building as a hotel; the card identifies the complex, not an independent dwelling.

The six excluded records are preserved, with their full evidence, in `data/immogr/registry/excluded-properties.jsonl`. The original 549-record backup is unchanged. None of the 96 new candidates was deleted.

## Remaining verification limits

- The 18-group count in the supplied audit could not be reproduced from the current live registry.
- No additional owner/landlord contacts were supported by the checked archived source documents.
- The 16 exact card-field-match groups still require dwelling-identity evidence before any merge.


Two additional records named `Excerpt` were excluded because their only source was a general business-model PDF and they did not identify residential units. Both records are preserved in the excluded-record JSONL.

## Delivery verification

- Core CI run 1824 passed (tests, type-check and production build) on commit `3936ef24afbd48572f6d80205c8c1d070b674555`; this run preceded the final two data-only excerpt exclusions.
- Render service `forge` deployed commit `0e13c80dbd8122454b21fe563ad14eef4628a067`; build succeeded and deployment status is `live`.
- Dedicated ImmoGR self-test workflow: `NOT_RUN` (no workflow-dispatch action available). Final registry and export were independently checked for valid JSONL, unique IDs, 96 retained new candidates, 543 registry cards and 543 export cards.
