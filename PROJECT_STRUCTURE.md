# AI Daily Hub - 项目结构

## 已完成的文件

### 配置文件
- ✅ package.json - 项目依赖和脚本
- ✅ tsconfig.json - TypeScript 配置
- ✅ tailwind.config.ts - Tailwind CSS 配置
- ✅ next.config.ts - Next.js 配置
- ✅ .env.example - 环境变量示例

### 数据库
- ✅ prisma/schema.prisma - 数据库模型定义

### 核心库
- ✅ lib/aihot/types.ts - AIHOT API 类型定义
- ✅ lib/aihot/client.ts - AIHOT API 客户端
- ✅ lib/aihot/index.ts - AIHOT 导出
- ✅ lib/utils.ts - 工具函数
- ✅ lib/prisma.ts - Prisma 客户端

### UI 组件
- ✅ components/ui/button.tsx - 按钮组件
- ✅ components/ui/card.tsx - 卡片组件
- ✅ components/layout/header.tsx - 头部导航
- ✅ components/layout/footer.tsx - 页脚

### 页面
- ✅ app/layout.tsx - 根布局
- ✅ app/globals.css - 全局样式
- ✅ app/page.tsx - 首页
- ✅ app/ai-news/page.tsx - 资讯列表页

## 待创建的文件

### 页面
- [ ] app/news/[slug]/page.tsx - 资讯详情页
- [ ] app/ai-daily/page.tsx - 日报归档页
- [ ] app/ai-daily/[date]/page.tsx - 日报详情页
- [ ] app/category/[slug]/page.tsx - 分类页
- [ ] app/search/page.tsx - 搜索页
- [ ] app/company/[slug]/page.tsx - 公司专题页
- [ ] app/tool/[slug]/page.tsx - 工具专题页

### API 路由
- [ ] app/api/sync/route.ts - 同步 AIHOT 数据
- [ ] app/api/generate-summary/route.ts - 生成 AI 摘要

### SEO
- [ ] app/sitemap.ts - 动态 sitemap
- [ ] app/robots.ts - robots.txt
- [ ] app/rss.xml/route.ts - RSS Feed

### 脚本
- [ ] scripts/sync-aihot.ts - 数据同步脚本
- [ ] scripts/generate-ai-content.ts - AI 内容生成

### 部署
- [ ] Dockerfile - Docker 配置
- [ ] docker-compose.yml - Docker Compose
- [ ] .github/workflows/deploy.yml - CI/CD
- [ ] vercel.json - Vercel 配置

## 下一步操作

1. 安装依赖：`npm install`
2. 配置环境变量：复制 `.env.example` 到 `.env` 并填写
3. 初始化数据库：`npm run db:push`
4. 运行开发服务器：`npm run dev`
5. 执行数据同步：`npm run sync`

## 数据库表结构

### news_items (资讯条目)
- id, source_id, title, slug
- summary, source_url, source_name
- category, published_at
- ai_summary, ai_analysis
- seo_title, seo_description
- status, created_at, updated_at

### daily_reports (日报)
- id, date, title, content
- seo_title, seo_description
- created_at, updated_at

### companies (公司)
- id, name, slug, description
- logo, website
- created_at, updated_at

### tools (工具)
- id, name, slug, description
- website, logo
- created_at, updated_at

### tags (标签)
- id, name, slug
- created_at, updated_at

## API 端点

### AIHOT API
- GET /api/public/items - 获取资讯列表
- GET /api/public/daily - 获取今日日报
- GET /api/public/daily/{date} - 获取指定日期日报
- GET /api/public/dailies - 获取日报列表

### 内部 API
- POST /api/sync - 触发数据同步
- POST /api/generate-summary - 生成 AI 摘要
