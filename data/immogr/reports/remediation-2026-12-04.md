# ImmoGR canonical registry remediation — 2026-12-04

## Outcome

The audit report's main corruption findings were confirmed in the persisted canonical registry. The source report is partial (Araschgen–Laax only), so only defects supported by canonical record fields and attached evidence were changed. Ambiguous same-address candidates were retained for manual review rather than merged without the required identity evidence.

## Canonical changes

- Removed aggregate multi-property rows for Chur/Brändligasse 36, Churwalden/Grasch 14, Flims/Via La Quadra 6 and Fläsch/Ausserdorf 1 from runtime cards; full rows remain in `excluded-properties.jsonl` with reasons.
- Removed the addressless duplicate Caluori row and the Fanas candidate from the Grüsch section; retained them in the exclusion ledger.
- Corrected Bonaduz/Dorfstrasse 34 title and removed aliases/agency contacts belonging to other offers.
- Removed Felsberg one-room card's contacts and aliases copied from the three-room Bahnhofstrasse 4 apartment.
- Removed unlinked contacts for Alexanderstrasse 25 (parking facility/telephone directory), Belmontstrasse 1 (tourism-guide business entry), Via Caguils 16 AB (telephone directory), Via Nova 39 (butcher business) and Tircal 1 (municipal footer).
- Corrected the Tircal 1 / Via Fravi 5 title/address mix-up and retained the distinct units as separate records.
- Cleared dwelling-area fields where source evidence identifies the value as GWR building area or CHF/m²/year. The raw value remains in `areaSqmReported` for audit. A one-room 120 m² Felsberg outlier is also reported, not asserted as verified dwelling area.
- Removed cross-address aliases on Jenins/Oberdorf 6 and Grüsch/Grillplatz 10; merged the two Grillplatz 10 records only after locality, full address, rooms and area matched exactly.
- Deduplicated repeated contact values while preserving source provenance.

## Source-of-truth architecture

- `data/immogr/registry/properties.jsonl` is the only card source.
- Application screen, saved-card API and compact HTML are derived only from that registry. Locality staging is no longer a read fallback.
- `data/immogr-properties-compact.html` is the only derived card file retained.
- Retired `data/PROPERTY_CARDS_ARCHIVE_401.md`, `data/immogr-properties-607.html` and `data/immogr/saved-cards.json`.
- Render PostgreSQL ImmoGR card tables were empty at inspection; no production data was migrated or deleted there.

## Additional full-registry audit

The uploaded report covers only the available catalogue excerpt from Araschgen to Laax. A separate pass over the complete canonical registry found additional structural defects outside that excerpt:

- Excluded 63 whole multi-unit building-level candidates that do not identify a specific rental dwelling. Their source records remain in the exclusion ledger.
- Excluded 164 title-only records with no postal address, room count, rent/price or dwelling area. This includes under-specified accommodation names; they remain available for manual review, not as live cards.
- Normalized review metadata from `требует подтверждение` to `требует подтверждения`. The schema has one consistent `reviewStatusRaw` key; no alternate misspelled key was found.
- Removed GWR default year `1900` from the verified building-year field for Domat/Ems/Tircal 1, preserving the source evidence and adding an explicit review flag.
- Added review flags for Domat/Ems/Via Concordia 2 and Via Padrusa 7 because the GWR single-dwelling building class conflicts with the apartment-style listing description. The records were not silently merged or reclassified.

Final counts after this pass: **365 canonical residential cards**, **246 unique exclusion-audit records**, and **365 cards in the compact HTML across all 45 locality sections**.

## Remaining review cases

- Domat/Ems Via Nitscholas and Felsberg's addressless one-room candidates remain separate because a full address/unit identity is missing.
- Domat/Ems Reichenauerstrasse 32 candidates (68 m² vs 73 m²), Chur Sägenstrasse 28 candidates (2.5 vs 3.5 rooms) and Fläsch Ausserdorf 1 candidates with different room counts remain separate; shared address alone is not sufficient to merge.
- Source-locality mismatches such as Bonaduz/Rothenbrunnen and Igis/Mastrils remain explicitly flagged where the property's own address supports the canonical locality.
