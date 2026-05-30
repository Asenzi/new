// 广告联盟配置类型
export type AdNetwork = 'adsense' | 'baidu' | 'sogou' | '360' | 'custom';

export interface AdConfig {
  network: AdNetwork;
  enabled: boolean;
  clientId?: string;
  siteId?: string;
  priority: number; // 优先级，数字越小优先级越高
}

export interface AdSlotConfig {
  id: string;
  name: string;
  format: 'banner' | 'square' | 'sidebar' | 'infeed' | 'custom';
  networks: {
    [key in AdNetwork]?: {
      slotId: string;
      enabled: boolean;
    };
  };
}

// 从环境变量读取配置
export const adNetworkConfigs: AdConfig[] = [
  {
    network: 'adsense',
    enabled: !!process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID,
    clientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID,
    priority: 1,
  },
  {
    network: 'baidu',
    enabled: !!process.env.NEXT_PUBLIC_BAIDU_UNION_ID,
    siteId: process.env.NEXT_PUBLIC_BAIDU_UNION_ID,
    priority: 2,
  },
  {
    network: 'sogou',
    enabled: !!process.env.NEXT_PUBLIC_SOGOU_UNION_ID,
    siteId: process.env.NEXT_PUBLIC_SOGOU_UNION_ID,
    priority: 3,
  },
  {
    network: '360',
    enabled: !!process.env.NEXT_PUBLIC_360_UNION_ID,
    siteId: process.env.NEXT_PUBLIC_360_UNION_ID,
    priority: 4,
  },
];

// 获取启用的广告联盟
export function getEnabledNetworks(): AdConfig[] {
  return adNetworkConfigs
    .filter(config => config.enabled)
    .sort((a, b) => a.priority - b.priority);
}

// 获取首选广告联盟
export function getPrimaryNetwork(): AdConfig | null {
  const enabled = getEnabledNetworks();
  return enabled.length > 0 ? enabled[0] : null;
}

// 广告轮播策略
export type AdRotationStrategy = 'priority' | 'random' | 'round-robin';

export function selectAdNetwork(
  strategy: AdRotationStrategy = 'priority',
  lastNetwork?: AdNetwork
): AdConfig | null {
  const enabled = getEnabledNetworks();

  if (enabled.length === 0) return null;
  if (enabled.length === 1) return enabled[0];

  switch (strategy) {
    case 'priority':
      return enabled[0];

    case 'random':
      return enabled[Math.floor(Math.random() * enabled.length)];

    case 'round-robin':
      if (!lastNetwork) return enabled[0];
      const currentIndex = enabled.findIndex(n => n.network === lastNetwork);
      const nextIndex = (currentIndex + 1) % enabled.length;
      return enabled[nextIndex];

    default:
      return enabled[0];
  }
}
