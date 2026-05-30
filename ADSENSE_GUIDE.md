# Google AdSense 集成指南

## 配置步骤

### 1. 获取 AdSense 客户端 ID

1. 访问 [Google AdSense](https://www.google.com/adsense/)
2. 登录你的 AdSense 账户
3. 在"账号"设置中找到你的发布商 ID（格式：`ca-pub-xxxxxxxxxxxxxxxx`）

### 2. 配置环境变量

在 `.env` 文件中设置你的 AdSense 客户端 ID：

```env
NEXT_PUBLIC_ADSENSE_CLIENT_ID="ca-pub-xxxxxxxxxxxxxxxx"
```

**注意：** 将 `ca-pub-xxxxxxxxxxxxxxxx` 替换为你的实际发布商 ID。

### 3. 创建广告单元

1. 在 AdSense 控制台中创建广告单元
2. 选择广告类型（展示广告、信息流广告等）
3. 复制广告单元 ID（data-ad-slot 的值）

### 4. 在页面中使用广告组件

项目提供了多种预定义的广告组件：

#### AdSenseBanner - 横幅广告
适合页面顶部或底部的横幅广告：

```tsx
import { AdSenseBanner } from '@/components/ads/AdSense';

<AdSenseBanner adSlot="你的广告单元ID" />
```

#### AdSenseInFeed - 信息流广告
适合插入在内容列表中：

```tsx
import { AdSenseInFeed } from '@/components/ads/AdSense';

<AdSenseInFeed adSlot="你的广告单元ID" />
```

#### AdSenseSquare - 方形广告
适合侧边栏或内容区域：

```tsx
import { AdSenseSquare } from '@/components/ads/AdSense';

<AdSenseSquare adSlot="你的广告单元ID" />
```

#### AdSenseSidebar - 侧边栏广告
适合页面侧边栏：

```tsx
import { AdSenseSidebar } from '@/components/ads/AdSense';

<AdSenseSidebar adSlot="你的广告单元ID" />
```

#### 自定义广告
如果需要更多控制：

```tsx
import { AdSense } from '@/components/ads/AdSense';

<AdSense
  adSlot="你的广告单元ID"
  adFormat="auto"
  fullWidthResponsive={true}
  style={{ minHeight: '200px' }}
  className="my-custom-class"
/>
```

## 当前集成位置

项目已在以下位置集成了广告：

1. **首页** (`app/page.tsx`)
   - 日报区域下方：横幅广告
   - 资讯列表中间：信息流广告

## 广告位置建议

### 高效广告位置：
- 页面顶部（首屏）
- 内容开始前
- 文章/列表中间（每 3-5 个项目后）
- 侧边栏（桌面端）
- 页面底部

### 避免的位置：
- 导航栏内
- 遮挡主要内容
- 过于密集（影响用户体验）

## 测试

在开发环境中，AdSense 广告可能不会显示或显示为空白。这是正常的，因为：

1. AdSense 需要在生产环境中验证域名
2. 开发环境的 localhost 不会触发真实广告

### 测试步骤：

1. 部署到生产环境
2. 在 AdSense 控制台添加你的网站
3. 等待 AdSense 审核通过（通常需要几天）
4. 审核通过后，广告会自动开始显示

## 注意事项

1. **不要点击自己的广告** - 这违反 AdSense 政策，可能导致账号被封
2. **遵守广告政策** - 确保内容符合 [AdSense 计划政策](https://support.google.com/adsense/answer/48182)
3. **合理放置广告** - 不要影响用户体验
4. **等待审核** - 新网站需要通过 AdSense 审核才能显示广告
5. **HTTPS 必需** - AdSense 要求网站使用 HTTPS

## 性能优化

项目已使用 Next.js 的 `Script` 组件优化 AdSense 加载：

- `strategy="afterInteractive"` - 在页面交互后加载
- 异步加载 - 不阻塞页面渲染

## 故障排查

### 广告不显示？

1. 检查环境变量是否正确设置
2. 确认广告单元 ID 正确
3. 检查浏览器控制台是否有错误
4. 确认网站已通过 AdSense 审核
5. 检查是否使用了广告拦截器

### 广告显示空白？

- 在开发环境这是正常的
- 部署到生产环境后等待几分钟
- 确保网站有足够的流量（AdSense 可能不会在低流量网站显示广告）

## 更多资源

- [AdSense 帮助中心](https://support.google.com/adsense/)
- [AdSense 政策中心](https://support.google.com/adsense/answer/48182)
- [Next.js Script 组件文档](https://nextjs.org/docs/app/api-reference/components/script)
