// ═══════════════════════════════════════════════════════════════
// RevenueChart — Line chart using recharts
// Recharts is massive (~500KB) — it will clearly appear in the vendor chunk
// ═══════════════════════════════════════════════════════════════

import { revenueData } from '@api/mockData';
import { formatCurrency } from '@utils/formatters';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export function RevenueChart() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-900">Revenue and Profit</h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={revenueData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="date" stroke="#888" />
          <YAxis stroke="#888" tickFormatter={(v) => `$${v / 1000}k`} />
          <Tooltip
            formatter={(value) => (typeof value === 'number' ? formatCurrency(value) : '')}
            contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb' }}
          />
          <Legend />
          <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} name="Revenue" />
          <Line type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} name="Profit" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
