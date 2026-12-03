#!/bin/bash
cd "$(dirname "$0")"
echo "================================================================"
echo " [동네 서바이버] GitHub 저장소 자동 개설 + Pages + 토스 콘솔 무인 배포"
echo "================================================================"
echo ""

REPO_NAME="dongnae-survivor"

if [ ! -d ".git" ]; then
  git init
  git branch -M main
fi

git add -A
git diff --cached --quiet || git commit -m "Release Dongnae Survivor: Hell Subway Wave (GitHub Pages + AIT CI/CD)"

if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  GH_USER=$(gh api user -q .login)
  echo "[확인] GitHub 로그인 계정 감지됨: $GH_USER"

  if ! git remote get-url origin >/dev/null 2>&1; then
    if gh repo view "$GH_USER/$REPO_NAME" >/dev/null 2>&1; then
      git remote add origin "https://github.com/$GH_USER/$REPO_NAME.git"
    else
      echo "[1/3] GitHub 새 Public 저장소($GH_USER/$REPO_NAME) 자동 생성 및 푸시 중..."
      gh repo create "$REPO_NAME" --public --source=. --remote=origin --push
    fi
  fi

  git push -u origin main

  echo "[2/3] GitHub Pages (GitHub Actions 모드) 자동 활성화 중..."
  gh api -X POST "repos/$GH_USER/$REPO_NAME/pages" -f build_type=workflow >/dev/null 2>&1 || \
  gh api -X PUT "repos/$GH_USER/$REPO_NAME/pages" -f build_type=workflow >/dev/null 2>&1 || true

  echo ""
  read -p "[3/3] 앱인토스 콘솔 API 키가 있다면 입력해 무인 배포까지 연결하세요 (건너뛰려면 Enter): " AIT_KEY
  if [ -n "$AIT_KEY" ]; then
    printf "%s" "$AIT_KEY" | gh secret set AIT_API_KEY -R "$GH_USER/$REPO_NAME"
    gh workflow run deploy.yml -R "$GH_USER/$REPO_NAME" >/dev/null 2>&1 || true
    echo "✅ GitHub Secret(AIT_API_KEY) 등록 및 앱인토스 콘솔 무인 배포 워크플로우 실행 완료!"
  fi

  echo ""
  echo "================================================================"
  echo " 🎉 배포 완료! 약 45초 뒤 아래 주소에서 바로 실행됩니다:"
  echo " - 일반 실행 링크: https://$GH_USER.github.io/$REPO_NAME/"
  echo " - QA 전체해금 링크: https://$GH_USER.github.io/$REPO_NAME/?qa=unlock"
  echo " - 배포 진행 현황: https://github.com/$GH_USER/$REPO_NAME/actions"
  echo "================================================================"
else
  echo "[안내] GitHub CLI(gh) 로그인이 감지되지 않아 일반 Git 푸시 모드로 진행합니다."
  if ! git remote get-url origin >/dev/null 2>&1; then
    read -p "GitHub 저장소 주소(예: https://github.com/아이디/dongnae-survivor.git) 입력: " REPO_URL
    git remote add origin "$REPO_URL"
  fi
  git push -u origin main
fi

read -p "엔터를 누르면 창을 닫습니다..."
