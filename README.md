# 동네 서바이버 : 지옥철 웨이브 — 무수동 완전 자동 배포 패키지

콘솔에 일일이 `.ait` 번들이나 이미지를 수동으로 올리지 않고 끝까지 자동화하는 **3가지 공식 경로**가 모두 사전 세팅되어 있어요.

1. **Claude Code + 토스 공식 콘솔 MCP 원샷 자동화 (`CLAUDE_CODE_AUTO_DEPLOY.md`)**
   - [앱인토스 콘솔 MCP](https://developers-apps-in-toss.toss.im/guide/console-mcp) (`https://mcp.toss.im/adapters/apps-in-toss-console/mcp`) 및 [toss/apps-in-toss-harness](https://github.com/toss/apps-in-toss-harness) 설정(`.mcp.json`)이 내장되어 있어, 프롬프트 한 번 붙여넣기로 **GitHub 저장소 개설 → 미니앱 등록 → 아이콘·스크린샷 업로드 → `.ait` 번들 업로드 → 내 폰 토스 앱 테스트 푸시(`bundle_test_push`)**까지 자동 실행돼요.
2. **GitHub Actions → 앱인토스 콘솔 무인 CI/CD (`npx ait deploy`)**
   - `.github/workflows/deploy.yml`에 [앱인토스 공식 CI/CD 배포 명령어](https://developers-apps-in-toss.toss.im/guide/operation/toss) (`npx ait deploy --api-key`)가 연결되어 있어요.
   - `0_완전자동_GitHub개설_및_토스배포_Mac.command` (또는 Windows `.bat`)를 실행하면 `gh` CLI가 저장소 생성·Pages 개설·`AIT_API_KEY` 시크릿 등록을 한 번에 처리하며, 이후 코드 푸시 때마다 **GitHub Pages 모바일 웹 배포**와 **토스 콘솔 `.ait` 자동 업로드 및 `intoss-private://` 스킴 발급**이 동시에 완료돼요.
3. **무설치 웹 드래그 배포**
   - Git이나 CLI 없이도 폴더 파일들을 GitHub 웹 화면에 끌어다 놓거나 Netlify/Vercel에 연결하면 즉시 모바일 풀스크린 웹 게임으로 동작해요.
