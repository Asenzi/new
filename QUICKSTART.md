# 快速开始指南

## 5 分钟快速启动

### 1. 安装依赖

```bash
cd C:\Users\HALittle\Desktop\AIHOT
npm install
```

### 2. 配置环境变量

```bash
# 复制环境变量模板
cp .env.example .env

# 编辑 .env 文件，至少需要配置：
# - DATABASE_URL (PostgreSQL 连接字符串)
# - AIHOT_API_BASE_URL (AIHOT API 地址)
```

### 3. 初始化数据库

```bash
npm run db:push
```

### 4. 同步数据

```bash
npm run sync
```

### 5. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

## 项目特性

✅ **精致科技媒体风格** - 现代化深色主题界面
✅ **自动数据采集** - 从 AIHOT API 自动同步
✅ **响应式设计** - 完美支持移动端
✅ **SEO 优化** - Sitemap、Schema、RSS
✅ **高性能** - Next.js 15 + ISR + 缓存

## 主要页面

- `/` - 首页
- `/ai-news` - AI 资讯列表
- `/ai-daily` - AI 日报归档
- `/news/[slug]` - 资讯详情
- `/category/[slug]` - 分类页面
- `/search` - 搜索页面

## 常用命令

```bash
# 开发
npm run dev          # 启动开发服务器
npm run build        # 构建生产版本
npm run start        # 启动生产服务器

# 数据库
npm run db:push      # 推送数据库模型
npm run db:migrate   # 运行数据库迁移
npm run db:studio    # 打开 Prisma Studio

# 数据同步
npm run sync         # 手动同步 AIHOT 数据

# 代码质量
npm run lint         # 运行 ESLint
```

## 技术栈

- **前端**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **UI**: shadcn/ui, Radix UI, Lucide Icons
- **后端**: Next.js Server Actions, Route Handlers
- **数据库**: PostgreSQL + Prisma ORM
- **缓存**: Redis (可选)
- **部署**: Vercel / Docker

## 下一步

1. 查看 [README.md](./README.md) 了解项目详情
2. 查看 [DEPLOYMENT.md](./DEPLOYMENT.md) 了解部署方案
3. 查看 [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) 了解项目结构

## 需要帮助？

- 查看文档
- 提交 Issue
- 联系开发者
