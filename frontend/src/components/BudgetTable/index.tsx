'use client';

import { useState, useMemo } from 'react';
import { Search, ChevronUp, ChevronDown, ChevronsUpDown, Pencil, Trash2, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import { Allocation, SortField, SortDirection } from '@/types/allocation';
import { calculateTotalBudget, exportToCSV } from '@/utils/calculations';
import { formatCurrency, formatNumber } from '@/utils/formatters';
import { TableSkeleton } from '@/components/ui/LoadingSpinner';

interface BudgetTableProps {
  allocations: Allocation[];
  loading: boolean;
  onAddNew: () => void;
  onEdit: (allocation: Allocation) => void;
  onDelete: (allocation: Allocation) => void;
}

const PAGE_SIZE = 5;

const CLUSTER_COLORS: Record<string, string> = {
  'Cluster A': 'bg-violet-100 text-violet-700',
  'Cluster B': 'bg-sky-100 text-sky-700',
  'Cluster C': 'bg-amber-100 text-amber-700',
};

const clusterBadgeClass = (cluster: string) =>
  CLUSTER_COLORS[cluster] || 'bg-slate-100 text-slate-600';

export const BudgetTable = ({ allocations, loading, onAddNew, onEdit, onDelete }: BudgetTableProps) => {
  const [search, setSearch] = useState('');
  const [clusterFilter, setClusterFilter] = useState('');
  const [sortField, setSortField] = useState<SortField>('village');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [page, setPage] = useState(1);

  const uniqueClusters = useMemo(
    () => Array.from(new Set(allocations.map((a) => a.cluster))).sort(),
    [allocations]
  );

  const filtered = useMemo(() => {
    let result = [...allocations];
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((a) => a.village.toLowerCase().includes(q));
    }
    if (clusterFilter) {
      result = result.filter((a) => a.cluster === clusterFilter);
    }
    result.sort((a, b) => {
      let aVal: number | string;
      let bVal: number | string;
      switch (sortField) {
        case 'totalBudget':
          aVal = calculateTotalBudget(a.seedsBudget, a.toolsBudget);
          bVal = calculateTotalBudget(b.seedsBudget, b.toolsBudget);
          break;
        case 'seedsBudget':
          aVal = a.seedsBudget;
          bVal = b.seedsBudget;
          break;
        case 'toolsBudget':
          aVal = a.toolsBudget;
          bVal = b.toolsBudget;
          break;
        case 'beneficiaries':
          aVal = a.beneficiaries;
          bVal = b.beneficiaries;
          break;
        case 'cluster':
          aVal = a.cluster;
          bVal = b.cluster;
          break;
        default:
          aVal = a.village.toLowerCase();
          bVal = b.village.toLowerCase();
      }
      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
    return result;
  }, [allocations, search, clusterFilter, sortField, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
    setPage(1);
  };

  const handleSearch = (v: string) => {
    setSearch(v);
    setPage(1);
  };

  const handleClusterFilter = (v: string) => {
    setClusterFilter(v);
    setPage(1);
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ChevronsUpDown className="w-3.5 h-3.5 text-slate-400" />;
    return sortDirection === 'asc'
      ? <ChevronUp className="w-3.5 h-3.5 text-brand-600" />
      : <ChevronDown className="w-3.5 h-3.5 text-brand-600" />;
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center gap-2">
          <div className="flex items-center gap-2 flex-1">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search village..."
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs rounded-md border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-brand-300 w-40"
              />
            </div>
            <select
              value={clusterFilter}
              onChange={(e) => handleClusterFilter(e.target.value)}
              className="px-2.5 py-1.5 text-xs rounded-md border border-slate-200 bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-brand-300"
            >
              <option value="">All Clusters</option>
              {uniqueClusters.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <span className="text-xs text-slate-400">{filtered.length} record{filtered.length !== 1 ? 's' : ''}</span>
          </div>
          <button
            onClick={() => exportToCSV(filtered)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 border border-slate-200 hover:bg-slate-50 rounded-md transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
      </div>

      <div className="overflow-x-auto">
        {loading ? (
          <div className="py-4">
            <TableSkeleton />
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                {([
                  { label: 'Cluster', field: 'cluster' as SortField },
                  { label: 'Village', field: 'village' as SortField },
                  { label: 'Beneficiaries', field: 'beneficiaries' as SortField },
                  { label: 'Seeds Budget', field: 'seedsBudget' as SortField },
                  { label: 'Tools Budget', field: 'toolsBudget' as SortField },
                  { label: 'Total Budget', field: 'totalBudget' as SortField },
                ] as { label: string; field: SortField }[]).map(({ label, field }) => (
                  <th
                    key={field}
                    onClick={() => handleSort(field)}
                    className="px-4 py-2.5 text-left text-xs font-medium text-slate-500 cursor-pointer select-none hover:text-slate-700 whitespace-nowrap"
                  >
                    <span className="flex items-center gap-1">
                      {label}
                      <SortIcon field={field} />
                    </span>
                  </th>
                ))}
                <th className="px-4 py-2.5 text-right text-xs font-medium text-slate-500">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-sm text-slate-400">
                    {search || clusterFilter ? 'No allocations match your filters.' : 'No allocations yet. Add one to get started.'}
                  </td>
                </tr>
              ) : (
                paginated.map((allocation) => (
                  <tr
                    key={allocation.id}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-4 py-2.5 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium ${clusterBadgeClass(allocation.cluster)}`}>
                        {allocation.cluster}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 font-medium text-slate-900 whitespace-nowrap">
                      {allocation.village}
                    </td>
                    <td className="px-4 py-2.5 text-slate-500 whitespace-nowrap text-xs">
                      {formatNumber(allocation.beneficiaries)}
                    </td>
                    <td className="px-4 py-2.5 text-slate-600 whitespace-nowrap tabular-nums text-xs">
                      {formatCurrency(allocation.seedsBudget)}
                    </td>
                    <td className="px-4 py-2.5 text-slate-600 whitespace-nowrap tabular-nums text-xs">
                      {formatCurrency(allocation.toolsBudget)}
                    </td>
                    <td className="px-4 py-2.5 text-slate-900 font-medium whitespace-nowrap tabular-nums text-xs">
                      {formatCurrency(calculateTotalBudget(allocation.seedsBudget, allocation.toolsBudget))}
                    </td>
                    <td className="px-4 py-2.5 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => onEdit(allocation)}
                          className="p-1.5 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDelete(allocation)}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      {!loading && totalPages > 1 && (
        <div className="px-4 py-2.5 border-t border-slate-200 flex items-center justify-between bg-slate-50">
          <span className="text-xs text-slate-500">
            Page {safePage} of {totalPages}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage === 1}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-7 h-7 text-xs rounded-lg font-medium transition-colors ${
                  p === safePage
                    ? 'bg-brand-500 text-white'
                    : 'text-slate-500 hover:bg-slate-100'
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage === totalPages}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
