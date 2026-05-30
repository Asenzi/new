import type {
  AIHOTItem,
  AIHOTDaily,
  AIHOTItemsParams,
  AIHOTDailiesParams,
  AIHOTResponse,
} from './types';

const AIHOT_API_BASE = process.env.AIHOT_API_BASE_URL || 'https://api.aihot.com';

class AIHOTClient {
  private baseURL: string;

  constructor(baseURL: string = AIHOT_API_BASE) {
    this.baseURL = baseURL;
  }

  private async fetch<T>(endpoint: string, params?: Record<string, any>): Promise<T> {
    try {
      const url = new URL(`${this.baseURL}${endpoint}`);

      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            url.searchParams.append(key, String(value));
          }
        });
      }

      const response = await fetch(url.toString(), {
        headers: {
          'Content-Type': 'application/json',
        },
        next: {
          revalidate: 300, // 5 分钟缓存
        },
      });

      if (!response.ok) {
        throw new Error(`AIHOT API Error: ${response.status} ${response.statusText}`);
      }

      return response.json();
    } catch (error) {
      // API 调用失败，静默处理
      console.error(`AIHOT API fetch failed for ${endpoint}:`, error);
      throw error;
    }
  }

  /**
   * 获取资讯列表
   * GET /api/public/items
   */
  async getItems(params?: AIHOTItemsParams): Promise<AIHOTItem[]> {
    const response = await this.fetch<AIHOTResponse<AIHOTItem[]>>('/api/public/items', params);
    return response.data || response as any;
  }

  /**
   * 获取精选资讯
   */
  async getSelectedItems(params?: Omit<AIHOTItemsParams, 'mode'>): Promise<AIHOTItem[]> {
    return this.getItems({ ...params, mode: 'selected' });
  }

  /**
   * 获取全部资讯
   */
  async getAllItems(params?: Omit<AIHOTItemsParams, 'mode'>): Promise<AIHOTItem[]> {
    return this.getItems({ ...params, mode: 'all' });
  }

  /**
   * 按分类获取资讯
   */
  async getItemsByCategory(category: string, params?: Omit<AIHOTItemsParams, 'category'>): Promise<AIHOTItem[]> {
    return this.getItems({ ...params, category });
  }

  /**
   * 搜索资讯
   */
  async searchItems(query: string, params?: Omit<AIHOTItemsParams, 'q'>): Promise<AIHOTItem[]> {
    return this.getItems({ ...params, q: query });
  }

  /**
   * 获取指定时间后的资讯
   */
  async getItemsSince(since: string, params?: Omit<AIHOTItemsParams, 'since'>): Promise<AIHOTItem[]> {
    return this.getItems({ ...params, since });
  }

  /**
   * 获取今日日报
   * GET /api/public/daily
   */
  async getTodayDaily(): Promise<AIHOTDaily> {
    return this.fetch<AIHOTDaily>('/api/public/daily');
  }

  /**
   * 获取指定日期的日报
   * GET /api/public/daily/{date}
   */
  async getDailyByDate(date: string): Promise<AIHOTDaily> {
    return this.fetch<AIHOTDaily>(`/api/public/daily/${date}`);
  }

  /**
   * 获取日报列表
   * GET /api/public/dailies
   */
  async getDailies(params?: AIHOTDailiesParams): Promise<AIHOTDaily[]> {
    const response = await this.fetch<AIHOTResponse<AIHOTDaily[]>>('/api/public/dailies', params);
    return response.data || response as any;
  }
}

// 导出单例
export const aihotClient = new AIHOTClient();

// 导出类以便测试
export { AIHOTClient };
