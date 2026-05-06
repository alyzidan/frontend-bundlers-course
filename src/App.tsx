// ═══════════════════════════════════════════════════════════════
// App — the root component
// in this step we are adding all parts (Dashboard)
// in step 4 we will add routing and lazy loading
// ═══════════════════════════════════════════════════════════════

import { metrics } from '@api/mockData';
import { MetricCard } from '@components/cards/MetricCard';
import { HeatmapChart } from '@components/charts/HeatmapChart';
import { RevenueChart } from '@components/charts/RevenueChart';
import { DataTable } from '@components/tables/DataTable';

export function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600 mt-1">Overview of performance metrics</p>
        </header>

        {/* Metric Cards Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {metrics.map((metric, i) => (
            <MetricCard key={metric.id} metric={metric} delay={i * 0.1} />
          ))}
        </section>

        {/* Charts Row */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <RevenueChart />
          <HeatmapChart />
        </section>

        {/* Table */}
        <section>
          <DataTable />
        </section>
      </div>
    </div>
  );
}
