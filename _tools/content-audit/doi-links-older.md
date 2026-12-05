# Publication link audit: entries dated before 2022

Checked 2026-12-05. Scope: 28 entries, including 27 registered DOIs and the existing C5 IEEE-only link.

## Findings

- All 27 DOI resolver GET requests returned a 302 redirect to the corresponding publisher. All 27 Crossref records returned HTTP 200; each title exactly matched the website title and the author record included Kwon. No DOI correction was warranted.
- Final publisher responses for the 27 DOI requests: {202: 18, 200: 7, 403: 2}. IEEE responses were HTTP 202 without a normal article title/landing page (initial bodies were 2,055 bytes; a later direct check returned an empty body); SAGE and MDPI returned HTTP 403. These are incomplete or blocked publisher responses in this environment, not evidence of invalid DOIs.
- Springer landing pages returned HTTP 200 with the correct title after a cookie/identity redirect. Temporary cookie query parameters were excluded from the saved publisher links.
- Added a verified HTTPS publisher link alongside every DOI (IEEE for IEEE records, Publisher for other records). The two papers whose DOI was stored only in paperurl now have an explicit doi field so both routes remain available.
- C5 (2009 ICCAS-SICE) remains linked to https://ieeexplore.ieee.org/document/5333822 without an invented DOI. Its direct page returned the same IEEE HTTP 202 response.
- The shared publication-clean include previously used elsif for paperurl, hiding the direct publisher button whenever a DOI existed. The parent agent owns that renderer change.

## Evidence

