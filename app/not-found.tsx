import Link from 'next/link';
import { Home, Search, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata = {
  title: '页面未找到 - 404',
  description: '抱歉，您访问的页面不存在。返回首页查看最新 AI 资讯。',
};

export default function NotFound() {
  return (
    <div className="container flex min-h-[calc(100vh-200px)] items-center justify-center py-16">
      <Card className="max-w-2xl">
        <CardHeader className="text-center">
          <div className="mb-4 flex justify-center">
            <div className="rounded-full bg-primary/10 p-6">
              <Search className="h-16 w-16 text-primary" />
            </div>
          </div>
          <CardTitle className="text-4xl font-bold">404 - 页面未找到</CardTitle>
          <CardDescription className="text-lg">
            抱歉，您访问的页面不存在或已被移除
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-center text-muted-foreground">
            可能的原因：
          </p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li>URL 地址输入错误</li>
            <li>页面已被删除或移动</li>
            <li>链接已过期</li>
          </ul>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/">
              <Button size="lg" className="w-full sm:w-auto">
                <Home className="mr-2 h-4 w-4" />
                返回首页
              </Button>
            </Link>
            <Link href="/ai-news">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                <Search className="mr-2 h-4 w-4" />
                浏览资讯
              </Button>
            </Link>
          </div>

          <div className="mt-8 border-t pt-6">
            <h3 className="mb-4 text-center font-semibold">热门页面</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link href="/ai-news" className="text-sm text-primary hover:underline">
                → AI 资讯列表
              </Link>
              <Link href="/ai-daily" className="text-sm text-primary hover:underline">
                → AI 日报
              </Link>
              <Link href="/category/model" className="text-sm text-primary hover:underline">
                → AI 模型
              </Link>
              <Link href="/category/product" className="text-sm text-primary hover:underline">
                → AI 产品
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
