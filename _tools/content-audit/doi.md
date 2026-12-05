# DOI audit — 2026-12-04

Repository: `suncheolkwon/suncheolkwon.github.io`

## Result

- Audited all 46 publication records and the DOI rendering in `_includes/publication-clean.html`.
- Added 4 verified DOIs; fixed one malformed existing DOI.
- 42 of 46 records now have a DOI, including two existing records whose DOI is stored as a `paperurl`.
- 4 remain without a verified DOI: one older conference paper, one 2026 conference paper, and two Submitted manuscripts. No DOI was guessed.

## Changes and verification

| File | DOI / change | Primary verification |
| --- | --- | --- |
| `_publications/2020icnr-kinematic-analysis.md` | Added `10.1007/978-3-030-70316-5_146` | [Springer chapter](https://link.springer.com/chapter/10.1007/978-3-030-70316-5_146), [Crossref record](https://api.crossref.org/works/10.1007/978-3-030-70316-5_146): title, authors Donghwan Hwang / Joon-Ho Shin / Suncheol Kwon, pp. 915–919 match. |
| `_publications/2020icnr-skwon-emg-feedback.md` | Added `10.1007/978-3-030-70316-5_140` | [Crossref record](https://api.crossref.org/works/10.1007/978-3-030-70316-5_140): title, authors Sojung Lee / Suncheol Kwon, pp. 875–881 match. |
| `_publications/2026aim-wsshin-gearbox.md` | Added `10.1109/AIM65483.2026.11658147` | [Crossref record](https://api.crossref.org/works/10.1109/AIM65483.2026.11658147), [IEEE record](https://ieeexplore.ieee.org/abstract/document/11658147/): title and Wonseok Shin / Bummo Ahn / Suncheol Kwon match. |
| `_publications/2026ur-swkim-ssin.md` | Added `10.1109/UR69537.2026.11626810` | [Crossref record](https://api.crossref.org/works/10.1109/UR69537.2026.11626810), [official conference program](https://ras.papercept.net/conferences/scripts/abstract.pl?ConfID=553&Number=170): title and Siwoo Kim / Wonseok Shin / Bummo Ahn / Suncheol Kwon match. |
| `_publications/2013iccas-skwon-emgamounts.md` | Corrected `doi: 10.1109/ICCAS.2013.6703889"` to a properly quoted value | [IEEE record](https://ieeexplore.ieee.org/abstract/document/6703889): matching title and DOI. The trailing quote was previously part of the DOI value and generated a broken DOI URL. |
| `_publications/2009iccas-skwon-upperlimb.md` | Added official KAIST publication record as `paperurl` | [KAIST record](https://pure.kaist.ac.kr/en/publications/real-time-motion-intention-estimation-based-using-surface-electro/): exact title, Suncheol Kwon / Jung Kim, pp. 218–222, article 5333822. No DOI shown in its citation exports. |

The ICNR 2020 proceedings chapters were first published online in October 2021 and carry a 2022 citation year. The website's conference dates remain unchanged because they correctly identify the 2020 event.

## Remaining records without a verified DOI

1. `2009iccas-skwon-upperlimb.md` — “Real-time motion intention estimation based using surface electromyography for collision avoidance.” Exact title searches and Crossref queries did not find a registered DOI. KAIST's official citation and BibTeX omit a DOI. The IEEE article number is 5333822, but the direct IEEE page was not accessible during this check. This establishes that the DOI was not verified, not that a DOI can never exist. On 2026-12-05, the user supplied https://ieeexplore.ieee.org/document/5333822; the article number matches KAIST's record. This IEEE URL now replaces the KAIST link.
2. `2026icnr-skwon-emgclassification.md` — “Real-Time Upper-Limb Action Classification Using Multimodal sEMG–IMU Signals.” Exact title, shortened title, and Crossref title searches did not find an exact publication/DOI match. The local record has no author list to strengthen disambiguation. Keep blank rather than assign a DOI from a similar EMG paper.
3. `2026ijms-backlashmodeling.md` — “Design-Oriented Analytical Backlash Modeling of Involute 3K Compound Planetary Gearboxes for Robotic Actuators.” Marked Submitted locally. Title and Crossref searches did not find the paper. The 2026 AIM gearbox paper is a separate work and its DOI must not be reused.
4. `2026tnsre-airknee.md` — “Minimalistic Unilateral Knee Exoskeleton With Low Passive Impedance: Design, Characterization, and Human Walking Evaluation.” Marked Submitted locally. Title and Crossref searches did not find the paper. The 2025 Airknee UR paper is a separate work and its DOI must not be reused.

## Rendering cause / recommended handling

`publication-clean.html` displays DOI only when `doi`, `DOI`, or an HTTPS `doi.org` `paperurl` is present. Thus the missing buttons came from missing metadata, not hidden styling. The 2013 DOI was visible but malformed. On 2026-12-05, the generic “Publication record” fallback was removed at the user's request. C5 now has `paperurl_label: "IEEE"` and an IEEE button with the same styling as a DOI button. Its DOI field remains blank.

## Checks

- Checked every nonempty DOI against `10.\d{4,9}/[^\s"<>]+` after collecting DOI fields and DOI URLs.
- `git diff --check -- _publications` passed after the DOI updates.
- Publication metadata edits are limited to six `_publications` records; the shared template adds the verified-record fallback.
