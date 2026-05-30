import { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'AI 日报',
  description: '每日精选 AI 行业热点资讯汇总',
};

export const revalidate = 300;

// 模拟日报数据
const mockDailies = [
  {
    date: '2026-05-30',
    title: '2026年5月30日 AI 行业日报',
    content: '今日 AI 行业热点：OpenAI 发布 GPT-5 预览版，性能大幅提升；Anthropic Claude 支持 200K 上下文；Google Gemini 2.0 正式发布；Meta 开源 Llama 4 系列模型。AI 视频生成领域也有重大进展，Midjourney V7 和 OpenAI Sora 相继发布更新。',
    summary: 'OpenAI 发布 GPT-5 预览版，Anthropic Claude 支持 200K 上下文，Google Gemini 2.0 正式发布',
  },
  {
    date: '2026-05-29',
    title: '2026年5月29日 AI 行业日报',
    content: '今日焦点：DeepMind 发布 AlphaCode 3.0，编程能力超越人类程序员；百度文心一言 4.0 正式上线；字节跳动推出豆包大模型商业版；阿里云通义千问支持多模态输入。',
    summary: 'DeepMind AlphaCode 3.0 发布，百度文心一言 4.0 上线，字节豆包商业版推出',
  },
  {
    date: '2026-05-28',
    title: '2026年5月28日 AI 行业日报',
    content: '重要动态：Stability AI 发布 Stable Diffusion 4.0；Runway 推出 Gen-3 视频生成模型；Adobe Firefly 集成到全线产品；Canva 推出 AI 设计助手。',
    summary: 'Stable Diffusion 4.0 发布，Runway Gen-3 推出，Adobe Firefly 全线集成',
  },
];

export default async function AIDaily() {
  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">AI 日报</h1>
        <p className="mt-2 text-muted-foreground">
          每日精选 AI 行业热点资讯汇总
        </p>
      </div>

      <div className="space-y-6">
        {mockDailies.map((daily) => (
          <Card key={daily.date} className="group hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                {daily.date}
              </div>
              <CardTitle className="group-hover:text-primary transition-colors">
                {daily.title}
              </CardTitle>
              <CardDescription className="line-clamp-2">
                {daily.summary}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4 line-clamp-3 text-muted-foreground">
                {daily.content}
              </p>
              <Link href={`/ai-daily/${daily.date}`}>
                <Button variant="link" className="px-0">
                  阅读完整日报
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
