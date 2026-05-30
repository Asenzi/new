import Link from 'next/link';

const footerLinks = {
  product: [
    { name: 'AI 资讯', href: '/ai-news' },
    { name: 'AI 日报', href: '/ai-daily' },
    { name: 'AI 模型', href: '/category/model' },
    { name: 'AI 工具', href: '/category/product' },
  ],
  company: [
    { name: 'OpenAI', href: '/company/openai' },
    { name: 'Anthropic', href: '/company/anthropic' },
    { name: 'Google', href: '/company/google' },
    { name: 'Meta', href: '/company/meta' },
  ],
  resources: [
    { name: 'RSS 订阅', href: '/rss.xml' },
    { name: 'Sitemap', href: '/sitemap.xml' },
  ],
};

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-4 text-sm font-semibold">产品</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">公司</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">资源</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">关于</h3>
            <p className="text-sm text-muted-foreground">
              专注于 AI 行业资讯、AI 日报、AI 工具动态、AI 模型动态的网站
            </p>
          </div>
        </div>

        <div className="mt-12 border-t pt-8">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} AI Daily Hub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
