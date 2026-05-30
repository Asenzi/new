import { MetadataRoute } from 'next';

export const revalidate = 3600; // 1 小时重新生成

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  // 静态页面
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'hourly',
      priority: 1,
    },
    {
      url: `${baseUrl}/ai-news`,
      lastModified: new Date(),
      changeFrequency: 'hourly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-daily`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
  ];

  // 分类页面
  const categories = ['model', 'product', 'paper', 'tips'];
  const categoryRoutes: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${baseUrl}/category/${cat}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: 0.8,
  }));

  // 模拟资讯详情页（使用模拟数据的 ID）
  const newsIds = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
  const newsRoutes: MetadataRoute.Sitemap = newsIds.map((id) => ({
    url: `${baseUrl}/news/${id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  // 模拟日报页面（最近 30 天）
  const dailyRoutes: MetadataRoute.Sitemap = [];
  const today = new Date();
  for (let i = 0; i < 30; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    dailyRoutes.push({
      url: `${baseUrl}/ai-daily/${dateStr}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    });
  }

  return [...routes, ...categoryRoutes, ...newsRoutes, ...dailyRoutes];
}
