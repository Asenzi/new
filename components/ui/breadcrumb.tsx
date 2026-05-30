import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { BreadcrumbSchema } from '@/components/seo/StructuredData';

export interface BreadcrumbItem {
  name: string;
  href: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  // 添加首页到面包屑
  const allItems = [
    { name: '首页', href: '/' },
    ...items,
  ];

  // 为结构化数据准备完整 URL
  const schemaItems = allItems.map(item => ({
    name: item.name,
    url: `${siteUrl}${item.href}`,
  }));

  return (
    <>
      <BreadcrumbSchema items={schemaItems} />
      <nav aria-label="面包屑导航" className="mb-6">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          {allItems.map((item, index) => {
            const isLast = index === allItems.length - 1;

            return (
              <li key={item.href} className="flex items-center gap-2">
                {index === 0 && <Home className="h-4 w-4" />}
                {isLast ? (
                  <span className="font-medium text-foreground">{item.name}</span>
                ) : (
                  <>
                    <Link
                      href={item.href}
                      className="hover:text-foreground transition-colors"
                    >
                      {item.name}
                    </Link>
                    <ChevronRight className="h-4 w-4" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
