// AIHOT API 类型定义

export interface AIHOTItem {
  id: string;
  title: string;
  summary?: string;
  url: string;
  source: string;
  category?: string;
  tags?: string[];
  published_at: string;
  created_at: string;
}

export interface AIHOTDaily {
  date: string;
  title: string;
  content: string;
  items: AIHOTItem[];
}

export interface AIHOTItemsParams {
  mode?: 'selected' | 'all';
  category?: string;
  q?: string;
  since?: string;
  take?: number;
  skip?: number;
}

export interface AIHOTDailiesParams {
  take?: number;
  skip?: number;
}

export interface AIHOTResponse<T> {
  data: T;
  total?: number;
  page?: number;
  pageSize?: number;
}
