# Claude Code / Codex 100% 자동 등록·배포 프롬프트 (콘솔 웹 수동 업로드 0회)

토스가 공식 배포한 **[apps-in-toss-harness](https://github.com/toss/apps-in-toss-harness)** 플러그인과 **[앱인토스 콘솔 MCP](https://developers-apps-in-toss.toss.im/guide/console-mcp)** (`https://mcp.toss.im/adapters/apps-in-toss-console/mcp`)를 활용하면, 콘솔 웹사이트에 직접 파일을 끌어다 올리지 않아도 AI 에이전트가 **미니앱 생성 → 그래픽 에셋 업로드 → `.ait` 빌드 및 업로드 → 내 폰 토스 앱 테스트 푸시 → 검수 제출**까지 전 과정을 대신 수행해요.

---

## 1단계. 최초 1회 토스 공식 플러그인 & 콘솔 MCP 인가 (Claude Code 입력창)

Claude Code 대화창에 아래 명령어를 붙여넣어 토스 공식 플러그인과 콘솔 OAuth를 1회 연결해요:

```text
앱인토스 미니앱 개발 플러그인을 설치해줘. 쉘에서 `claude plugin marketplace add toss/apps-in-toss-harness`와 `claude plugin install ait@apps-in-toss`를 순서대로 실행해줘. `~/.claude/settings.json`은 직접 고치지 마.
```

설치 직후 새 세션을 열고 `/mcp`를 입력해 `ait-console` OAuth 로그인을 1회 승인해요.
(플러그인 없이 콘솔 MCP만 바로 연결하려면 터미널에서 아래 한 줄을 실행해도 동일해요:)
```bash
claude mcp add apps-in-toss-console --transport http https://mcp.toss.im/adapters/apps-in-toss-console/mcp --client-id mcp-gateway
```

---

## 2단계. 이 폴더에서 Claude Code에 그대로 붙여넣을 원샷 자동 배포 지시문

압축을 푼 이 폴더에서 Claude Code를 열고 아래 프롬프트를 그대로 붙여넣으세요:

```text
현재 폴더의 《동네 서바이버 : 지옥철 웨이브》(appName: dongnae-survivor) 프로젝트를 GitHub Pages와 앱인토스 콘솔에 끝까지 자동 배포해줘.

1. GitHub 배포 자동화:
   - `gh repo create dongnae-survivor --public --source=. --remote=origin --push`로 저장소를 생성·푸시하고,
   - `gh api -X POST repos/{owner}/dongnae-survivor/pages -f build_type=workflow`로 GitHub Pages를 활성화해서 라이브 모바일 테스트 URL(`?qa=unlock` 포함)을 확인해줘.

2. 앱인토스 콘솔 MCP(`ait-console`) 자동 등록 & 이미지 업로드:
   - 내 워크스페이스를 조회(`workspace_list`)한 뒤 `dongnae-survivor` 미니앱이 없으면 새로 생성(`miniapp_create`)해줘.
   - 기본 정보(`miniapp_update_basic_info`)에 한글명 "동네 서바이버", 영문명 "Metro Survivor", 한 줄 소개 "출근길 지옥철과 동네 사거리에서 살아남는 원터치 생존 액션 게임"을 등록하고 게임 카테고리를 설정(`miniapp_update_category`)해줘.
   - `console-assets/app-logo-600x600.png`와 스크린샷(`console-assets/screenshot-landscape-1504x741.png`, `console-assets/game-thumbnail-1932x828.png`)을 `image_upload_url` → `miniapp_update_icon` / `miniapp_update_screenshots`로 업로드해줘.

3. `.ait` 번들 빌드 & 내 스마트폰 토스 앱 즉시 푸시 테스트:
   - `npm install && npm run build`로 `.ait` 번들을 생성한 뒤, `/ait:test-on-device` 절차(`bundle_upload` → `bundle_upload_complete` → `bundle_test_push`)로 콘솔에 업로드하고 내 토스 앱으로 테스트 푸시 및 `intoss-private://` 테스트 링크를 발급해줘.
   - 끝나면 `/ait:launch`로 출시 체크리스트 통과 여부를 점검해 보고해줘.
```
