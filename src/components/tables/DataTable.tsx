// ═══════════════════════════════════════════════════════════════
// DataTable — component Extremly light (vanilla React)
// uses lodash-es for sorting (tree-shakeable)
// و legacyHelpers for chunking for comparison (not tree-shakeable)
// ═══════════════════════════════════════════════════════════════

import { transactions, type TransactionRow } from '@api/mockData';
import { cn } from '@utils/cn';
import { formatCurrency, formatDate } from '@utils/formatters';
import { chunkTransactions } from '@utils/legacyHelpers'; // ⚠️ lodash is used here intentionally to demonstrate the difference in tree-shaking effectiveness between lodash and lodash-es. This will be a key point in our bundle analysis later on.
import { sortBy } from 'lodash-es';
import { useMemo, useState } from 'react';

const PAGE_SIZE = 10;

const statusStyles: Record<TransactionRow['status'], string> = {
  active: 'bg-emerald-100 text-emerald-700',
  pending: 'bg-amber-100 text-amber-700',
  failed: 'bg-red-100 text-red-700',
};

const statusLabels: Record<TransactionRow['status'], string> = {
  active: 'Active',
  pending: 'Pending',
  failed: 'Failed',
};

export function DataTable() {
  const [page, setPage] = useState(0);

  // sort + chunk (mixing lodash-es and legacyHelpers intentionally to compare tree-shaking effectiveness in different module systems)
  const pages = useMemo(() => {
    const sorted = sortBy(transactions, 'date').reverse();
    return chunkTransactions(sorted, PAGE_SIZE);
  }, []);

  const currentRows = pages[page] ?? [];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-900">latest transactions</h3>

      <table className="w-full text-right">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="py-2 text-sm text-gray-600">id</th>
            <th className="py-2 text-sm text-gray-600">user</th>
            <th className="py-2 text-sm text-gray-600">amount</th>
            <th className="py-2 text-sm text-gray-600">date</th>
            <th className="py-2 text-sm text-gray-600">status</th>
          </tr>
        </thead>
        <tbody>
          {currentRows.map((row) => (
            <tr key={row.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-3 text-sm text-gray-700">{row.id}</td>
              <td className="py-3 text-sm text-gray-700">{row.user}</td>
              <td className="py-3 text-sm font-medium text-gray-900">
                {formatCurrency(row.revenue)}
              </td>
              <td className="py-3 text-sm text-gray-600">{formatDate(row.date)}</td>
              <td className="py-3">
                <span
                  className={cn(
                    'inline-block px-2 py-1 rounded-md text-xs font-medium',
                    statusStyles[row.status]
                  )}
                >
                  {statusLabels[row.status]}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <button
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          disabled={page === 0}
          className="px-4 py-2 text-sm bg-gray-100 rounded-md disabled:opacity-50"
        >
          previous
        </button>
        <span className="text-sm text-gray-600">
          page {page + 1} of {pages.length}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(pages.length - 1, p + 1))}
          disabled={page >= pages.length - 1}
          className="px-4 py-2 text-sm bg-gray-100 rounded-md disabled:opacity-50"
        >
          next
        </button>
      </div>
    </div>
  );
}
