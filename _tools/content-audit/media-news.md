# NRC news and KTV coverage — 2026-12-05

## Selection and verification

Searched Naver News for `국립재활원 권순철`, including 2019 and 2018 date filters to find older coverage. Ordinary HTTPS requests returned the actual Naver search results. Each selected article was checked against the publisher's original title, publication date, and identification of Suncheol Kwon at the National Rehabilitation Center. Dates below are article publication dates, not event dates.

Six text articles are in `_data/media_news.yml`. One representative article is shown for each distinct event or story, newest first. Only short original summaries and source links are published.

| Date | Representative article | Identity and subject evidence |
| --- | --- | --- |
| 2020-12-07 | [의학신문 — '재활로봇' 시장 진입 활성화 모색](https://www.bosa.co.kr/news/articleView.html?idxno=2139536) | Names 권순철 as 의료재활로봇보급사업단장 and discusses the symposium and deployment plans. |
| 2020-10-24 | [로봇신문 — 국립재활원, 2020년도 재활로봇실증지원사업 추진 현황 공개](https://www.irobotnews.com/news/articleView.html?idxno=22695) | Identifies his role and quotes his explanation of the demonstration program. |
| 2019-12-12 | [브라보마이라이프 — 재활로봇 개발∙보급에 머리 맞대다](https://bravo.etoday.co.kr/view/atc_view/10117) | Describes his presentation on sEMG-based assistance control for upper-limb rehabilitation robots. |
| 2019-05-22 | [동아사이언스 — 불편한 어깨와 손 동작 돕는 재활로봇](https://www.dongascience.com/ko/news/28856) | Identifies 권순철 as the NRC technical research team leader explaining shoulder and hand rehabilitation devices. |
| 2018-12-17 | [산업일보 — 로봇 적용…인간 삶의 ‘질’ 향상+노동력 확보](https://kidd.co.kr/news/206254) | Includes his KIRIA TECH DAY presentation, title, and remarks about clinical use and market entry. |
| 2018-11-29 | [메디파나뉴스 — 미래 유망산업 '의료재활로봇'..방향은 통합 인터페이스 구축](https://www.medipana.com/news/articleView.html?idxno=229370) | Quotes his explanation of the deployment program and clinical use at the sixth industry symposium. |

## Deduplication

- The December 2020 symposium appears in AI Times, Robot News, Robotzine, Able News, Bosa, KPA News, and Whosaeng. Keep Bosa's article once.
- The October 2020 demonstration program appears in Robot News, Techworld, Boannews, and Media Life. Keep Robot News once; this is separate from the December symposium.
- The 2019 symposium appears in Bravo My Life, Newspim, and a government release. Keep the article with the detailed account of his research presentation.
- KIRIA TECH DAY 2018 advance and follow-up reports concern the same December 14 event. Keep Industrial Daily's substantive account, published December 17.
- The sixth industry symposium's advance notices and follow-up coverage are one story. Keep Medipana's follow-up interview article.
- The existing Morning Walk article is already linked from its video card. Do not repeat it in the news list. The shoulder/hand article concerns different equipment.
- Exclude unrelated namesakes, papers, patents, job/project notices, and general NRC news without verified involvement. The fifth industry symposium's press release is a supplementary candidate, not needed for this curated selection.

## KTV official video

- Title: 국산흑돼지부터 재활로봇까지···'서비스혁신' 공유
- Program: KTV 대한뉴스, episode 348; published 2019-11-13, duration 02:16.
- Original supplied by the user: https://www.ktv.go.kr/content/view?content_id=586919
- Readable official transcript: https://m.ktv.go.kr/program/again/view?content_id=586919&program_id=PG2180013D
- The transcript explicitly identifies the speaker as `권순철 / 국립재활원 연구관`.
- The original page supplies the official iframe URL `https://www.ktv.go.kr/content/player?content_id=586919`. It returned HTTP 200 without an X-Frame-Options or Content-Security-Policy framing restriction during verification.
- The user supplied the appearance time, 00:55. Display it beside the video. The player does not expose a verified URL parameter for seeking, so the note does not promise automatic playback from that timestamp.
- Keep a visible link to watch on KTV. Do not duplicate this story in the text news list or add the Ministry of the Interior and Safety's repost.
- Local headless Chromium could not load external KTV/YouTube iframes because of the environment's `ERR_CERT_AUTHORITY_INVALID`; no certificate bypass was used. HTTP retrieval verifies the official embed endpoint, but end-to-end playback is not established by that check.
