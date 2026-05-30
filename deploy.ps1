# AI Daily Hub 自动部署脚本

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "  AI Daily Hub 自动部署工具" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# 设置项目路径
$projectPath = "C:\Users\HALittle\Desktop\AIHOT"
Set-Location $projectPath

# 检查 Git 状态
Write-Host "[1/5] 检查 Git 状态..." -ForegroundColor Yellow
$gitStatus = git status 2>&1
if ($gitStatus -match "nothing to commit") {
    Write-Host "✓ Git 仓库状态正常" -ForegroundColor Green
} else {
    Write-Host "! 有未提交的更改" -ForegroundColor Yellow
}

# 添加远程仓库
Write-Host ""
Write-Host "[2/5] 配置 GitHub 远程仓库..." -ForegroundColor Yellow
$remoteExists = git remote get-url origin 2>&1
if ($remoteExists -match "https://github.com") {
    Write-Host "✓ 远程仓库已配置: $remoteExists" -ForegroundColor Green
} else {
    Write-Host "正在添加远程仓库..." -ForegroundColor Cyan
    git remote add origin https://github.com/Asenzi/ai-daily-hub.git
    Write-Host "✓ 远程仓库已添加" -ForegroundColor Green
}

# 重命名分支为 main
Write-Host ""
Write-Host "[3/5] 配置主分支..." -ForegroundColor Yellow
$currentBranch = git branch --show-current
if ($currentBranch -eq "main") {
    Write-Host "✓ 当前分支已是 main" -ForegroundColor Green
} else {
    git branch -M main
    Write-Host "✓ 分支已重命名为 main" -ForegroundColor Green
}

# 推送到 GitHub
Write-Host ""
Write-Host "[4/5] 推送代码到 GitHub..." -ForegroundColor Yellow
Write-Host ""
Write-Host "⚠️  接下来需要你的 GitHub 凭证" -ForegroundColor Yellow
Write-Host "   如果弹出登录窗口，请使用你的 GitHub 账号登录" -ForegroundColor Yellow
Write-Host "   用户名: Asenzi" -ForegroundColor Cyan
Write-Host ""
Write-Host "正在推送..." -ForegroundColor Cyan

$pushResult = git push -u origin main 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ 代码已成功推送到 GitHub!" -ForegroundColor Green
} else {
    Write-Host "✗ 推送失败" -ForegroundColor Red
    Write-Host "错误信息: $pushResult" -ForegroundColor Red
    Write-Host ""
    Write-Host "可能的原因:" -ForegroundColor Yellow
    Write-Host "1. 需要 GitHub 认证 - 请按照提示登录" -ForegroundColor Yellow
    Write-Host "2. 仓库不存在 - 请先在 GitHub 创建仓库" -ForegroundColor Yellow
    Write-Host "3. 网络问题 - 请检查网络连接" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "请访问以下链接创建仓库:" -ForegroundColor Cyan
    Write-Host "https://github.com/new" -ForegroundColor Cyan
    Write-Host "仓库名称: ai-daily-hub" -ForegroundColor Cyan
    Write-Host ""
    exit 1
}

# 显示部署信息
Write-Host ""
Write-Host "[5/5] 准备 Vercel 部署..." -ForegroundColor Yellow
Write-Host "✓ GitHub 仓库地址: https://github.com/Asenzi/ai-daily-hub" -ForegroundColor Green
Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "  下一步：部署到 Vercel" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. 访问: https://vercel.com/new" -ForegroundColor Cyan
Write-Host "2. 点击 'Import Git Repository'" -ForegroundColor Cyan
Write-Host "3. 选择 'Asenzi/ai-daily-hub'" -ForegroundColor Cyan
Write-Host "4. 添加环境变量:" -ForegroundColor Cyan
Write-Host "   NEXT_PUBLIC_SITE_URL = https://your-project.vercel.app" -ForegroundColor Yellow
Write-Host "   NEXT_PUBLIC_ADSENSE_CLIENT_ID = ca-pub-9275585559027208" -ForegroundColor Yellow
Write-Host "   NEXT_PUBLIC_GA_ID = G-XXXXXXXXXX" -ForegroundColor Yellow
Write-Host "5. 点击 'Deploy'" -ForegroundColor Cyan
Write-Host ""
Write-Host "部署完成后，你的网站将在 2-3 分钟内上线！" -ForegroundColor Green
Write-Host ""
Write-Host "按任意键打开 Vercel 部署页面..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
Start-Process "https://vercel.com/new"
