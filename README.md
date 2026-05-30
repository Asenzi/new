# AI Daily Hub

> 专注于 AI 行业资讯、AI 日报、AI 工具动态、AI 模型动态的网站

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/ai-daily-hub)

## 🌟 特性

- ✅ **每日更新** - 精选全球 AI 热点资讯
- ✅ **AI 日报** - 每日汇总 AI 行业动态
- ✅ **分类浏览** - AI 模型、产品、论文、技巧
- ✅ **响应式设计** - 完美支持移动端和桌面端
- ✅ **SEO 优化** - 完整的 SEO 配置，利于搜索引擎收录
- ✅ **广告集成** - Google AdSense 广告支持
- ✅ **数据分析** - Google Analytics 集成
- ✅ **深色模式** - 现代化的界面设计

## 🚀 快速开始

### 环境要求

- Node.js 18.x 或更高版本
- npm 或 yarn

### 本地开发

1. 克隆项目

```bash
git clone https://github.com/YOUR_USERNAME/ai-daily-hub.git
cd ai-daily-hub
```

2. 安装依赖

```bash
npm install
```

3. 配置环境变量

复制 `.env.example` 为 `.env` 并填入你的配置：

```env
# 网站 URL
NEXT_PUBLIC_SITE_URL="http://localhost:3000"

# Google AdSense
NEXT_PUBLIC_ADSENSE_CLIENT_ID="ca-pub-xxxxxxxxxxxxxxxx"

# Google Analytics
NEXT_PUBLIC_GA_ID="G-XXXXXXXXXX"
```

4. 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看网站。

## 📦 部署到 Vercel

### 一键部署

点击下面的按钮一键部署到 Vercel：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/ai-daily-hub)

### 手动部署

1. 在 [Vercel](https://vercel.com) 注册账号
2. 点击 "New Project"
3. 导入你的 GitHub 仓库
4. 配置环境变量（见下方）
5. 点击 "Deploy"

### 环境变量配置

在 Vercel 项目设置中添加以下环境变量：

| 变量名 | 说明 | 示例 |
|--------|------|------|
| `NEXT_PUBLIC_SITE_URL` | 网站 URL | `https://yourdomain.com` |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | Google AdSense 客户端 ID | `ca-pub-9275585559027208` |
| `NEXT_PUBLIC_GA_ID` | Google Analytics ID | `G-XXXXXXXXXX` |

## 🛠️ 技术栈

- **框架**: [Next.js 15](https://nextjs.org/)
- **UI 库**: [Tailwind CSS](https://tailwindcss.com/)
- **组件**: [Radix UI](https://www.radix-ui.com/)
- **图标**: [Lucide Icons](https://lucide.dev/)
- **部署**: [Vercel](https://vercel.com/)

## 📁 项目结构

```
ai-daily-hub/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页
│   ├── ai-news/           # AI 资讯页面
│   ├── ai-daily/          # AI 日报页面
│   ├── category/          # 分类页面
│   └── not-found.tsx      # 404 页面
├── components/            # React 组件
│   ├── ads/              # 广告组件
│   ├── analytics/        # 分析组件
│   ├── layout/           # 布局组件
│   ├── seo/              # SEO 组件
│   └── ui/               # UI 组件
├── lib/                   # 工具函数
├── public/               # 静态资源
└── styles/               # 样式文件
```

## 📝 配置指南

### Google AdSense

1. 访问 [Google AdSense](https://www.google.com/adsense/)
2. 创建广告单元
3. 复制客户端 ID 和广告单元 ID
4. 更新环境变量

详细说明：[ADSENSE_GUIDE.md](./ADSENSE_GUIDE.md)

### Google Analytics

1. 访问 [Google Analytics](https://analytics.google.com/)
2. 创建 GA4 属性
3. 复制测量 ID
4. 更新环境变量

### SEO 优化

网站已包含完整的 SEO 配置：

- ✅ robots.txt
- ✅ sitemap.xml
- ✅ 结构化数据（Schema.org）
- ✅ Open Graph 标签
- ✅ Twitter Card
- ✅ Meta 标签

详细说明：[SEO_GUIDE.md](./SEO_GUIDE.md)

## 🔧 开发命令

```bash
# 开发
npm run dev

# 构建
npm run build

# 启动生产服务器
npm run start

# 代码检查
npm run lint
```

## 📊 性能优化

- ✅ Next.js SSR/SSG
- ✅ 图片优化（AVIF, WebP）
- ✅ 代码分割
- ✅ 压缩和缓存
- ✅ CDN 加速（Vercel）

## 📄 许可证

MIT License

---

Made with ❤️ by AI Daily Hub Team
