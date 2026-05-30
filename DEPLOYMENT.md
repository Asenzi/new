# AI Daily Hub - 部署指南

## 前置要求

- Node.js 20+
- PostgreSQL 14+
- Redis 7+ (可选，用于缓存)
- OpenAI API Key (用于生成 AI 内容)

## 本地开发

### 1. 克隆项目

```bash
cd C:\Users\HALittle\Desktop\AIHOT
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

复制 `.env.example` 到 `.env`:

```bash
cp .env.example .env
```

编辑 `.env` 文件，填写以下必填项：

```env
# 数据库
DATABASE_URL="postgresql://user:password@localhost:5432/ai_daily_hub?schema=public"

# Redis (可选)
REDIS_URL="redis://localhost:6379"

# AIHOT API
AIHOT_API_BASE_URL="https://api.aihot.com"

# 网站配置
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_SITE_NAME="AI Daily Hub"

# OpenAI (用于生成 AI 摘要)
OPENAI_API_KEY="sk-..."
OPENAI_BASE_URL="https://api.openai.com/v1"
```

### 4. 初始化数据库

```bash
# 推送数据库模型
npm run db:push

# 或者使用迁移
npm run db:migrate
```

### 5. 同步初始数据

```bash
npm run sync
```

### 6. 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

## Docker 部署

### 使用 Docker Compose (推荐)

```bash
# 启动所有服务 (PostgreSQL + Redis + App)
docker-compose up -d

# 查看日志
docker-compose logs -f app

# 停止服务
docker-compose down
```

### 单独构建 Docker 镜像

```bash
# 构建镜像
docker build -t ai-daily-hub .

# 运行容器
docker run -d \
  -p 3000:3000 \
  -e DATABASE_URL="postgresql://..." \
  -e REDIS_URL="redis://..." \
  -e AIHOT_API_BASE_URL="https://api.aihot.com" \
  -e OPENAI_API_KEY="sk-..." \
  --name ai-daily-hub \
  ai-daily-hub
```

## Vercel 部署

### 1. 准备数据库

在 Vercel 或其他平台创建 PostgreSQL 数据库，获取连接字符串。

推荐服务：
- [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres)
- [Supabase](https://supabase.com/)
- [Neon](https://neon.tech/)

### 2. 推送代码到 GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/ai-daily-hub.git
git push -u origin main
```

### 3. 在 Vercel 导入项目

1. 访问 [Vercel Dashboard](https://vercel.com/dashboard)
2. 点击 "Add New Project"
3. 导入你的 GitHub 仓库
4. 配置环境变量（见下方）
5. 点击 "Deploy"

### 4. 配置环境变量

在 Vercel 项目设置中添加以下环境变量：

```
DATABASE_URL=postgresql://...
REDIS_URL=redis://... (可选)
AIHOT_API_BASE_URL=https://api.aihot.com
OPENAI_API_KEY=sk-...
OPENAI_BASE_URL=https://api.openai.com/v1
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_SITE_NAME=AI Daily Hub
```

### 5. 初始化数据库

在 Vercel 部署完成后，在本地运行：

```bash
# 设置生产环境数据库 URL
export DATABASE_URL="postgresql://..."

# 推送数据库模型
npx prisma db push

# 同步初始数据
npm run sync
```

### 6. 设置定时任务

使用 Vercel Cron Jobs 或外部服务（如 GitHub Actions）定时触发数据同步。

#### 方法 1: Vercel Cron Jobs

在 `vercel.json` 中添加：

```json
{
  "crons": [
    {
      "path": "/api/sync",
      "schedule": "0 * * * *"
    }
  ]
}
```

#### 方法 2: GitHub Actions

创建 `.github/workflows/sync.yml`:

```yaml
name: Sync Data

on:
  schedule:
    - cron: '0 * * * *'  # 每小时执行
  workflow_dispatch:  # 手动触发

jobs:
  sync:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run sync
        env:
          DATABASE_URL: ${{ secrets.DATABASE_URL }}
          AIHOT_API_BASE_URL: ${{ secrets.AIHOT_API_BASE_URL }}
          OPENAI_API_KEY: ${{ secrets.OPENAI_API_KEY }}
```

## 生产环境优化

### 1. 启用 Redis 缓存

```env
REDIS_URL="redis://your-redis-url"
```

### 2. 配置 CDN

在 Vercel 中自动启用，或使用 Cloudflare CDN。

### 3. 数据库优化

```sql
-- 添加索引
CREATE INDEX idx_news_items_published_at ON news_items(published_at DESC);
CREATE INDEX idx_news_items_category ON news_items(category);
CREATE INDEX idx_news_items_status ON news_items(status);
CREATE INDEX idx_daily_reports_date ON daily_reports(date DESC);
```

### 4. 监控和日志

- 使用 Vercel Analytics 监控性能
- 配置 Sentry 进行错误追踪
- 使用 Vercel Logs 查看运行日志

## 常见问题

### Q: 数据库连接失败

A: 检查 `DATABASE_URL` 是否正确，确保数据库可访问。

### Q: AIHOT API 调用失败

A: 检查 `AIHOT_API_BASE_URL` 是否正确，确保 API 可访问。

### Q: 如何手动触发数据同步？

A: 运行 `npm run sync` 或访问 `/api/sync` 端点。

### Q: 如何查看数据库内容？

A: 运行 `npm run db:studio` 打开 Prisma Studio。

## 维护

### 更新依赖

```bash
npm update
```

### 数据库迁移

```bash
npm run db:migrate
```

### 清理旧数据

```sql
-- 删除 30 天前的资讯
DELETE FROM news_items WHERE published_at < NOW() - INTERVAL '30 days';
```

## 支持

如有问题，请提交 Issue 或联系开发者。
