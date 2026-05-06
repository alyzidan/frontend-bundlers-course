export type RevenuePoint = {
  date: string;
  revenue: number;
  profit: number;
};
export type HeatmapCell = {
  day: number;
  hour: number;
  value: number;
};

export type Metric = {
  id: string;
  label: string;
  value: number;
  change: number;
  unit: 'currency' | 'percent' | 'count';
};

export type TransactionRow = {
  id: string;
  user: string;
  revenue: number;
  date: string;
  status: 'active' | 'pending' | 'failed';
};

export const revenueData: RevenuePoint[] = Array.from({ length: 12 }, (_, i) => ({
  date: `2024-${String(i + 1).padStart(2, '0')}`,
  revenue: Math.floor(50_000 + Math.random() * 80_000),
  profit: Math.floor(10_000 + Math.random() * 30_000),
}));

export const heatmapData: HeatmapCell[] = Array.from({ length: 7 }, (_, day) =>
  Array.from({ length: 24 }, (_, hour) => ({
    day,
    hour,
    // higher values during business hours (9am-5pm) on weekdays, lower otherwise
    value: Math.floor(
      (day >= 1 && day <= 5 && hour >= 9 && hour <= 17 ? 60 : 20) + Math.random() * 40
    ),
  }))
).flat();

export const metrics: Metric[] = [
  { id: '1', label: 'total revenue', value: 1_245_300, change: 12.5, unit: 'currency' },
  { id: '2', label: 'active users', value: 24_891, change: 8.2, unit: 'count' },
  { id: '3', label: 'conversion rate', value: 3.4, change: -1.2, unit: 'percent' },
  { id: '4', label: 'average session', value: 247, change: 4.8, unit: 'count' },
];

export const transactions: TransactionRow[] = Array.from({ length: 50 }, (_, i) => ({
  id: `TX-${1000 + i}`,
  user: `user_${i + 1}@example.com`,
  revenue: Math.floor(100 + Math.random() * 5000),
  date: new Date(2024, 0, 1 + i).toISOString(),
  status: (['active', 'pending', 'failed'] as const)[Math.floor(Math.random() * 3)],
}));
