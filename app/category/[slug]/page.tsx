import { Metadata } from 'next';
import Link from 'next/link';
import { Clock, ExternalLink, ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatRelativeTime } from '@/lib/utils';
import { notFound } from 'next/navigation';

export const revalidate = 300;

// 分类映射
const categoryMap: Record<string, string> = {
  model: 'AI 模型',
  product: 'AI 产品',
  paper: 'AI 论文',
  tips: 'AI 技巧',
};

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
  {
    id: '9',
    title: 'DeepMind 发布 AlphaCode 3.0，编程能力超越人类',
    summary: 'DeepMind 发布 AlphaCode 3.0，在编程竞赛中的表现超越了 85% 的人类程序员。',
    published_at: new Date(Date.now() - 40 * 60 * 60 * 1000).toISOString(),
    source: 'DeepMind',
    category: 'model',
    url: 'https://deepmind.com',
    tags: ['AlphaCode', 'DeepMind', '编程'],
  },
  {
    id: '10',
    title: 'Stable Diffusion 4.0 发布，图像生成质量大幅提升',
    summary: 'Stability AI 发布 Stable Diffusion 4.0，在细节表现、色彩准确度和构图合理性方面都有显著改进。',
    published_at: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
    source: 'Stability AI',
    category: 'product',
    url: 'https://stability.ai',
    tags: ['Stable Diffusion', '图像生成'],
  },
];

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const categoryName = categoryMap[slug];

  if (!categoryName) {
    return {
      title: '分类不存在',
    };
  }

  return {
    title: categoryName,
    description: `${categoryName}相关的最新资讯`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const categoryName = categoryMap[slug];

  if (!categoryName) {
    notFound();
  }

  // 根据分类筛选数据
  const items = mockNews.filter(item => item.category === slug);

  return (
    <div className="container py-8">
      <Link href="/">
        <Button variant="ghost" size="sm" className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          返回首页
        </Button>
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold">{categoryName}</h1>
        <p className="mt-2 text-muted-foreground">
          {categoryName}相关的最新资讯
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
        {Object.entries(categoryMap).map(([key, name]) => (
          <Link
            key={key}
            href={`/category/${key}`}
            className={`rounded-full px-4 py-2 text-sm transition-colors whitespace-nowrap ${
              slug === key
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            }`}
          >
            {name}
          </Link>
        ))}
      </div>

      {/* News List */}
      <div className="space-y-4">
        {items.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">暂无{categoryName}相关资讯</p>
            </CardContent>
          </Card>
        ) : (
          items.map((item) => (
            <Card key={item.id} className="group hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="mb-2 flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {formatRelativeTime(item.published_at)}
                  </div>
                  <span>{item.source}</span>
                  {item.category && (
                    <span className="rounded-full bg-primary/10 px-2 py-1 text-primary">
                      {categoryMap[item.category]}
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
          ))
        )}
      </div>
    </div>
  );
}
