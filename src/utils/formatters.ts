// ═══════════════════════════════════════════════════════════════
// important here to use lodash-es to test tree-shaking effectiveness in different module systems
// we will use lodash in another file intentionally to compare tree-shaking effectiveness in different module systems
// to compare tree-shaking effectiveness in different module systems
// ═══════════════════════════════════════════════════════════════

import format from 'date-fns/format';

import { groupBy, sumBy } from 'lodash-es'; //

// arabic formatting for currency
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('ar-EG', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

// formatting percentage with + sign for positive values
export function formatPercent(value: number): string {
  return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`;
}

// arabic date formatting
export function formatDate(date: string): string {
  return format(new Date(date), 'dd MMM yyyy');
}

// ═══════════════════════════════════════════════════════════════
// Aggregation helpers — uses lodash-es under the hood, but we export our own functions to keep the API consistent
// ═══════════════════════════════════════════════════════════════

export function groupByStatus<T extends { status: string }>(items: T[]) {
  return groupBy(items, 'status');
}

export function totalRevenue<T extends { revenue: number }>(items: T[]): number {
  return sumBy(items, 'revenue');
}
