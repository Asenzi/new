import Link from 'next/link';
import { ArrowRight, TrendingUp, Clock, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { aihotClient } from '@/lib/aihot';
import { formatRelativeTime } from '@/lib/utils';
import { AdSenseBanner, AdSenseInFeed } from '@/components/ads/AdSense';

export const revalidate = 300; // 5 分钟重新验证

// 模拟数据
const mockNews = [
  {
    id: '1',
    title: 'OpenAI 发布 GPT-5 预览版，性能提升 10 倍',
    summary: 'OpenAI 今日宣布推出 GPT-5 预览版，在推理能力、代码生成和多模态理解方面都有显著提升。',
    published_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    source: 'OpenAI Blog',
    category: 'model',
  },
  {
    id: '2',
    title: 'Anthropic Claude 3.5 Sonnet 支持 200K 上下文',
    summary: 'Anthropic 宣布 Claude 3.5 Sonnet 现已支持 200K token 上下文窗口，适合处理长文档。',
    published_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    source: 'Anthropic',
    category: 'model',
  },
  {
    id: '3',
    title: 'Google Gemini 2.0 正式发布，支持实时语音对话',
    summary: 'Google 发布 Gemini 2.0，新增实时语音对话功能，延迟低至 200ms。',
    published_at: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    source: 'Google AI',
    category: 'product',
  },
  {
    id: '4',
    title: 'Meta 开源 Llama 4，参数规模达 700B',
    summary: 'Meta 宣布开源 Llama 4 系列模型，最大版本参数达 700B，性能媲美 GPT-4。',
    published_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    source: 'Meta AI',
    category: 'model',
  },
  {
    id: '5',
    title: 'Midjourney V7 发布，图像质量再次突破',
    summary: 'Midjourney 发布 V7 版本，在图像细节、光影处理和文字渲染方面都有重大改进。',
    published_at: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
    source: 'Midjourney',
    category: 'product',
  },
  {
    id: '6',
    title: 'OpenAI 推出 Sora 视频生成模型公测',
    summary: 'OpenAI 宣布 Sora 视频生成模型开放公测，支持生成最长 60 秒的高质量视频。',
    published_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    source: 'OpenAI',
    category: 'product',
  },
];

const mockDaily = {
  date: new Date().toISOString().split('T')[0],
  title: '2026年5月30日 AI 行业日报',
  content: '今日 AI 行业热点：OpenAI 发布 GPT-5 预览版，性能大幅提升；Anthropic Claude 支持 200K 上下文；Google Gemini 2.0 正式发布；Meta 开源 Llama 4 系列模型。AI 视频生成领域也有重大进展，Midjourney V7 和 OpenAI Sora 相继发布更新。',
};

async function getLatestNews() {
  // 直接返回模拟数据，不调用 API
  return mockNews;

  // 如果需要真实数据，取消下面的注释并配置好数据库
  // try {
  //   const items = await aihotClient.getSelectedItems({ take: 6 });
  //   return items;
  // } catch (error) {
  //   console.error('Failed to fetch latest news:', error);
  //   return mockNews;
  // }
}

async function getTodayDaily() {
  // 直接返回模拟数据，不调用 API
  return mockDaily;

  // 如果需要真实数据，取消下面的注释并配置好数据库
  // try {
  //   const daily = await aihotClient.getTodayDaily();
  //   return daily;
  // } catch (error) {
  //   console.error('Failed to fetch today daily:', error);
  //   return mockDaily;
  // }
}

export default async function HomePage() {
  const [latestNews, todayDaily] = await Promise.all([
    getLatestNews(),
    getTodayDaily(),
  ]);

  return (
    <div className="container py-8 md:py-12">
      {/* Hero Section */}
      <section className="mb-16 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          <span className="bg-gradient-to-r from-primary via-blue-500 to-cyan-500 bg-clip-text text-transparent">
            今日 AI 热点
          </span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          实时追踪全球 AI 行业动态，每日精选最新资讯
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/ai-news">
            <Button size="lg">
              浏览资讯
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link href="/ai-daily">
            <Button size="lg" variant="outline">
              查看日报
            </Button>
          </Link>
        </div>
      </section>

      {/* Today's Daily */}
      {todayDaily && (
        <section className="mb-16">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">今日日报</h2>
            <Link href="/ai-daily">
              <Button variant="ghost" size="sm">
                查看全部
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                {todayDaily.title}
              </CardTitle>
              <CardDescription>{todayDaily.date}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="line-clamp-3 text-muted-foreground">
                {todayDaily.content}
              </p>
              <Link href={`/ai-daily/${todayDaily.date}`}>
                <Button variant="link" className="mt-4 px-0">
                  阅读完整日报
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </section>
      )}

      {/* AdSense Banner */}
      <section className="mb-16">
        <AdSenseBanner adSlot="1674423750" className="rounded-lg overflow-hidden" />
      </section>

      {/* Latest News */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">最新资讯</h2>
          <Link href="/ai-news">
            <Button variant="ghost" size="sm">
              查看全部
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latestNews.slice(0, 3).map((item) => (
            <Card key={item.id} className="group hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {formatRelativeTime(item.published_at)}
                </div>
                <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors">
                  <Link href={`/news/${item.id}`}>
                    {item.title}
                  </Link>
                </CardTitle>
                {item.summary && (
                  <CardDescription className="line-clamp-2">
                    {item.summary}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{item.source}</span>
                  {item.category && (
                    <span className="rounded-full bg-primary/10 px-2 py-1 text-primary">
                      {item.category}
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* In-Feed Ad */}
        <div className="my-8">
          <AdSenseInFeed adSlot="6759229477" />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latestNews.slice(3).map((item) => (
            <Card key={item.id} className="group hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {formatRelativeTime(item.published_at)}
                </div>
                <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors">
                  <Link href={`/news/${item.id}`}>
                    {item.title}
                  </Link>
                </CardTitle>
                {item.summary && (
                  <CardDescription className="line-clamp-2">
                    {item.summary}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{item.source}</span>
                  {item.category && (
                    <span className="rounded-full bg-primary/10 px-2 py-1 text-primary">
                      {item.category}
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mt-16">
        <h2 className="mb-6 text-2xl font-bold">热门分类</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { name: 'AI 模型', href: '/category/model', icon: TrendingUp },
            { name: 'AI 产品', href: '/category/product', icon: Sparkles },
            { name: 'AI 论文', href: '/category/paper', icon: Clock },
            { name: 'AI 技巧', href: '/category/tips', icon: ArrowRight },
          ].map((category) => (
            <Link key={category.href} href={category.href}>
              <Card className="group hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <category.icon className="h-5 w-5 text-primary" />
                    {category.name}
                  </CardTitle>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