| File | DOI / existing link | Publisher URL | Resolver / publisher |
| --- | --- | --- | --- |
| 2008biorob-skwon-pinchforce.md | [10.1109/BIOROB.2008.4762823](https://doi.org/10.1109/BIOROB.2008.4762823) | [IEEE](https://ieeexplore.ieee.org/document/4762823/) | 302 / 202 |
| 2008humanoids-skwon-hands.md | [10.1109/ICHR.2008.4755986](https://doi.org/10.1109/ICHR.2008.4755986) | [IEEE](https://ieeexplore.ieee.org/document/4755986/) | 302 / 202 |
| 2008iccas-skwon-upperlimb.md | [10.1109/ICCAS.2008.4694269](https://doi.org/10.1109/ICCAS.2008.4694269) | [IEEE](https://ieeexplore.ieee.org/document/4694269/) | 302 / 202 |
| 2009iccas-skwon-upperlimb.md | no DOI | [IEEE](https://ieeexplore.ieee.org/document/5333822) | direct / 202 |
| 2009icorr-skwon-thumbtip.md | [10.1109/ICORR.2009.5209518](https://doi.org/10.1109/ICORR.2009.5209518) | [IEEE](https://ieeexplore.ieee.org/document/5209518/) | 302 / 202 |
| 2009smc-skwon-upperlimb.md | [10.1109/ICSMC.2009.5346905](https://doi.org/10.1109/ICSMC.2009.5346905) | [IEEE](https://ieeexplore.ieee.org/document/5346905/) | 302 / 202 |
| 2010icra-skwon-thumbtip-force.md | [10.1109/ROBOT.2010.5509426](https://doi.org/10.1109/ROBOT.2010.5509426) | [IEEE](https://ieeexplore.ieee.org/document/5509426/) | 302 / 202 |
| 2010mep-skwon-pinchforce.md | [10.1016/j.medengphy.2010.04.004](https://doi.org/10.1016/j.medengphy.2010.04.004) | [Publisher](https://iopscience.iop.org/article/10.1016/j.medengphy.2010.04.004) | 302 / 200 |
| 2011icorr-skwon-bimanual.md | [10.1109/ICORR.2011.5975388](https://doi.org/10.1109/ICORR.2011.5975388) | [IEEE](https://ieeexplore.ieee.org/document/5975388/) | 302 / 202 |
| 2011titb-skwon-upplerlimb-estimation.md | [10.1109/TITB.2011.2151869](https://doi.org/10.1109/TITB.2011.2151869) | [IEEE](https://ieeexplore.ieee.org/document/5764833/) | 302 / 202 |
| 2012biorob-skwon-emg-evaluation.md | [10.1109/BioRob.2012.6290717](https://doi.org/10.1109/BioRob.2012.6290717) | [IEEE](https://ieeexplore.ieee.org/document/6290717/) | 302 / 202 |
| 2012ijpem-skwon-thumbtip-force.md | [10.1007/s12541-012-0220-2](https://doi.org/10.1007/s12541-012-0220-2) | [Publisher](https://link.springer.com/article/10.1007/s12541-012-0220-2) | 302 / 200 |
| 2012tbme-skwon-kneemoment.md | [10.1109/TBME.2012.2187651](https://doi.org/10.1109/TBME.2012.2187651) | [IEEE](https://ieeexplore.ieee.org/document/6166865/) | 302 / 202 |
| 2013iccas-skwon-emgamounts.md | [10.1109/ICCAS.2013.6703889](https://doi.org/10.1109/ICCAS.2013.6703889) | [IEEE](https://ieeexplore.ieee.org/document/6703889/) | 302 / 202 |
| 2013icra-skwon-stability-analysis.md | [10.1109/ICRA.2013.6631129](https://doi.org/10.1109/ICRA.2013.6631129) | [IEEE](https://ieeexplore.ieee.org/document/6631129/) | 302 / 202 |
| 2013smc-skwon-musclemodel.md | [10.1109/SMC.2013.826](https://doi.org/10.1109/SMC.2013.826) | [IEEE](https://ieeexplore.ieee.org/document/6722581/) | 302 / 202 |
| 2014tbme-skwon-stabilityanalysis.md | [10.1109/TBME.2013.2295381](https://doi.org/10.1109/TBME.2013.2295381) | [IEEE](https://ieeexplore.ieee.org/document/6687221/) | 302 / 202 |
| 2017urai-skwon-gaitpattern.md | [10.1109/URAI.2017.7992672](https://doi.org/10.1109/URAI.2017.7992672) | [IEEE](https://ieeexplore.ieee.org/document/7992672/) | 302 / 202 |
| 2017werob-skwon-kinematic-comparison.md | [10.1109/WEROB.2017.8383848](https://doi.org/10.1109/WEROB.2017.8383848) | [IEEE](https://ieeexplore.ieee.org/document/8383848/) | 302 / 202 |
| 2018icnr-skwon-proprioception.md | [10.1007/978-3-030-01845-0_109](https://doi.org/10.1007/978-3-030-01845-0_109) | [Publisher](https://link.springer.com/chapter/10.1007/978-3-030-01845-0_109) | 302 / 200 |
| 2019hri-skwon-rollators.md | [10.1109/HRI.2019.8673136](https://doi.org/10.1109/HRI.2019.8673136) | [IEEE](https://ieeexplore.ieee.org/document/8673136/) | 302 / 202 |
| 2020icnr-kinematic-analysis.md | [10.1007/978-3-030-70316-5_146](https://doi.org/10.1007/978-3-030-70316-5_146) | [Publisher](https://link.springer.com/chapter/10.1007/978-3-030-70316-5_146) | 302 / 200 |
| 2020icnr-skwon-emg-feedback.md | [10.1007/978-3-030-70316-5_140](https://doi.org/10.1007/978-3-030-70316-5_140) | [Publisher](https://link.springer.com/chapter/10.1007/978-3-030-70316-5_140) | 302 / 200 |
| 2020ijpem-skwon-emg-recognition.md | [10.1007/s12541-020-00364-2](https://doi.org/10.1007/s12541-020-00364-2) | [Publisher](https://link.springer.com/article/10.1007/s12541-020-00364-2) | 302 / 200 |
| 2020iros-skwon-virtualcoach.md | [10.1109/IROS45743.2020.9341523](https://doi.org/10.1109/IROS45743.2020.9341523) | [IEEE](https://ieeexplore.ieee.org/document/9341523/) | 302 / 202 |
| 2020jner-skwon-comparison-rehab-robots.md | [10.1186/s12984-020-00763-6](https://doi.org/10.1186/s12984-020-00763-6) | [Publisher](https://link.springer.com/article/10.1186/s12984-020-00763-6) | 302 / 200 |
| 2020thc-skwon-onearm-walker.md | [10.3233/THC-191595](https://doi.org/10.3233/THC-191595) | [Publisher](https://journals.sagepub.com/doi/full/10.3233/THC-191595) | 302 / 403 |
| 2021sensors-skwon-kinematicassessment.md | [10.3390/s21217055](https://doi.org/10.3390/s21217055) | [Publisher](https://www.mdpi.com/1424-8220/21/21/7055) | 302 / 403 |

Crossref evidence for each DOI: `https://api.crossref.org/works/{DOI}`. Full GET redirect chains and Crossref metadata are retained in the task artifact `/workspace/doi-link-check-older.json`.
