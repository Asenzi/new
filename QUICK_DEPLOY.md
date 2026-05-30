# 🚀 快速部署指南

## 当前状态

✅ Git 仓库已初始化
✅ 代码已提交到本地仓库
⏳ 等待推送到 GitHub
⏳ 等待部署到 Vercel

## 下一步操作

### 1. 创建 GitHub 仓库

1. 访问 https://github.com/new
2. 填写信息：
   - Repository name: `ai-daily-hub`
   - Description: `专注于 AI 行业资讯、AI 日报、AI 工具动态、AI 模型动态的网站`
   - 选择 Public
   - **不要**勾选任何初始化选项
3. 点击 "Create repository"

### 2. 推送代码到 GitHub

在项目目录执行（替换 YOUR_USERNAME 为你的 GitHub 用户名）：

```powershell
cd C:\Users\HALittle\Desktop\AIHOT

# 添加远程仓库
git remote add origin https://github.com/YOUR_USERNAME/ai-daily-hub.git

# 推送代码
git branch -M main
git push -u origin main
```

### 3. 部署到 Vercel

#### 方法 A：网页部署（推荐）

1. 访问 https://vercel.com/new
2. 点击 "Import Git Repository"
3. 选择你的 `ai-daily-hub` 仓库
4. 配置项目：
   - Framework Preset: **Next.js** （自动检测）
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `.next`

5. 添加环境变量：

   点击 "Environment Variables"，添加：

   | Name | Value |
   |------|-------|
   | `NEXT_PUBLIC_SITE_URL` | `https://your-project.vercel.app` |
   | `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | `ca-pub-9275585559027208` |
   | `NEXT_PUBLIC_GA_ID` | `G-XXXXXXXXXX` |

   > 注意：`NEXT_PUBLIC_SITE_URL` 先填 Vercel 提供的域名，部署后可以更新

6. 点击 "Deploy"

7. 等待部署完成（约 2-3 分钟）

#### 方法 B：CLI 部署

```powershell
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
cd C:\Users\HALittle\Desktop\AIHOT
vercel

# 按提示操作：
# - Set up and deploy? Y
# - Which scope? 选择你的账号
# - Link to existing project? N
# - What's your project's name? ai-daily-hub
# - In which directory is your code located? ./
# - Want to override the settings? N
```

### 4. 部署后配置

#### 更新网站 URL

1. 复制 Vercel 提供的域名（如 `https://ai-daily-hub.vercel.app`）
2. 在 Vercel 项目设置中更新 `NEXT_PUBLIC_SITE_URL` 环境变量
3. 重新部署（Vercel 会自动触发）

#### 配置自定义域名（可选）

1. 在 Vercel 项目设置中点击 "Domains"
2. 添加你的域名
3. 按照提示配置 DNS 记录
4. 等待 DNS 生效

#### 提交到搜索引擎

1. **Google Search Console**
   - 访问 https://search.google.com/search-console
   - 添加网站并验证
   - 提交 sitemap: `https://yourdomain.com/sitemap.xml`

2. **Bing Webmaster Tools**
   - 访问 https://www.bing.com/webmasters
   - 添加网站并提交 sitemap

3. **百度站长平台**
   - 访问 https://ziyuan.baidu.com/
   - 添加网站并提交 sitemap

## 📋 检查清单

部署前：
- [x] Git 仓库已初始化
- [x] 代码已提交
- [ ] GitHub 仓库已创建
- [ ] 代码已推送到 GitHub

部署中：
- [ ] Vercel 项目已创建
- [ ] 环境变量已配置
- [ ] 部署成功

部署后：
- [ ] 网站可以访问
- [ ] 更新 NEXT_PUBLIC_SITE_URL
- [ ] 配置 Google Analytics
- [ ] 提交到搜索引擎
- [ ] 测试广告显示

## 🆘 常见问题

### Q: 推送到 GitHub 时要求输入密码？

A: GitHub 已不支持密码认证，需要使用 Personal Access Token：

1. 访问 https://github.com/settings/tokens
2. 点击 "Generate new token (classic)"
3. 勾选 `repo` 权限
4. 生成并复制 token
5. 推送时使用 token 作为密码

### Q: Vercel 部署失败？

A: 检查：
1. package.json 中的依赖是否完整
2. 环境变量是否配置正确
3. 查看 Vercel 部署日志

### Q: 网站显示 404？

A: 
1. 等待几分钟让部署完全生效
2. 清除浏览器缓存
3. 检查 Vercel 部署状态

## 📞 需要帮助？

- Vercel 文档: https://vercel.com/docs
- Next.js 文档: https://nextjs.org/docs
- GitHub 文档: https://docs.github.com

## 🎉 完成！

部署成功后，你的网站将在：
- 🌐 Vercel 域名: `https://your-project.vercel.app`
- 📊 Vercel 控制台: `https://vercel.com/dashboard`

---

祝你部署顺利！如有问题，请查看 [DEPLOYMENT.md](./DEPLOYMENT.md) 获取详细说明。
