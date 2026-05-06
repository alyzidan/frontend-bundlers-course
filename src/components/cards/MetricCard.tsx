// ═══════════════════════════════════════════════════════════════
// MetricCard — KPI card with animation
// Uses framer-motion (heavy, ~100KB)
// This will be an excellent candidate for dynamic import in the splitting phase
// ═══════════════════════════════════════════════════════════════

import type { Metric } from '@api/mockData';
import { cn } from '@utils/cn';
import { formatCurrency, formatPercent } from '@utils/formatters';
import { motion } from 'framer-motion';
import { TrendingDown, TrendingUp } from 'lucide-react';

interface Props {
  metric: Metric;
  // delay for stagger animation
  delay?: number;
}

export function MetricCard({ metric, delay = 0 }: Props) {
  // Format the value based on the unit
  const formattedValue =
    metric.unit === 'currency'
      ? formatCurrency(metric.value)
      : metric.unit === 'percent'
        ? `${metric.value}%`
        : metric.value.toLocaleString('ar-EG');

  const isPositive = metric.change >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
    >
      <p className="text-sm text-gray-500 mb-2">{metric.label}</p>
      <p className="text-3xl font-bold text-gray-900 mb-3">{formattedValue}</p>

      <div
        className={cn(
          'flex items-center gap-1 text-sm',
          isPositive ? 'text-emerald-600' : 'text-red-600'
        )}
      >
        {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
        <span>{formatPercent(metric.change)}</span>
      </div>
    </motion.div>
  );
}
