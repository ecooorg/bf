# ImmoGR — discovery in localities with fewer than 10 cards
**Research date:** 2026-12-05  
**Rental-history window:** 2006–2026  
**Mode:** bounded manual public-web research; no outreach or enquiries.

## Outcome

Five additional residential rental candidates were independently identified in four low-count localities. They are staged in `data/immogr/discovery/low-count-localities-2026-12-05.jsonl` and are integrated additively by `scripts/immogr-integrate-discovery-batch.mjs` when the compact-render workflow runs.

| Locality | Before | Added | Expected after | Candidate |
|---|---:|---:|---:|---|
| Felsberg | 9 | 1 | 10 | Ferienwohnung Germann, Sägenstrasse 29 |
| Grüsch | 6 | 1 | 7 | Ferienwohnung Cavadurahof, Cavadurastrasse 8 |
| Malans | 9 | 1 | 10 | Haus Meierhüsli studio, Löwengasse 6 |
| Rodels | 4 | 2 | 6 | Haus Noains; Domleschgerstrasse 61 attic apartment |

Counts are expected canonical card counts, not verified unique ownership counts. The cards retain separate `propertyId` values. No existing record was merged or overwritten.

## New property records

1. **Felsberg — Ferienwohnung Germann.** A separate 2-room apartment in a detached house, separate entrance, kitchenette, bedroom, shower/WC and garden seating. Published short-stay prices CHF 500–600/week for two; shorter or longer stays by request. Public host names Renate and Beat Germann, two telephone numbers and email are listed by Chur Tourism. Legal ownership is not independently verified.  
   Primary source: https://shop.churtourismus.ch/CHUR/ukv/house/TDS00020011528951705  
   Public contact cross-check: https://www.chur.graubuenden.ch/de/buchen/unterkuenfte/langzeitvermieter

2. **Grüsch — Ferienwohnung Cavadurahof.** Official Prättigau/Graubünden tourism catalogue entry at Cavadurastrasse 8, with a five-bed holiday-apartment offer in a 1994 chalet. The house has two apartments and the ground-floor unit is occasionally used by the owners. The exact rented unit/floor and the scope of the published 132 m² figure are therefore flagged for review rather than guessed. Public hosts Lorenz and Maria Beck; listing phone published.  
   Primary source: https://www.graubuenden.ch/de/beherbergung/ferienwohnung-cavadurahof  
   Booking catalogue/contact: https://shop.graubuenden.ch/Praettigau/ukv/house/TDS00020010352940249

3. **Malans — Haus Meierhüsli.** Self-contained 30 m² studio at Löwengasse 6, private entrance and patio, 1–2 persons, minimum two nights; catalogue shows a CHF 100 starting price. This is not the existing Malans card at Löwengasse 1; the addresses are distinct. No property-specific public host contact was present in the sources checked.  
   Primary source: https://shop.heidiland.com/Heidi/ukv/house/TDS00020010680528637?lang=en  
   Corroboration: https://www.graubuenden.ch/de/beherbergung/haus-meierhuesli-ferienwohnung-0

4. **Rodels — Haus Noains.** Official Viamala catalogue lists one online-bookable, 6-bed, 4-room attic apartment, 85 m², three bedrooms, kitchen and living/dining area. Street address is not published. The catalogue classifies the host category as private owner but publishes only the Viamala booking-office number; that number is explicitly stored as intermediary-only, not as an owner contact.  
   Source: https://shop.graubuenden.ch/Viamala/ukv/house/TDS00020010555528227

5. **Rodels — Domleschgerstrasse 61.** A 4.5-room, 112 m² attic apartment in the 2025 Quattro development; 2026 rental offer at CHF 3,030 gross/month. The project page explicitly says the unit may be used as a holiday apartment as well as a primary residence. Address number 61 is kept separate from existing Rodels cards at number 59. Nocasa Partner AG is an intermediary, not an owner attribution.  
   Primary project/listing page: https://www.erstbezug.ch/immobilie/wohnung/mieten/rodels/neubau-einzigartige-dachwohnung-mit-aussicht-als-ferienwohnung-moeglich/  
   Secondary listing corroboration: https://immomax.ch/de/listing/einzigartige-dachwohnung-mit-aussicht-auch-als-ferienwohnu-82d87a8e36

## Non-standard source families and methods used

- Regional destination catalogues and bookable host records: Chur Tourismus, Prättigau/Graubünden Ferien, Heidiland and Viamala.
- Long-term-rental page of Chur Tourism cross-checked against a separate short-stay apartment record.
- Tourism catalogue entry fields were inspected for accommodation type, independent-unit layout, address, host attribution, stay minimums, weekly/nightly prices and booking status.
- Project-specific new-build page was used where it explicitly described both long-term residential letting and holiday-apartment permission; a second syndicated copy was only corroboration.
- State Archive Graubünden / Porta Cultura and the archive-information system were checked as archival discovery infrastructure. A Trin dossier for Ferienhaus Purcs-Calrignas (1995–1998) is a building/planning archive lead, not proof of rental during 2006–2026, and was not admitted as a rental property.
- Search-engine results were used to locate and navigate these non-portal sources, not as evidence by themselves.

## Bounded searches with no additional qualified candidate in this pass

The grouped locality searches covered Araschgen, Domleschg, Felsberg, Grüsch, Haldenstein, Igis, Jenins, Maladers, Malans, Malix, Mastrils, Passugg, Praden, Pratval, Reichenau, Rhäzüns, Rodels, Rothenbrunnen, Says, Scharans, Sils im Domleschg, St. Peter, Summaprada, Tamins, Trimmis, Trin, Trin Digg and Trin Mulin. The five records above were the additional defensible leads from this bounded pass; for the other localities, no additional property-specific record with adequate public rental evidence was established in the queries/pages checked. This is not a claim that no rental properties exist.

A Tamins Bed & Breakfast entry describes a single room, not a self-contained residential unit, and was not admitted. Existing cards for Alti Sagi (Haldenstein), Ferienresidenz von Planta (Pratval), Casa Hirundella / Abitaziun Patgific (Trin Mulin), and other same-address candidates were not duplicated.

## Review flags / limitations

- Rental-history exact start/end dates are absent from several active tourism catalogue pages; the current catalogue offer is preserved as rental evidence, not assigned an invented date.
- Hosts and booking contacts are not assumed to be legal owners.
- Cavadurahof requires unit-level clarification because two apartments share one building.
- Haus Noains has no public street number and only an intermediary booking-office phone.
- Domleschgerstrasse 61 has a named agency in syndicated listing material, not a verified owner.
- No calls, messages, booking attempts or enquiry forms were submitted.
- This pass is not exhaustive archival OCR of every historical brochure or Wayback snapshot. Those remain open source families for subsequent work.
