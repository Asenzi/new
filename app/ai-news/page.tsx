import { Metadata } from 'next';
import Link from 'next/link';
import { Clock, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { aihotClient } from '@/lib/aihot';
import { formatRelativeTime } from '@/lib/utils';
import { AdSenseInFeed } from '@/components/ads/AdSense';

export const metadata: Metadata = {
  title: 'AI 资讯',
  description: '最新 AI 行业资讯，实时追踪全球 AI 动态',
};

export const revalidate = 300;

// 模拟数据
const mockNews = [
  {
    id: '1',
    title: 'OpenAI 发布 GPT-5 预览版，性能提升 10 倍',
    summary: 'OpenAI 今日宣布推出 GPT-5 预览版，在推理能力、代码生成和多模态理解方面都有显著提升。',
    published_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    source: 'OpenAI Blog',
    category: 'model',
    url: 'https://openai.com',
    tags: ['GPT-5', 'OpenAI', '大模型'],
  },
  {
    id: '2',
    title: 'Anthropic Claude 3.5 Sonnet 支持 200K 上下文',
    summary: 'Anthropic 宣布 Claude 3.5 Sonnet 现已支持 200K token 上下文窗口，适合处理长文档。',
    published_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    source: 'Anthropic',
    category: 'model',
    url: 'https://anthropic.com',
    tags: ['Claude', 'Anthropic', '长文本'],
  },
  {
    id: '3',
    title: 'Google Gemini 2.0 正式发布，支持实时语音对话',
    summary: 'Google 发布 Gemini 2.0，新增实时语音对话功能，延迟低至 200ms。',
    published_at: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    source: 'Google AI',
    category: 'product',
    url: 'https://google.com',
    tags: ['Gemini', 'Google', '语音'],
  },
  {
    id: '4',
    title: 'Meta 开源 Llama 4，参数规模达 700B',
    summary: 'Meta 宣布开源 Llama 4 系列模型，最大版本参数达 700B，性能媲美 GPT-4。',
    published_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    source: 'Meta AI',
    category: 'model',
    url: 'https://meta.com',
    tags: ['Llama', 'Meta', '开源'],
  },
  {
    id: '5',
    title: 'Midjourney V7 发布，图像质量再次突破',
    summary: 'Midjourney 发布 V7 版本，在图像细节、光影处理和文字渲染方面都有重大改进。',
    published_at: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
    source: 'Midjourney',
    category: 'product',
    url: 'https://midjourney.com',
    tags: ['Midjourney', '图像生成'],
  },
  {
    id: '6',
    title: 'OpenAI 推出 Sora 视频生成模型公测',
    summary: 'OpenAI 宣布 Sora 视频生成模型开放公测，支持生成最长 60 秒的高质量视频。',
    published_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    source: 'OpenAI',
    category: 'product',
    url: 'https://openai.com',
    tags: ['Sora', 'OpenAI', '视频生成'],
  },
  {
    id: '7',
    title: 'Transformer 架构重大突破：新型注意力机制效率提升 10 倍',
    summary: '研究团队提出新型注意力机制，在保持性能的同时将计算效率提升 10 倍。',
    published_at: new Date(Date.now() - 30 * 60 * 60 * 1000).toISOString(),
    source: 'arXiv',
    category: 'paper',
    url: 'https://arxiv.org',
    tags: ['Transformer', '注意力机制', '论文'],
  },
  {
    id: '8',
    title: '如何使用 ChatGPT 提升编程效率：10 个实用技巧',
    summary: '本文总结了 10 个使用 ChatGPT 辅助编程的实用技巧，帮助开发者提升工作效率。',
    published_at: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
    source: 'AI Daily Hub',
    category: 'tips',
    url: 'https://example.com',
    tags: ['ChatGPT', '编程', '技巧'],
  },
];

interface PageProps {
  searchParams: Promise<{
    category?: string;
    page?: string;
  }>;
}

export default async function AINewsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const category = params.category;
  const page = parseInt(params.page || '1', 10);
  const pageSize = 20;

  // 使用模拟数据
  let items = mockNews;
  if (category) {
    items = mockNews.filter(item => item.category === category);
  }

  // 如果需要真实数据，取消下面的注释并配置好数据库
  // const items = category
  //   ? await aihotClient.getItemsByCategory(category, { take: pageSize, skip: (page - 1) * pageSize })
  //   : await aihotClient.getSelectedItems({ take: pageSize, skip: (page - 1) * pageSize });

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">AI 资讯</h1>
        <p className="mt-2 text-muted-foreground">
          {category ? `分类：${category}` : '最新 AI 行业资讯'}
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
        <Link
          href="/ai-news"
          className={`rounded-full px-4 py-2 text-sm transition-colors ${
            !category
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
          }`}
        >
          全部
        </Link>
        {['model', 'product', 'paper', 'tips'].map((cat) => (
          <Link
            key={cat}
            href={`/ai-news?category=${cat}`}
            className={`rounded-full px-4 py-2 text-sm transition-colors whitespace-nowrap ${
              category === cat
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            }`}
          >
            {cat === 'model' && 'AI 模型'}
            {cat === 'product' && 'AI 产品'}
            {cat === 'paper' && 'AI 论文'}
            {cat === 'tips' && 'AI 技巧'}
          </Link>
        ))}
      </div>

      {/* News List */}
      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={item.id}>
            <Card className="group hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="mb-2 flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {formatRelativeTime(item.published_at)}
                  </div>
                  <span>{item.source}</span>
                  {item.category && (
                    <span className="rounded-full bg-primary/10 px-2 py-1 text-primary">
                      {item.category}
                    </span>
                  )}
                </div>
                <CardTitle className="group-hover:text-primary transition-colors">
                  <Link href={`/news/${item.id}`} className="line-clamp-2">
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
                <div className="flex items-center justify-between">
                  <Link
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                  >
                    查看原文
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                  {item.tags && item.tags.length > 0 && (
                    <div className="flex gap-2">
                      {item.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs text-muted-foreground"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* 每4条新闻后插入广告 */}
            {(index + 1) % 4 === 0 && index < items.length - 1 && (
              <div key={`ad-${index}`} className="my-6">
                <AdSenseInFeed adSlot="6759229477" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Pagination */}
      {items.length === pageSize && (
        <div className="mt-8 flex justify-center">
          <Link
            href={`/ai-news?${category ? `category=${category}&` : ''}page=${page + 1}`}
            className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            加载更多
          </Link>
        </div>
      )}
    </div>
  );
}
