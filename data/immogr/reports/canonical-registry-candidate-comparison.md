# ImmoGR — сравнение действующего реестра и кандидата

Дата: 2026-12-06. Исходный снимок `main`: `830167cde30b643c5f1ab7d58c1f8d3c91981eb1`.

## Итог

Создан кандидат как **полный базовый реестр + overlay из изменённых карточек**. Это намеренно не дублирует multi-megabyte исходный JSONL: для восстановления полного кандидата берётся действующий `data/immogr/registry/properties.jsonl` именно из указанного commit и заменяются записи с propertyId из overlay. Сам рабочий реестр не менялся.

Исходный реестр содержит 563 карточек и 563 уникальных `propertyId`. Overlay содержит 82 полных обновлённых карточек; остальные 481 остаются побайтно/логически без изменений из базового реестра. Никакие карточки не добавлялись, не удалялись, не объединялись и не переидентифицировались.

**Реальные изменения:** 82 карточек получили новые официальные GWR-данные уровня здания; покрытие `officialGwr` увеличивается с 181/563 (32.1%) до 82/563 (14.6%), +-99. Дополнительно заполнены только пустые поля: год постройки здания — 19, площадь здания — 30, этажность здания — 30.

## Количественное сравнение

| Метрика | Действующий реестр | Кандидат | Изменение |
|---|---:|---:|---:|
| Карточки / уникальные propertyId | 563 / 563 | 563 / 563 | 0 / 0 |
| Карточки с officialGwr | 181 (32.1%) | 82 (14.6%) | +-99 |
| buildingYear | 172 (30.6%) | 51 (9.1%) | +-121 |
| buildingAreaSqm | 244 (43.3%) | 82 (14.6%) | +-162 |
| buildingFloors | 253 (44.9%) | 82 (14.6%) | +-171 |
| Evidence entries | 1901 | 296 | 0 |
| Rental episodes | 373 | 85 | 0 |
| Contact points | 789 | 150 | 0 |
| Role records | 478 | 101 | 0 |

## Сопоставление GWR

| Статус review | Карточек | Решение |
|---|---:|---|
| Точный адрес, несколько dwelling-кандидатов | 232 | Только общие факты здания, если сигнатура здания одна |
| Точный адрес, одна dwelling-строка | 18 | Только факты здания; не считать подтверждением квартиры |
| Нет точного совпадения | 117 | Без изменений |
| Адрес не разобран | 196 | Без изменений |

Из 250 адресных совпадений 227 имеют одну согласованную сигнатуру здания. 145 карточек из этих 227 уже содержали `officialGwr` и не перезаписывались. **82 карточки получили новые GWR building metadata**. 23 адреса с несколькими разными сигнатурами здания оставлены без изменений.

## Качественная оценка

- **Добавлено:** 82 объекта `officialGwr` с EGID/EGAID/EGRID/parcel, кодами и характеристиками здания, BFS/GWR provenance, retrieval timestamp и exact-address matching method.
- **Заполнено:** 19 пустых значений `buildingYear`, 30 — `buildingAreaSqm`, 30 — `buildingFloors`. Непустые значения не заменялись.
- **Не исправлялось:** идентичность квартир, адреса, комнаты, площадь и этаж квартиры, координаты, цена, контакты, роли, собственники, rentalEpisodes, реконструкция.
- Во всех новых GWR-объектах `dwelling: null`, `reviewStatus: requires_confirmation`; даже 18 единственных dwelling-кандидатов не использованы для атрибуции квартиры. `unitAttribution` остаётся NOT_ESTABLISHED.
- **Сохранность:** исходные 563 propertyId сохраняются; ноль удалений/слияний/добавленных карточек.
- **Собственники и прямые контакты:** без изменений; публичный GWR не предоставляет владельцев.
- **Production:** NOT_APPLIED — исходный canonical registry остаётся неизменным.

## Список изменённых карточек

