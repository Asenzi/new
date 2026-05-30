import { PrismaClient } from '@prisma/client';
import { aihotClient } from '../lib/aihot';
import { generateSlug } from '../lib/utils';

const prisma = new PrismaClient();

/**
 * 同步资讯数据
 */
async function syncNewsItems() {
  console.log('开始同步资讯数据...');

  try {
    // 获取最新资讯
    const items = await aihotClient.getSelectedItems({ take: 100 });
    console.log(`获取到 ${items.length} 条资讯`);

    let created = 0;
    let updated = 0;
    let skipped = 0;

    for (const item of items) {
      try {
        // 检查是否已存在
        const existing = await prisma.newsItem.findUnique({
          where: { sourceId: item.id },
        });

        const slug = generateSlug(item.title);

        if (existing) {
          // 更新现有记录
          await prisma.newsItem.update({
            where: { id: existing.id },
            data: {
              title: item.title,
              summary: item.summary,
              sourceUrl: item.url,
              sourceName: item.source,
              category: item.category,
              publishedAt: new Date(item.published_at),
            },
          });
          updated++;
        } else {
          // 创建新记录
          await prisma.newsItem.create({
            data: {
              sourceId: item.id,
              title: item.title,
              slug,
              summary: item.summary,
              sourceUrl: item.url,
              sourceName: item.source,
              category: item.category,
              publishedAt: new Date(item.published_at),
              status: 'published',
            },
          });
          created++;
        }
      } catch (error) {
        console.error(`处理资讯失败 (${item.id}):`, error);
        skipped++;
      }
    }

    console.log(`同步完成: 新增 ${created}, 更新 ${updated}, 跳过 ${skipped}`);
  } catch (error) {
    console.error('同步资讯失败:', error);
    throw error;
  }
}

/**
 * 同步日报数据
 */
async function syncDailyReports() {
  console.log('开始同步日报数据...');

  try {
    // 获取最近 30 天的日报
    const dailies = await aihotClient.getDailies({ take: 30 });
    console.log(`获取到 ${dailies.length} 条日报`);

    let created = 0;
    let updated = 0;

    for (const daily of dailies) {
      try {
        const existing = await prisma.dailyReport.findUnique({
          where: { date: daily.date },
        });

        if (existing) {
          await prisma.dailyReport.update({
            where: { id: existing.id },
            data: {
              title: daily.title,
              content: daily.content,
            },
          });
          updated++;
        } else {
          await prisma.dailyReport.create({
            data: {
              date: daily.date,
              title: daily.title,
              content: daily.content,
            },
          });
          created++;
        }
      } catch (error) {
        console.error(`处理日报失败 (${daily.date}):`, error);
      }
    }

    console.log(`日报同步完成: 新增 ${created}, 更新 ${updated}`);
  } catch (error) {
    console.error('同步日报失败:', error);
    throw error;
  }
}

/**
 * 主函数
 */
async function main() {
  console.log('=== 开始数据同步 ===');
  console.log(`时间: ${new Date().toISOString()}`);

  try {
    await syncNewsItems();
    await syncDailyReports();
    console.log('=== 数据同步完成 ===');
  } catch (error) {
    console.error('数据同步失败:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
