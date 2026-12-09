# Media research for Suncheol Kwon

Verified 2026-12-04. This is a source and implementation handoff, not website copy.

## Recommended presentation

Use five story cards, with SBS 8 News first and larger. The 2025 SBS and YTN items cover the same AirKnee research announcement on the same date, but are separate broadcasters' edits. To avoid repeating the same research story, embed SBS and put the YTN coverage link in the same card as an additional source. Do not describe the videos as byte-identical duplicates.

The provided 2023 YTN article is a different story about the ASSIST ankle/gait robot, and its official page embeds YouTube `zob_SdgSQ88`. Include this video as a separate story. The article and that YouTube video are one item, not two.

## Verified items

| Priority | Story / exact video title | Channel | Date and evidence | YouTube ID | Original article |
| --- | --- | --- | --- | --- | --- |
| Featured | 더 가볍고 편하게…'초경량' 무릎 보조 로봇 / SBS 8뉴스 | SBS 뉴스 | 2025-09-09; SBS `datePublished` 2025-09-09T21:18:16+09:00 | `QjHcJfI7Cik` | https://news.sbs.co.kr/news/endPage.do?news_id=N1008250207 |
| Related coverage under SBS | 무게는 줄이고 성능은 높인 무릎 보조 로봇 개발 / YTN 사이언스 | YTN 사이언스 투데이 | 2025-09-09; YTN `datePublished` 2025-09-09T11:06:51+09:00 | `ULhnd7TFMag` | https://science.ytn.co.kr/program/view.php?key=202509091106512368&mcd=0082 |
| Separate story | 머리부터 발끝까지…전신 동작 기록하는 플랫폼 구축 | 동아사이언스TV | 2026-10-14 article publication date; article `datePublished` 2026-10-14T11:18:11+09:00 and iframe for this exact video | `ZixzOVCCQnI` | https://www.dongascience.com/ko/news/80326 |
| Separate story | 옷 안에 착용하는 고출력·초경량 보행 보조로봇 개발 / YTN 사이언스 | YTN 사이언스 투데이 | 2023-02-23; original YTN article `datePublished` 2023-02-23T17:00:07+09:00 | `zob_SdgSQ88` | https://science.ytn.co.kr/program/view.php?key=202302231700071637&mcd=0082 |
| Separate story | 로봇타고 게임 하듯 VR 숲길 걷는 즐거운 재활 | 의학정보채널 채널의 | 2018-12-19 article date (not independently verified YouTube upload date) | `mCaMeO98ygY` | https://www.curexo.com/newsroom/02/v/385/ ; original cited article https://www.bosa.co.kr/news/articleView.html?idxno=2096478 |
| Separate story | [다큐S프라임] - 배려와 희망의 보조과학기술 / YTN DMB | YTN dmb | 2017-12-03 YouTube upload date in indexed metadata; program originally appeared in YTN Science November 2017 | `vNLIMRhSa3k` | https://www.youtube.com/watch?v=vNLIMRhSa3k ; program information https://science.ytn.co.kr/mobile/program/program_bbs_view.php?id=1874&mcd=1213 |

All YouTube watch URLs are `https://www.youtube.com/watch?v=ID`.

## Additional search / duplication findings

- Additional exact upload found: `sCjs-we7wzs`, "배려와 희망의 보조과학기술 / YTN 사이언스", official YTN Science, uploaded 2017-11-02. Same program description as the supplied YTN DMB video, so do not add a second card. Keep the user-supplied DMB upload, or swap to the earlier original YTN Science upload if desired.
- Additional video `zob_SdgSQ88` was extracted from the exact user-provided mobile YTN article, not guessed. This is the correct embed for the 2023 ASSIST story.
- Searches for 권순철/Suncheol Kwon plus KITECH, rehabilitation, robots, SBS, and YouTube return many unrelated namesakes. No additional independently verified distinct personal appearance should be added from these results.
- The original SBS/YTN/Donga article text names the research team (안범모 and colleagues) rather than naming Suncheol Kwon as the interviewee. Frame these as selected media/research coverage, avoiding an unverified claim that every clip is a personal interview.

## Embed verification and constraints

Public oEmbed metadata returned title, channel, and iframe HTML for all five supplied YouTube IDs and `zob_SdgSQ88`. Requests to YouTube itself from the shell returned proxy 403; oEmbed was retrieved through `https://noembed.com/embed?url=...`, which returned the provider's YouTube metadata. This establishes available embed metadata, not successful end-to-end playback in every viewer region.

Use `https://www.youtube-nocookie.com/embed/ID`, a descriptive `title`, responsive 16:9 ratio, `loading="lazy"`, and `referrerpolicy="strict-origin-when-cross-origin"`. Keep a visible direct watch link for playback restrictions. No autoplay needed.

## KITECH video added on 2026-12-09

The owner requested [YouTube video `mKzOmVwSqM8`](https://www.youtube.com/watch?v=mKzOmVwSqM8) on both websites. YouTube oEmbed metadata retrieved through Noembed identifies the title as **비싸게 산 로봇이 ‘금쪽이’? 로봇은 어떻게 사람처럼 움직일까? 🤖** and the uploader as **KITECH**, linking to `https://www.youtube.com/@KITECHYOUTUBE`. The privacy-enhanced YouTube player independently displayed the same title and channel and reported `isPlayable: true` with no error when supplied with the site referrer.

The ID was not present in the existing media records. It is included once, after the featured SBS card, as the specifically requested institutional research video. The description does not claim a particular person's appearance or additional research results. The upload date was not established by the available metadata and is omitted; the Media template displays dates only when recorded. The addition date above is an editorial date, not a claimed upload date. Playback availability was checked, not uninterrupted end-to-end playback.

