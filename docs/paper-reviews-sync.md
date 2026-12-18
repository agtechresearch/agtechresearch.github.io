# 주간 랩미팅 리뷰 자동 반영

1. 발표자는 구글 시트 `웹사이트 연동` 탭에 한 줄 추가합니다 (리뷰 날짜, 발표자, 구분, 제목, 발표 자료 URL은 필수).
2. `Sync Lab-Meeting Reviews` 워크플로가 매일 06:00 KST에 시트를 읽고, 바뀐 내용이 있으면 PR을 만들어 머지하고 배포합니다.
3. 바로 반영하려면 Actions → Sync Lab-Meeting Reviews → Run workflow를 누릅니다.

- 시트 주소: 저장소 변수 `REVIEWS_CSV_URLS` (파일 → 공유 → 웹에 게시 → 해당 탭 → CSV). 여러 개는 줄바꿈으로 구분합니다.
- 2026.12까지의 기록은 `src/data/paperReviews.ts`에 있고, 시트 항목은 `src/data/paperReviewsSheet.json`으로 생성됩니다. 같은 날짜·발표자·제목은 한 번만 표시됩니다.
- 비공개 발표 자료, 명단에 없는 발표자, 빠진 값은 워크플로 요약과 PR 본문의 "확인 필요"에 표시됩니다.
- `웹사이트 공개` 칸에 `X`를 넣으면 그 행은 사이트에 올리지 않습니다.
