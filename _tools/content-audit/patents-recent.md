# Recent Korean patent title verification

Date: 2026-12-04 (Asia/Seoul).

Scope: first 20 Korean patent entries in `_data/patents.yml`, 10-3048822 through 10-2376055.

19 titles newly verified. Each successful record was fetched by its exact Korean grant publication number from Google Patents `/ko`. Both the `DC.title` and the original Korean `invention-title` agree, the original English invention title agrees with the repository title, and inventor 권순철 appears. No translated title was invented.

KIPRIS was attempted first: https://www.kipris.or.kr/khome/main.do is inaccessible through the web search tool; direct HTTPS returned HTTP 503 Service Unavailable. Site-specific number searches for 10-2851934 and 10-2841180 did not produce a matching KIPRIS page. Hence these records are NOT claimed as KIPRIS-verified. Google Patents original Korean patent text is the fallback source.

## Unresolved existing title

- 10-3048822: the repository already has `유성기어장치 설계방법 및 이를 이용하여 설계된 유성기어장치`. https://patents.google.com/patent/KR103048822B1/ko returns 404, and exact number/title searches produced no corresponding document. Preserve the pre-existing title, but do not add a false verified source link.

## Verified titles

- 10-2851934: 다리 관절 로봇 — https://patents.google.com/patent/KR102851934B1/ko (application KR1020240003399A)
- 10-2841180: 인공 근육과 인공관절을 응용한 상지 착용형 로봇 — https://patents.google.com/patent/KR102841180B1/ko (application KR1020210165615A)
- 10-2819126: 체중탈부하 지면보행 훈련 장치 및 방법 — https://patents.google.com/patent/KR102819126B1/ko (application KR1020210181279A)
- 10-2795148: 재활 훈련 장치 — https://patents.google.com/patent/KR102795148B1/ko (application KR1020210163184A)
- 10-3004770: 한 손형 보행훈련장치 — https://patents.google.com/patent/KR103004770B1/ko (application KR1020200158236A)
- 10-2726839: 스트링 액추에이터 기반 가변 반지름 이중 풀리 메커니즘 — https://patents.google.com/patent/KR102726839B1/ko (application KR1020220159693A)
- 10-2710668: 상지 회전유도장치 — https://patents.google.com/patent/KR102710668B1/ko (application KR1020210042701A)
- 10-2693378: 재활 로봇 시스템 및 재활 로봇의 제어방법 — https://patents.google.com/patent/KR102693378B1/ko (application KR1020210191946A)
- 10-2683258: 환자 맞춤형 보조력 제공이 가능한 재활 운동 시스템 — https://patents.google.com/patent/KR102683258B1/ko (application KR1020210153129A)
- 10-2660406: 훈련 동작 가이드 시스템 — https://patents.google.com/patent/KR102660406B1/ko (application KR1020210176269A)
- 10-2633228: 뇌파 측정을 이용한 훈련자 집중 유도 시스템 — https://patents.google.com/patent/KR102633228B1/ko (application KR1020210163185A)
- 10-2604835: 표면 근전도 기반 힘 피드백 재활 방법 및 시스템 — https://patents.google.com/patent/KR102604835B1/ko (application KR1020210067393A)
- 10-2591603: 재활 훈련 장치 — https://patents.google.com/patent/KR102591603B1/ko (application KR1020210163183A)
- 10-2542038: 전동형 보행보조장치 — https://patents.google.com/patent/KR102542038B1/ko (application KR1020210169939A)
- 10-2525715: 재활 로봇을 이용한 재활 훈련 방법 및 시스템 — https://patents.google.com/patent/KR102525715B1/ko (application KR1020200157985A)
- 10-2516170: 수부 재활장치 — https://patents.google.com/patent/KR102516170B1/ko (application KR1020200158818A)
- 10-2477974: 손목관절 재활 훈련장치 — https://patents.google.com/patent/KR102477974B1/ko (application KR1020200159419A)
- 10-2421437: 손 운동장치 — https://patents.google.com/patent/KR102421437B1/ko (application KR1020200149854A)
- 10-2376055: 기계적 임피던스 조절이 가능한 인체 더미 장치 — https://patents.google.com/patent/KR102376055B1/ko (application KR1020200151976A)

## Date caution

Google Patents chronology may label the publication date as `Application granted`, a few days after the repository registration date. The title investigation does not establish the existing date is wrong; do not change dates as part of this task.
