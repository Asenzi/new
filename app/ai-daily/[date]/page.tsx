import { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { notFound } from 'next/navigation';
import { AdSense } from '@/components/ads/AdSense';
import { Breadcrumb } from '@/components/ui/breadcrumb';

export const revalidate = 300;

// 模拟日报数据
const mockDailies: Record<string, any> = {
  '2026-05-30': {
    date: '2026-05-30',
    title: '2026年5月30日 AI 行业日报',
    content: `## 今日要闻

### OpenAI 发布 GPT-5 预览版
OpenAI 今日宣布推出 GPT-5 预览版，在推理能力、代码生成和多模态理解方面都有显著提升。新模型在多个基准测试中超越了 GPT-4，特别是在复杂推理任务上表现出色。

### Anthropic Claude 支持 200K 上下文
Anthropic 宣布 Claude 3.5 Sonnet 现已支持 200K token 上下文窗口，这使得它能够处理更长的文档和更复杂的对话。这一更新将大大提升 Claude 在文档分析、代码审查等场景的应用价值。

### Google Gemini 2.0 正式发布
Google 发布 Gemini 2.0，新增实时语音对话功能，延迟低至 200ms。新版本还改进了多模态理解能力，能够更好地处理图像、视频和音频输入。

### Meta 开源 Llama 4
Meta 宣布开源 Llama 4 系列模型，最大版本参数达 700B，性能媲美 GPT-4。这是 Meta 在开源 AI 领域的又一重大贡献。

## 产品动态

### Midjourney V7 发布
Midjourney 发布 V7 版本，在图像细节、光影处理和文字渲染方面都有重大改进。新版本生成的图像更加逼真，文字渲染准确率大幅提升。

### OpenAI Sora 开放公测
OpenAI 宣布 Sora 视频生成模型开放公测，支持生成最长 60 秒的高质量视频。这标志着 AI 视频生成技术进入了新的阶段。

## 行业观察

AI 大模型的竞争进入白热化阶段，各大厂商纷纷推出更强大的模型和产品。开源与闭源的较量也愈发激烈，Meta 的 Llama 4 开源将对整个行业产生深远影响。

视频生成领域的突破预示着 AI 在创意产业的应用将更加广泛，未来可能会彻底改变内容创作的方式。`,
  },
  '2026-05-29': {
    date: '2026-05-29',
    title: '2026年5月29日 AI 行业日报',
    content: `## 今日要闻

### DeepMind 发布 AlphaCode 3.0
DeepMind 发布 AlphaCode 3.0，在编程竞赛中的表现超越了 85% 的人类程序员。新版本在代码理解、bug 修复和算法优化方面都有显著提升。

### 百度文心一言 4.0 正式上线
百度发布文心一言 4.0，在中文理解和生成能力上有重大突破。新版本支持更长的上下文，并改进了多轮对话能力。

### 字节跳动推出豆包大模型商业版
字节跳动正式推出豆包大模型商业版，面向企业客户提供 API 服务。定价策略相比国际竞品更具竞争力。

### 阿里云通义千问支持多模态
阿里云通义千问宣布支持多模态输入，可以同时处理文本、图像和语音。这使得它在实际应用场景中更加灵活。

## 行业动态

国内 AI 大模型市场竞争加剧，各大厂商纷纷推出商业化产品。价格战已经打响，这对于企业用户来说是个好消息。

编程 AI 助手的能力持续提升，AlphaCode 3.0 的表现表明 AI 在编程领域已经达到了专业水平。`,
  },
  '2026-05-28': {
    date: '2026-05-28',
    title: '2026年5月28日 AI 行业日报',
    content: `## 今日要闻

### Stability AI 发布 Stable Diffusion 4.0
Stability AI 发布 Stable Diffusion 4.0，图像生成质量大幅提升。新版本在细节表现、色彩准确度和构图合理性方面都有显著改进。

### Runway 推出 Gen-3 视频生成模型
Runway 推出 Gen-3 视频生成模型，支持更长时长和更高分辨率的视频生成。新模型在运动连贯性和场景一致性方面表现出色。

### Adobe Firefly 集成到全线产品
Adobe 宣布将 Firefly AI 集成到 Photoshop、Illustrator、Premiere Pro 等全线产品中。这将大大提升创意工作者的生产力。

### Canva 推出 AI 设计助手
Canva 推出 AI 设计助手功能，可以根据用户描述自动生成设计方案。这使得非专业用户也能快速创建高质量的设计作品。

## 行业观察

AI 在创意工具中的应用越来越深入，传统设计软件厂商纷纷拥抱 AI 技术。这一趋势将改变创意产业的工作方式。

视频生成技术的进步为内容创作者提供了新的可能性，未来可能会出现更多 AI 辅助的创作工具。`,
  },
};

interface PageProps {
  params: Promise<{
    date: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { date } = await params;
  const daily = mockDailies[date];

  if (!daily) {
    return {
      title: '日报不存在',
    };
  }

  return {
    title: daily.title,
    description: daily.content.substring(0, 160),
  };
}

export default async function DailyDetailPage({ params }: PageProps) {
  const { date } = await params;
  const daily = mockDailies[date];

  if (!daily) {
    notFound();
  }

  return (
    <div className="container py-8">
      <Breadcrumb
        items={[
          { name: 'AI 日报', href: '/ai-daily' },
          { name: daily.title, href: `/ai-daily/${date}` },
        ]}
      />

      <Link href="/ai-daily">
        <Button variant="ghost" size="sm" className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          返回日报列表
        </Button>
      </Link>

      <Card>
        <CardHeader>
          <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            {daily.date}
          </div>
          <CardTitle className="text-3xl">{daily.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            {daily.content.split('\n').map((line: string, index: number) => {
              // 在内容中间插入广告（大约在一半位置）
              const totalLines = daily.content.split('\n').length;
              const midPoint = Math.floor(totalLines / 2);

              if (index === midPoint) {
                return (
                  <div key={`ad-${index}`}>
                    <div className="my-8">
                      <AdSense
                        adSlot="6651418265"
                        adFormat="fluid"
                        style={{ display: 'block', textAlign: 'center' }}
                      />
                    </div>
                    {line.startsWith('## ') ? (
                      <h2 className="text-2xl font-bold mt-8 mb-4">{line.substring(3)}</h2>
                    ) : line.startsWith('### ') ? (
                      <h3 className="text-xl font-semibold mt-6 mb-3">{line.substring(4)}</h3>
                    ) : line.trim() === '' ? (
                      <br />
                    ) : (
                      <p className="mb-4 text-muted-foreground leading-relaxed">{line}</p>
                    )}
                  </div>
                );
              }

              if (line.startsWith('## ')) {
                return <h2 key={index} className="text-2xl font-bold mt-8 mb-4">{line.substring(3)}</h2>;
              } else if (line.startsWith('### ')) {
                return <h3 key={index} className="text-xl font-semibold mt-6 mb-3">{line.substring(4)}</h3>;
              } else if (line.trim() === '') {
                return <br key={index} />;
              } else {
                return <p key={index} className="mb-4 text-muted-foreground leading-relaxed">{line}</p>;
              }
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
