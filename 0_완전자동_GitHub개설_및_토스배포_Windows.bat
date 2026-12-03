@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ================================================================
echo  [동네 서바이버] GitHub 저장소 자동 개설 + Pages + 토스 콘솔 무인 배포
echo ================================================================
echo.

set REPO_NAME=dongnae-survivor

if not exist ".git" (
  git init
  git branch -M main
)

git add -A
git commit -m "Release Dongnae Survivor: Hell Subway Wave (GitHub Pages + AIT CI/CD)" >nul 2>nul

where gh >nul 2>nul
if %errorlevel% equ 0 (
  gh auth status >nul 2>nul
  if %errorlevel% equ 0 (
    for /f "delims=" %%u in ('gh api user -q .login') do set GH_USER=%%u
    echo [확인] GitHub 로그인 계정 감지됨: %GH_USER%
    git remote get-url origin >nul 2>nul
    if %errorlevel% neq 0 (
      gh repo create %REPO_NAME% --public --source=. --remote=origin --push
    ) else (
      git push -u origin main
    )
    gh api -X POST repos/%GH_USER%/%REPO_NAME%/pages -f build_type=workflow >nul 2>nul
    gh api -X PUT repos/%GH_USER%/%REPO_NAME%/pages -f build_type=workflow >nul 2>nul
    echo.
    set /p AIT_KEY="[선택] 앱인토스 콘솔 API 키 입력 시 무인 업로드 자동 연동 (건너뛰려면 Enter): "
    if not "%AIT_KEY%"=="" (
      echo %AIT_KEY%| gh secret set AIT_API_KEY -R %GH_USER%/%REPO_NAME%
      gh workflow run deploy.yml -R %GH_USER%/%REPO_NAME% >nul 2>nul
      echo [완료] AIT_API_KEY 등록 및 앱인토스 자동 업로드 실행 완료!
    )
    echo.
    echo ================================================================
    echo  배포 완료! 약 45초 뒤 아래 링크가 활성화됩니다:
    echo  - 일반 실행: https://%GH_USER%.github.io/%REPO_NAME%/
    echo  - QA 전체해금: https://%GH_USER%.github.io/%REPO_NAME%/?qa=unlock
    echo ================================================================
    pause
    exit /b 0
  )
)

git remote get-url origin >nul 2>nul
if %errorlevel% neq 0 (
  set /p REPO_URL="생성한 GitHub 저장소 주소(https://github.com/아이디/dongnae-survivor.git) 입력: "
  git remote add origin "%REPO_URL%"
)
git push -u origin main
pause
