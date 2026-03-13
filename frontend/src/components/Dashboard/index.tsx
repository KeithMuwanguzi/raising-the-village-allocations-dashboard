'use client';

import { useMemo } from 'react';
import { AlertCircle, X, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { useAllocations } from '@/hooks/useAllocations';
import { SummaryCards } from '@/components/SummaryCards';
import { Charts } from '@/components/Charts';
import { formatCurrency, formatNumber } from '@/utils/formatters';
import { calculateSummary, calculateTotalBudget } from '@/utils/calculations';
import { PageLoader } from '@/components/ui/LoadingSpinner';

const CLUSTER_COLORS: Record<string, string> = {
  'Cluster A': '#7c3aed',
  'Cluster B': '#0284c7',
  'Cluster C': '#d97706',
};
const DEFAULT_COLOR = '#64748b';

const TOOLTIP_STYLE = {
  backgroundColor: '#fff',
  border: '1px solid #e2e8f0',
  borderRadius: '8px',
  fontSize: '12px',
};

export const Dashboard = () => {
  const { allocations, loading, error, dismissError } = useAllocations();

  const summary = useMemo(() => calculateSummary(allocations), [allocations]);

  const clusterBreakdown = useMemo(() => {
    const map = new Map<string, { villages: number; beneficiaries: number; seeds: number; tools: number }>();
    allocations.forEach((a) => {
      const prev = map.get(a.cluster) ?? { villages: 0, beneficiaries: 0, seeds: 0, tools: 0 };
      map.set(a.cluster, {
        villages: prev.villages + 1,
        beneficiaries: prev.beneficiaries + a.beneficiaries,
        seeds: prev.seeds + a.seedsBudget,
        tools: prev.tools + a.toolsBudget,
      });
    });
    return Array.from(map.entries()).map(([name, d]) => ({ name, ...d, total: d.seeds + d.tools }));
  }, [allocations]);

  const topVillages = useMemo(
    () =>
      [...allocations]
        .map((a) => ({ ...a, total: calculateTotalBudget(a.seedsBudget, a.toolsBudget) }))
        .sort((a, b) => b.total - a.total)
        .slice(0, 6),
    [allocations]
  );

  if (loading && allocations.length === 0) return <PageLoader />;

  return (
    <div className="space-y-6">
      {error && (
        <div className="flex items-center gap-3 px-4 py-3 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
          <p className="text-sm text-red-700 flex-1">{error}</p>
          <button onClick={dismissError} className="text-red-400 hover:text-red-600 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* KPI cards */}
      <SummaryCards allocations={allocations} />

      {/* Charts */}
      <Charts allocations={allocations} />

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Cluster breakdown */}
        <div className="bg-white rounded-lg border border-slate-200 p-5">
          <h3 className="text-sm font-semibold text-slate-900 mb-4">Cluster Breakdown</h3>
          {clusterBreakdown.length === 0 ? (
            <p className="text-sm text-slate-400 py-8 text-center">No data</p>
          ) : (
            <div className="space-y-4">
              {clusterBreakdown.map((c) => {
                const pct = summary.grandTotal > 0 ? (c.total / summary.grandTotal) * 100 : 0;
                const color = CLUSTER_COLORS[c.name] ?? DEFAULT_COLOR;
                return (
                  <div key={c.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                        <span className="text-xs font-medium text-slate-700">{c.name}</span>
                        <span className="text-[11px] text-slate-400">
                          {c.villages}v · {formatNumber(c.beneficiaries)} beneficiaries
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-semibold text-slate-700">{formatCurrency(c.total)}</span>
                        <span className="text-[11px] text-slate-400 ml-1.5">{pct.toFixed(0)}%</span>
                      </div>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${pct}%`, backgroundColor: color }}
                      />
                    </div>
                  </div>
                );
              })}
              {/* Total row */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500">Grand Total</span>
                <span className="text-xs font-semibold text-slate-900">{formatCurrency(summary.grandTotal)}</span>
              </div>
            </div>
          )}
        </div>

        {/* Top villages */}
        <div className="bg-white rounded-lg border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-900">Top Villages by Budget</h3>
            <Link
              href="/allocations"
              className="flex items-center gap-1 text-xs text-brand-500 hover:text-brand-600 font-medium transition-colors"
            >
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          {topVillages.length === 0 ? (
            <p className="text-sm text-slate-400 py-8 text-center">No data</p>
          ) : (
            <div className="h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={topVillages}
                  layout="vertical"
                  margin={{ top: 0, right: 8, left: 0, bottom: 0 }}
                >
                  <XAxis
                    type="number"
                    hide
                  />
                  <YAxis
                    type="category"
                    dataKey="village"
                    width={80}
                    tick={{ fontSize: 11, fill: '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(v: number) => [formatCurrency(v), 'Budget']}
                    contentStyle={TOOLTIP_STYLE}
                    cursor={{ fill: '#f8fafc' }}
                  />
                  <Bar dataKey="total" radius={[0, 4, 4, 0]} maxBarSize={14}>
                    {topVillages.map((entry) => (
                      <Cell
                        key={entry.id}
                        fill={CLUSTER_COLORS[entry.cluster] ?? DEFAULT_COLOR}
                        opacity={0.85}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