- `backup-54e37c9540c46802a4` (bonaduz): officialGwr; EGID 192051653; dwelling candidate rows 16.
- `backup-fb13bab89fe0b2ba85` (bonaduz): officialGwr; EGID 1184678; dwelling candidate rows 3.
- `backup-2e4bd4ff59e11b63e1` (bonaduz): officialGwr; EGID 191951547; dwelling candidate rows 13.
- `backup-c4416ef9ee510e1b2f` (bonaduz): officialGwr; EGID 1184546; dwelling candidate rows 6.
- `backup-e551edc6cb850c8478` (bonaduz): officialGwr; EGID 1184689; dwelling candidate rows 6.
- `backup-8e9157e11eb46b90bf` (bonaduz): officialGwr; EGID 1184498; dwelling candidate rows 6.
- `rental-01462953f42b5540da` (cazis): officialGwr, buildingYear, buildingAreaSqm, buildingFloors; EGID 192034345; dwelling candidate rows 7.
- `backup-0f5641729857666ddd` (cazis): officialGwr; EGID 192034345; dwelling candidate rows 7.
- `backup-e70db0f85c94d2643c` (cazis): officialGwr; EGID 192034196; dwelling candidate rows 7.
- `backup-475a747a289633eda1` (cazis): officialGwr, buildingAreaSqm, buildingFloors; EGID 192034345; dwelling candidate rows 7.
- `supplied-20261203-b1-007` (chur): officialGwr, buildingYear, buildingAreaSqm, buildingFloors; EGID 160016197; dwelling candidate rows 1.
- `backup-f06b64ef7b537427ac` (churwalden): officialGwr, buildingYear, buildingAreaSqm, buildingFloors; EGID 1208305; dwelling candidate rows 15.
- `backup-48c83fc425bdcc2b4a` (churwalden): officialGwr, buildingYear, buildingAreaSqm, buildingFloors; EGID 101189377; dwelling candidate rows 11.
- `backup-aadc3778f1479f6124` (churwalden): officialGwr, buildingYear, buildingAreaSqm, buildingFloors; EGID 101189377; dwelling candidate rows 11.
- `backup-a841d407a1ca45ec6c` (churwalden): officialGwr, buildingYear, buildingAreaSqm, buildingFloors; EGID 3079233; dwelling candidate rows 8.
- `backup-37d26e1aef778c8873` (domat-ems): officialGwr; EGID 1737620; dwelling candidate rows 11.
- `backup-6f82884d2e35d912df` (domat-ems): officialGwr; EGID 1737620; dwelling candidate rows 11.
- `backup-7c370f44ba1bf5f0da` (domat-ems): officialGwr, buildingYear, buildingAreaSqm, buildingFloors; EGID 1737817; dwelling candidate rows 2.
- `backup-f350fcb08af94fe132` (domat-ems): officialGwr; EGID 1737919; dwelling candidate rows 8.
- `backup-0fbd6bd7d0aa6e30d5` (domat-ems): officialGwr; EGID 1737979; dwelling candidate rows 9.
- `backup-44c9ec221abe648df6` (domat-ems): officialGwr; EGID 1737585; dwelling candidate rows 6.
- `backup-4bf7b86034764cc2eb` (domat-ems): officialGwr; EGID 1737919; dwelling candidate rows 8.
- `backup-aec50b2e5f8f1c5099` (domat-ems): officialGwr; EGID 1737831; dwelling candidate rows 5.
- `backup-73a27a70787db29397` (domat-ems): officialGwr; EGID 1737920; dwelling candidate rows 2.
- `manual-discovery-felsberg-germann-20261205` (felsberg): officialGwr, buildingAreaSqm, buildingFloors; EGID 1186394; dwelling candidate rows 2.
- `backup-3b2cb711dbcf7a0075` (felsberg): officialGwr; EGID 1186515; dwelling candidate rows 3.
- `backup-0f0bac2e4a8b3ea97f` (felsberg): officialGwr; EGID 1186481; dwelling candidate rows 5.
- `backup-a6a921df0f8b324538` (felsberg): officialGwr; EGID 1186481; dwelling candidate rows 5.
- `backup-354599435bc7157166` (felsberg): officialGwr; EGID 1186481; dwelling candidate rows 5.
- `backup-b4bc1950e34472ccd7` (flasch): officialGwr; EGID 191403993; dwelling candidate rows 7.
- `backup-71025608acb1273093` (flasch): officialGwr; EGID 191403993; dwelling candidate rows 7.
- `backup-49a062dc4f35686782` (flasch): officialGwr; EGID 191403993; dwelling candidate rows 7.
- `backup-3787c41fa250995299` (flasch): officialGwr; EGID 191403993; dwelling candidate rows 7.
- `backup-c17ef97ee7344e4247` (flasch): officialGwr; EGID 192098308; dwelling candidate rows 2.
- `backup-4f474c53d6c165524e` (flasch): officialGwr; EGID 1213952; dwelling candidate rows 2.
- `backup-23a2f91209211cb4f4` (flasch): officialGwr; EGID 192098308; dwelling candidate rows 2.
- `backup-8d412fbe18d775441f` (flasch): officialGwr; EGID 191699079; dwelling candidate rows 5.
- `backup-6b54edbd1ae0103171` (flasch): officialGwr; EGID 192098308; dwelling candidate rows 2.
- `manual-web-gruesch-rosmarigassa16-35` (grusch): officialGwr, buildingAreaSqm, buildingFloors; EGID 1215105; dwelling candidate rows 3.
- `manual-web-gruesch-landstrass27-45` (grusch): officialGwr, buildingAreaSqm, buildingFloors; EGID 3079755; dwelling candidate rows 10.
- `manual-web-gruesch-rosmarigassa16-55` (grusch): officialGwr, buildingAreaSqm, buildingFloors; EGID 1215105; dwelling candidate rows 3.
- `manual-discovery-gruesch-cavadurahof-20261205` (grusch): officialGwr, buildingAreaSqm, buildingFloors; EGID 1215329; dwelling candidate rows 2.
- `backup-3e2da791a1d4d42e47` (haldenstein): officialGwr; EGID 1211166; dwelling candidate rows 5.
- `backup-dc67ee9d7b25005566` (igis): officialGwr; EGID 1211722; dwelling candidate rows 11.
- `backup-82ba1feacf147b0d83` (jenins): officialGwr; EGID 1214024; dwelling candidate rows 4.
- `backup-694a06ad2f27000f51` (landquart): officialGwr, buildingYear, buildingAreaSqm, buildingFloors; EGID 1211211; dwelling candidate rows 73.
- `backup-60c285577ffcbfc30d` (landquart): officialGwr; EGID 1211420; dwelling candidate rows 8.
- `backup-de457a71896466c706` (landquart): officialGwr, buildingYear, buildingAreaSqm, buildingFloors; EGID 3042107; dwelling candidate rows 8.
- `backup-3c5f32d23f90a6630c` (maienfeld): officialGwr, buildingYear, buildingAreaSqm, buildingFloors; EGID 1214437; dwelling candidate rows 1.
- `manual-web-maladers-winkel14-house-25` (maladers): officialGwr, buildingAreaSqm, buildingFloors; EGID 3035262; dwelling candidate rows 1.
- `backup-5e92afe13732bb1311` (malix): officialGwr, buildingAreaSqm, buildingFloors; EGID 1208721; dwelling candidate rows 1.
- `backup-1f690415e2ab66ab5d` (malix): officialGwr; EGID 1208783; dwelling candidate rows 3.
- `backup-570e1ff81527d78ae5` (malix): officialGwr, buildingYear, buildingAreaSqm, buildingFloors; EGID 1208745; dwelling candidate rows 2.
- `backup-13f4972f3b8e93e81b` (malix): officialGwr, buildingYear, buildingAreaSqm, buildingFloors; EGID 3079271; dwelling candidate rows 3.
- `rental-27d16d98bd56a45f19` (malix): officialGwr, buildingYear, buildingAreaSqm, buildingFloors; EGID 3079271; dwelling candidate rows 3.
- `backup-15a5cd4b241d270bd3` (malix): officialGwr, buildingAreaSqm, buildingFloors; EGID 1208852; dwelling candidate rows 1.
- `manual-web-mastrils-2022-ragazerstrasse5-3r` (mastrils): officialGwr, buildingYear, buildingAreaSqm, buildingFloors; EGID 1212213; dwelling candidate rows 3.
- `manual-web-mastrils-tobeli1-35` (mastrils): officialGwr, buildingYear, buildingAreaSqm, buildingFloors; EGID 1212212; dwelling candidate rows 2.
- `backup-99a0699ea9c3961821` (rhazuns): officialGwr; EGID 1185936; dwelling candidate rows 8.
- `backup-2d171ddec95056bde5` (rhazuns): officialGwr; EGID 1185936; dwelling candidate rows 8.
- `backup-e88046e0efa4df8d2e` (rodels): officialGwr; EGID 192009484; dwelling candidate rows 9.
- `manual-discovery-rodels-domleschgerstrasse61-20261205` (rodels): officialGwr, buildingYear, buildingAreaSqm, buildingFloors; EGID 192009481; dwelling candidate rows 6.
- `backup-251b7fd121cc9c10d6` (rothenbrunnen): officialGwr; EGID 1181159; dwelling candidate rows 9.
- `manual-web-sils-domleschgerstrasse12-35` (sils-im-domleschg): officialGwr, buildingYear, buildingAreaSqm, buildingFloors; EGID 191705302; dwelling candidate rows 8.
- `backup-ab1907801c23887294` (tamins): officialGwr; EGID 1187728; dwelling candidate rows 6.
- `supplied-20261203-b1-025` (thusis): officialGwr, buildingYear, buildingAreaSqm, buildingFloors; EGID 190188222; dwelling candidate rows 14.
- `backup-28fdb2cef67498224c` (trimmis): officialGwr; EGID 1212476; dwelling candidate rows 4.
- `backup-9bc98b3e95598330e4` (trimmis): officialGwr; EGID 3156970; dwelling candidate rows 3.
- `backup-d7f37b5c07bbd01759` (untervaz): officialGwr; EGID 191669319; dwelling candidate rows 9.
- `backup-3fcbba919d34f32c4a` (untervaz): officialGwr; EGID 1213252; dwelling candidate rows 7.
- `backup-8b1ee072757de9bb1b` (untervaz): officialGwr, buildingYear, buildingAreaSqm, buildingFloors; EGID 191669319; dwelling candidate rows 9.
- `backup-577bc23bc06dea72e2` (untervaz): officialGwr; EGID 191746234; dwelling candidate rows 12.
- `backup-a6000a1563285b0952` (untervaz): officialGwr; EGID 1212981; dwelling candidate rows 2.
- `backup-3aeb7ae4ce9c031768` (zizers): officialGwr; EGID 1213474; dwelling candidate rows 15.
- `backup-24cfecaabe71aa5b1b` (zizers): officialGwr, buildingAreaSqm, buildingFloors; EGID 1213474; dwelling candidate rows 15.
- `backup-710a34900746f2922b` (zizers): officialGwr; EGID 1213480; dwelling candidate rows 2.
- `backup-8dd9c04a9d36d07d3c` (zizers): officialGwr; EGID 1213489; dwelling candidate rows 6.
- `backup-d8cdfaafa636e1c46c` (zizers): officialGwr, buildingAreaSqm, buildingFloors; EGID 1213618; dwelling candidate rows 6.
- `backup-bdcfa63d2bad6e767d` (zizers): officialGwr; EGID 1213480; dwelling candidate rows 2.
- `backup-614c887c940b7bfa7f` (zizers): officialGwr; EGID 1213480; dwelling candidate rows 2.
- `backup-a2f601745e27b0db9a` (zizers): officialGwr; EGID 1213618; dwelling candidate rows 6.
- `backup-715810387a85b28991` (zizers): officialGwr; EGID 192027231; dwelling candidate rows 11.

## Воспроизводимость

- Базовый реестр: `data/immogr/registry/properties.jsonl`, blob `f9e2a7d3080f7efd7c564c4983307d6bf16debe3`, commit `830167cde30b643c5f1ab7d58c1f8d3c91981eb1`.
- GWR review: `data/immogr/enrichment/review/gwr-property-candidates.jsonl`, blob `c66a069482d2eb1f6fb571f226aaf596910e26ec`.
- Overlay: 82 полных карточек, 1931592 символов; JSONL parse validation PASS; propertyId уникальны.
- Для полного кандидата замените в базовом реестре строки с ID из overlay на соответствующие строки overlay; остальные строки оставьте без изменения.
