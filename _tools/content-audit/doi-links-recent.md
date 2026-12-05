# Recent publication link audit

Scope: personal-site publications dated 2022 or later, excluding Submitted manuscripts. Checked 5 December 2026.

## Findings

- All 15 DOI values are registered, identify the intended papers, and return an initial HTTP 302 redirect from doi.org to the publisher. No broken DOI or resolver 404 was found.
- Crossref returned HTTP 200 for all 15 records; titles and author order match after punctuation/case/spacing normalization.
- Final GET responses: Springer 200 (2), IEEE 202 (9), and MDPI/World Scientific 403 (4). The IEEE pages show a JavaScript anti-bot challenge; the 403 pages show Access Denied or a challenge. These access restrictions are not treated as invalid DOI values.
- DOI values were retained. Each paper now also has an explicit IEEE or Publisher button pointing to its verified publisher URL. The lab site uses its existing native `url_source` / Source button.
- ICNR 2026 had no source DOI. Its official program PDF returns HTTP 200 and confirms paper ID263, the exact title, and four authors on actual PDF page 59 (printed page 58). Both sites now link to that program and include those verified authors. No DOI or individual paper page was verified; this is not a claim that none exists.

## Every link checked

| Source file | DOI GET → publisher HTTP | Verified final article/program URL | Identity / action |
| --- | --- | --- | --- |
| `2022jmmb-sleepmonitoring.md` | 302 → 403 | [Official link](https://www.worldscientific.com/doi/10.1142/S0219519422400231) | Title + author order match; DOI retained; Publisher link added |
| `2023actuator-skwon-fingerprosthesis.md` | 302 → 403 | [Official link](https://www.mdpi.com/2076-0825/12/12/434) | Title + author order match; DOI retained; Publisher link added |
| `2023jner-wsshin-afo.md` | 302 → 200 | [Official link](https://link.springer.com/article/10.1186/s12984-023-01261-1) | Title + author order match; DOI retained; Publisher link added |
| `2024access-skwon-clutch.md` | 302 → 202 | [Official link](https://ieeexplore.ieee.org/document/10786196/) | Title + author order match; DOI retained; IEEE link added |
| `2024aim-wsshin-gearbox.md` | 302 → 202 | [Official link](https://ieeexplore.ieee.org/document/10637046/) | Title + author order match; DOI retained; IEEE link added |
| `2024applied-skwon-emgnalysis.md` | 302 → 403 | [Official link](https://www.mdpi.com/2076-3417/14/23/11119) | Title + author order match; DOI retained; Publisher link added |
| `2025jner-skwon-botoxrehab.md` | 302 → 200 | [Official link](https://link.springer.com/article/10.1186/s12984-025-01584-1) | Title + author order match; DOI retained; Publisher link added |
| `2025tmech-wsshin-vsa.md` | 302 → 202 | [Official link](https://ieeexplore.ieee.org/document/10819944/) | Title + author order match; DOI retained; IEEE link added |
| `2025ur-stpark-airknee.md` | 302 → 202 | [Official link](https://ieeexplore.ieee.org/document/11078079/) | Title + author order match; DOI retained; IEEE link added |
| `2026access-skwon-handexo.md` | 302 → 202 | [Official link](https://ieeexplore.ieee.org/document/11457865/) | Title + author order match; DOI retained; IEEE link added |
| `2026access-skwon-hipexo.md` | 302 → 202 | [Official link](https://ieeexplore.ieee.org/document/11450369/) | Title + author order match; DOI retained; IEEE link added |
| `2026aim-wsshin-gearbox.md` | 302 → 202 | [Official link](https://ieeexplore.ieee.org/document/11658147/) | Title + author order match; DOI retained; IEEE link added |
| `2026icnr-skwon-emgclassification.md` | No source DOI; program GET 200 | [Official link](https://2026.icneurorehab.org/wp-content/uploads/2026/09/ICNR2026_PROGRAM_booklet_v2.1-45.7-MB.pdf#page=59) | Program ID263 title + 4 authors verified; Program link added |
| `2026sensors_fingertip.md` | 302 → 403 | [Official link](https://www.mdpi.com/1424-8220/26/15/4756) | Title + author order match; DOI retained; Publisher link added |
| `2026tmech-armsupport-tsa.md` | 302 → 202 | [Official link](https://ieeexplore.ieee.org/document/11494333/) | Title + author order match; DOI retained; IEEE link added |
| `2026ur-swkim-ssin.md` | 302 → 202 | [Official link](https://ieeexplore.ieee.org/document/11626810/) | Title + author order match; DOI retained; IEEE link added |

## Evidence

### `2022jmmb-sleepmonitoring.md`

- [Crossref registration](https://api.crossref.org/works/10.1142/S0219519422400231) and [DOI resolver](https://doi.org/10.1142/S0219519422400231).
- Recorded final GET URL: `https://www.worldscientific.com/doi/10.1142/S0219519422400231` (HTTP 403).
- [publisher](https://www.worldscientific.com/doi/10.1142/S0219519422400231): Resolver and Crossref resource agree. Direct publisher fetch challenged with HTTP 403; Crossref supplies matching title and all four authors.

### `2023actuator-skwon-fingerprosthesis.md`

- [Crossref registration](https://api.crossref.org/works/10.3390/act12120434) and [DOI resolver](https://doi.org/10.3390/act12120434).
- Recorded final GET URL: `https://www.mdpi.com/2076-0825/12/12/434` (HTTP 403).
- [publisher](https://www.mdpi.com/2076-0825/12/12/434): Publisher page read by web tool: exact title, eight authors, DOI and 23 November 2023 match.

### `2023jner-wsshin-afo.md`

- [Crossref registration](https://api.crossref.org/works/10.1186/s12984-023-01261-1) and [DOI resolver](https://doi.org/10.1186/s12984-023-01261-1).
- Recorded final GET URL: `https://link.springer.com/article/10.1186/s12984-023-01261-1` (HTTP 200).
- The Springer redirect included an anonymous `cookies_not_supported` query; the returned page still contained the correct article title. The stable article URL, without transient query parameters, is used on the sites.
- [PubMed](https://pubmed.ncbi.nlm.nih.gov/37864265/): Title, all seven authors, DOI, date and journal match.
- [publisher-pdf](https://jneuroengrehab.biomedcentral.com/counter/pdf/10.1186/s12984-023-01261-1): Title and author list match the publisher PDF.

### `2024access-skwon-clutch.md`

- [Crossref registration](https://api.crossref.org/works/10.1109/ACCESS.2024.3513353) and [DOI resolver](https://doi.org/10.1109/ACCESS.2024.3513353).
- Recorded final GET URL: `https://ieeexplore.ieee.org/document/10786196/` (HTTP 202).
- [author-institution](https://scholarworks.sookmyung.ac.kr/item/00227e9f-a01e-4e55-955b-4c412cc25b28): Title, six authors in order and DOI match.
- [publisher](https://ieeexplore.ieee.org/document/10786196/): Web tool displays JavaScript / verify-you-are-not-a-robot interstitial.

### `2024aim-wsshin-gearbox.md`

- [Crossref registration](https://api.crossref.org/works/10.1109/AIM55361.2024.10637046) and [DOI resolver](https://doi.org/10.1109/AIM55361.2024.10637046).
- Recorded final GET URL: `https://ieeexplore.ieee.org/document/10637046/` (HTTP 202).
- [publisher](https://ieeexplore.ieee.org/document/10637046/): Crossref canonical publisher resource. Web tool displays JavaScript / verify-you-are-not-a-robot interstitial. Crossref exact title and all three authors match.

### `2024applied-skwon-emgnalysis.md`

- [Crossref registration](https://api.crossref.org/works/10.3390/app142311119) and [DOI resolver](https://doi.org/10.3390/app142311119).
- Recorded final GET URL: `https://www.mdpi.com/2076-3417/14/23/11119` (HTTP 403).
- [publisher](https://www.mdpi.com/2076-3417/14/23/11119): Web tool reads exact title, four authors and DOI. Publication date is 28 November 2024; site source uses 27 November. Date not changed in link-focused task.

### `2025jner-skwon-botoxrehab.md`

- [Crossref registration](https://api.crossref.org/works/10.1186/s12984-025-01584-1) and [DOI resolver](https://doi.org/10.1186/s12984-025-01584-1).
- Recorded final GET URL: `https://link.springer.com/article/10.1186/s12984-025-01584-1` (HTTP 200).
- The Springer redirect included an anonymous `cookies_not_supported` query; the returned page still contained the correct article title. The stable article URL, without transient query parameters, is used on the sites.
- [publisher](https://link.springer.com/article/10.1186/s12984-025-01584-1): Publisher article title, all five authors, date 2025-03-06, volume 22 and article 50 agree with source.

### `2025tmech-wsshin-vsa.md`

- [Crossref registration](https://api.crossref.org/works/10.1109/TMECH.2024.3517540) and [DOI resolver](https://doi.org/10.1109/TMECH.2024.3517540).
- Recorded final GET URL: `https://ieeexplore.ieee.org/document/10819944/` (HTTP 202).
- [author-institution](https://biorobotics.kaist.ac.kr/our-actively-controllable-variable-transmission-published-in-ieee-tmech/): Author laboratory lists the same title, all five authors and IEEE document 10819944.

### `2025ur-stpark-airknee.md`

- [Crossref registration](https://api.crossref.org/works/10.1109/UR65550.2025.11078079) and [DOI resolver](https://doi.org/10.1109/UR65550.2025.11078079).
- Recorded final GET URL: `https://ieeexplore.ieee.org/document/11078079/` (HTTP 202).
- [official-conference](https://2025.ubiquitousrobots.org/): Official conference search result lists AIRKNEE title and Park S., Shin W., Ahn B., Kwon S. Crossref supplies matching complete names and the IEEE document 11078079.

### `2026access-skwon-handexo.md`

- [Crossref registration](https://api.crossref.org/works/10.1109/ACCESS.2026.3678939) and [DOI resolver](https://doi.org/10.1109/ACCESS.2026.3678939).
- Recorded final GET URL: `https://ieeexplore.ieee.org/document/11457865/` (HTTP 202).
- [author-institution](https://scholarworks.sookmyung.ac.kr/item/801ce0f6-a322-49f3-ab2a-b4323d7ac103): Institutional record agrees on title, five authors, DOI, IEEE Access 14, pages 53073-53082.

### `2026access-skwon-hipexo.md`

- [Crossref registration](https://api.crossref.org/works/10.1109/ACCESS.2026.3676294) and [DOI resolver](https://doi.org/10.1109/ACCESS.2026.3676294).
- Recorded final GET URL: `https://ieeexplore.ieee.org/document/11450369/` (HTTP 202).
- [author-institution](https://scholarworks.sookmyung.ac.kr/item/1b6efdf9-0869-46c0-ac62-5e41cb451229): Institutional record agrees on title, DOI, IEEE Access 14, pages 45354-45363. Published first-author spelling is Sue Min Park; source uses Suemin Park.

### `2026aim-wsshin-gearbox.md`

- [Crossref registration](https://api.crossref.org/works/10.1109/AIM65483.2026.11658147) and [DOI resolver](https://doi.org/10.1109/AIM65483.2026.11658147).
- Recorded final GET URL: `https://ieeexplore.ieee.org/document/11658147/` (HTTP 202).
- [publisher-search-index](https://ieeexplore.ieee.org/abstract/document/11658147/): Indexed IEEE page agrees on title and DOI 10.1109/AIM65483.2026.11658147; conference 2026-07-07 through 2026-07-11. Crossref confirms all three complete authors.

### `2026icnr-skwon-emgclassification.md`

- [official-conference-program](https://2026.icneurorehab.org/wp-content/uploads/2026/09/ICNR2026_PROGRAM_booklet_v2.1-45.7-MB.pdf#page=59): Exact title and author list located in official final scientific program. Source citation is empty. No DOI appears in this program entry.
- [official-conference-instructions](https://2026.icneurorehab.org/accepted-abstract-submissions/): Conference publisher instructions name Springer/SpringerLink. This does not establish an individual chapter DOI or publication URL.
- [publisher-conference-index](https://link.springer.com/conference/icnr): Search-indexed Springer conference page lists ICNR2024 as its newest edition. Search of exact paper title + Springer/IEEE and Crossref title/author search did not return the requested paper. Absence is an observation, not proof no DOI will exist.

### `2026sensors_fingertip.md`

- [Crossref registration](https://api.crossref.org/works/10.3390/s26154756) and [DOI resolver](https://doi.org/10.3390/s26154756).
- Recorded final GET URL: `https://www.mdpi.com/1424-8220/26/15/4756` (HTTP 403).
- [publisher](https://www.mdpi.com/1424-8220/26/15/4756): Publisher agrees on title, all four authors, DOI, 2026-07-27, volume 26 issue 15 article 4756. Equal contribution is marked for Suncheol Kwon and Dongwoo Nam.

### `2026tmech-armsupport-tsa.md`

- [Crossref registration](https://api.crossref.org/works/10.1109/TMECH.2026.3681318) and [DOI resolver](https://doi.org/10.1109/TMECH.2026.3681318).
- Recorded final GET URL: `https://ieeexplore.ieee.org/document/11494333/` (HTTP 202).
- [author-institution](https://pure.skku.edu/en/publications/a-novel-active-end-effector-type-dynamic-arm-support-system-with-/): Institutional record agrees on title, all four authors and DOI; state is Accepted/In press, consistent with source Early Access.

### `2026ur-swkim-ssin.md`

- [Crossref registration](https://api.crossref.org/works/10.1109/UR69537.2026.11626810) and [DOI resolver](https://doi.org/10.1109/UR69537.2026.11626810).
- Recorded final GET URL: `https://ieeexplore.ieee.org/document/11626810/` (HTTP 202).
- [official-conference-program](https://ras.papercept.net/conferences/scripts/abstract.pl?ConfID=553&Number=170): Official UR2026 program agrees on title and all four authors. Crossref confirms DOI 10.1109/UR69537.2026.11626810 and pp.229-234.

## Scope notes

- Existing author spelling `Suemin Park` is retained. Crossref and the author-institution record use `Sue Min Park`; this is a spacing difference, not a DOI mismatch.
- The Applied Sciences 2024 source date is 2024-11-27 while MDPI gives 2024-11-28. Date normalization is outside this link repair; the source date remains unchanged.
- The official program link is a 45.7 MB PDF. The label Program accurately describes the destination and does not imply it is the full paper.
- Full redirect chains, final URLs, response statuses, Crossref metadata and comparison results are recorded in `/workspace/doi-link-check-recent.json`. Additional research is in `/workspace/doi-metadata-recent-child.json`.

## Implementation and validation

- Personal data uses `paperurl` and `paperurl_label` (IEEE / Publisher / Program); no shared templates were edited by this audit agent.
- Hugo theme commit `661cadc17327` supports `url_source` in its existing `page_links.html` partial; no lab template/style change was needed.
- ICNR author metadata and citation exports were synchronized to the lab site. Its DOI remains absent.
