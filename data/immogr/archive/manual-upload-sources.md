# Owner manual-upload sources — ImmoGR

This is a retrieval list, not a claim that the linked brochures are complete for 2006–2026. Save PDFs that the owner is entitled to keep under `data/immogr/archive/manual_uploads/`; keep the locality name in each filename. Prefer searchable PDFs with a text layer. The manual-upload parser assigns locality only from the filename. For regional/multi-town guides, each extracted entry must also carry the target locality name or postal code; otherwise it is not assigned. Dated residential accommodation entries become `needs_review` candidates in `properties.jsonl`.

## Tschiertschen

- Current official accommodation directory with individual Ferienwohnungen: https://shop.churtourismus.ch/Tschiertschen/ukv (the current directory is evidence/discovery only; request archived yearly editions for 2006–2026).
- Official brochures (current Winter 2025/26, Summer 2025, guest information; request archived editions 2006–2026 from Info Tschiertschen-Praden): https://www.tschiertschen.ch/de/service/information/broschueren
- Direct Winter 2025/26 brochure covering Tschiertschen and Praden: https://www.tschiertschen.ch/sites/tschiertschen/files/2025-09/tschiertschen_winter_broschuere_2025-2026.pdf
- Winter Guide 2023/24 (regional accommodation index includes Tschiertschen): https://www.chur.graubuenden.ch/sites/chur/files/2023-10/Winter%20Guide%202324_final.pdf
- Owner upload filename example: `tschiertschen_2023-24_winter_guide.pdf`

## Praden

- Current regional accommodation directory includes at least a Praden Ferienwohnung entry; filter/inspect the Tschiertschen/Praden locality section: https://shop.churtourismus.ch/Tschiertschen/ukv (current listing is not a substitute for historical editions).
- Kurhaus Praden official profile (26-person group accommodation; context only, not a residential-unit candidate): https://www.tschiertschen.ch/de/uebersicht-unterkuenfte/kurhaus-praden
- Official Tschiertschen-Praden brochures page (request separate historic Praden accommodation/gastgeber lists for 2006–2026): https://www.tschiertschen.ch/de/service/information/broschueren
- Tourism-office contact for historical editions: https://www.tschiertschen.ch/de/service/ueber-uns/kontakt
- Owner upload filename example: `praden_2025_ferienwohnungen.pdf` (request the actual private Ferienwohnung/Ferienhaus directory; do not use the Kurhaus group-accommodation page as a residential listing)

## Passugg

- No verified public 2006–2026 catalogue of independent residential Ferienwohnungen/Ferienhäuser in Passugg was found in this pass. Do not upload EHL school-hotel/student-room brochures as residential-property evidence. Ask Chur Tourismus whether any private accommodation directories existed for Passugg during 2006–2026.
- EHL Passugg Campus Directives (2026; institutional school-hotel context only, not independent residential units): https://info.ehl.edu/hubfs/DL_Docs/EHL_SSTH_CampusDirectives_Passugg.pdf
- EHL New Student Guide (2023; institutional campus/hotel context only): https://info.ehl.edu/hubfs/web/docs/EHL-New-Student-Guide-Passugg.pdf
- EHL Passugg Professional Path brochure (2025; school-hotel context only): https://info.ehl.edu/hubfs/DL_Docs/EHL-HF-Brochure-EN.pdf.pdf
- EHL Passugg HoKo brochure (2026; school-hotel/student accommodation context, not a residential-unit catalogue): https://info.ehl.edu/hubfs/DL_Docs/Brochure-HOKO-DE.pdf
- EHL accommodation portal (may require owner/institution login; institutional school-hotel rooms only, not independent residential apartments): https://housing.ssth.ch/StarRezPortalXPassugg/FEE1E476/33/373/Home-Home
- EHL history of the Passugg hotel/school site: https://passugg.ehl.edu/de/ueber-uns/geschichte
- EHL Campus Passugg current facts (225 students live on campus; around 160 single/double rooms, school hotel and student villages): https://passugg.ehl.edu/en/campus
- Owner upload filename examples: `passugg_2023_ehl_student_guide.pdf`, `passugg_2026_ehl_hoko.pdf`

## Chur

- Chur Summer Guide 2023 is the strongest directly downloadable catalogue located in this pass: pages 48–50 include named accommodation and Ferienwohnungen in Chur; upload the complete PDF, then locality filtering must retain only Chur entries: https://www.chur.graubuenden.ch/sites/chur/files/2023-03/prospekt_sommer-guide-chur_2023.pdf
- Chur Tourismus accommodation directory (March 2024; hotels and room counts, context only—not residential apartment candidates): https://www.chur.graubuenden.ch/sites/chur/files/2024-03/uebernachten-in-chur_hotels.pdf
- Chur Summer Guide 2023 (accommodation section pages 48–51; regional guide, only entries explicitly located in Chur/7000 are eligible): https://www.chur.graubuenden.ch/sites/chur/files/2023-03/prospekt_sommer-guide-chur_2023.pdf
- Chur begeistert 2024 (page 9 lists hotel partners plus Ferienwohnung Caluori, Guest House Chur and Solution-Grischun Apartments): https://www.chur.graubuenden.ch/sites/chur/files/2024-05/chur-begeistert-web.pdf
- Current Chur guest-card accommodation partners (separates Ferienwohnungen/Appartements from hotels): https://www.chur.graubuenden.ch/de/angebot/gaestekarte-chur
- Chur Winter Guide 2023/24 (accommodation index): https://www.chur.graubuenden.ch/sites/chur/files/2023-10/Winter%20Guide%202324_final.pdf
- Chur Tourismus sales manual (accommodation section): https://www.chur.graubuenden.ch/sites/chur/files/d7/generic_files/verkaufshandbuch_-_sales_manual.pdf
- Current Chur Tourismus accommodation directory: https://www.chur.graubuenden.ch/de/unterkuenfte
- Owner upload filename examples: `chur_2024_uebernachten.pdf`, `chur_2023_sommer_guide.pdf`

## Important scope and rights notes

- The inventory has 161 `manual_review` sources, but most are not accommodation catalogues: 35 Wikipedia pages, 24 Commons image records, 23 museum/photo records, plus bibliographic and audiovisual records. These should not be bulk-downloaded into the property catalogue.
- Porta Cultura and Rätisches Museum image records remain metadata-only unless the relevant reuse permission is established. Do not upload restricted images as property evidence.
- The SWA Hotel Pension Jäger dossier is dated 1945–46, outside the 2006–2026 research period, and a similarly named owner PDF is already present. It is not a priority upload.
- The five existing owner PDFs remain in `manual_uploads`: `Geschichte_Praden.pdf`, `Geschichte_Tschiertschen.pdf`, the two Rätisches Museum annual reports, and `Tschiertschen Hotel Pension Jäger.pdf`. Only filenames containing a locality token are routed. The museum reports named only `JB23`/`JB24` are deliberately unassigned; issue numbers do not establish locality. `Tschiertschen Hotel Pension Jäger.pdf` is pre-period and hotel-only, so it does not create residential candidates.
- To complete the target period, request the missing annual/seasonal `Unterkunftsverzeichnis` / `Gastgeberverzeichnis` editions for each locality, ideally one PDF per year or season from 2006 through 2026. Rename each locality-specific file with the locality token before placing it in the folder. For Passugg, request private Ferienwohnung/Ferienhaus listings if any exist; EHL school-hotel room lists are contextual only. For Praden, request private Ferienwohnung/Ferienhaus directories rather than group-accommodation profiles. For any regional brochure, upload the complete PDF only if the locality is explicit in each relevant entry, or split out the locality-specific pages first.
