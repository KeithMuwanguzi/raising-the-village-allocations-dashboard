'use client';

import { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer,
} from 'recharts';
import { Allocation } from '@/types/allocation';
import { getBudgetByCluster, getBudgetDistribution } from '@/utils/calculations';
import { formatCurrency } from '@/utils/formatters';

interface ChartsProps {
  allocations: Allocation[];
}

const PIE_COLORS = ['#22c55e', '#e05428'];
const BAR_COLORS = { seeds: '#22c55e', tools: '#e05428' };
const TOOLTIP_STYLE = {
  backgroundColor: '#fff',
  border: '1px solid #e2e8f0',
  borderRadius: '8px',
  fontSize: '12px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
};

const fmt = (v: number) => {
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(0)}K`;
  return `${v}`;
};

const EmptyChart = () => (
  <div className="flex flex-col items-center justify-center h-full gap-2">
    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
      <span className="text-slate-300 text-base">∅</span>
    </div>
    <p className="text-xs text-slate-400">No data — add allocations to see charts</p>
  </div>
);

export const Charts = ({ allocations }: ChartsProps) => {
  const clusterData  = useMemo(() => getBudgetByCluster(allocations), [allocations]);
  const distData     = useMemo(() => getBudgetDistribution(allocations), [allocations]);
  const distTotal    = useMemo(() => distData.reduce((s, d) => s + d.value, 0), [distData]);
  const distEmpty    = distData.every((d) => d.value === 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

      {/* ── Bar Chart ── */}
      <div className="bg-white rounded-lg border border-slate-200 p-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Budget by Cluster</h3>
            <p className="text-xs text-slate-400 mt-0.5">Seeds vs Tools per cluster</p>
          </div>
          <div className="flex items-center gap-3 pt-0.5">
            <span className="flex items-center gap-1.5 text-xs text-slate-500">
              <span className="w-2 h-2 rounded-full bg-green-500" />Seeds
            </span>
            <span className="flex items-center gap-1.5 text-xs text-slate-500">
              <span className="w-2 h-2 rounded-full bg-brand-500" />Tools
            </span>
          </div>
        </div>
        <div className="h-[200px]">
          {clusterData.length === 0 ? <EmptyChart /> : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={clusterData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={40} />
                <Tooltip
                  formatter={(v: number) => [formatCurrency(v), '']}
                  contentStyle={TOOLTIP_STYLE}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="seedsBudget" name="Seeds" fill={BAR_COLORS.seeds} radius={[4, 4, 0, 0]} maxBarSize={36} />
                <Bar dataKey="toolsBudget" name="Tools" fill={BAR_COLORS.tools} radius={[4, 4, 0, 0]} maxBarSize={36} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* ── Donut Chart ── */}
      <div className="bg-white rounded-lg border border-slate-200 p-5">
        <div className="mb-3">
          <h3 className="text-sm font-semibold text-slate-900">Budget Distribution</h3>
          <p className="text-xs text-slate-400 mt-0.5">Seeds vs Tools total ratio</p>
        </div>

        {distEmpty ? (
          <div className="h-[200px]"><EmptyChart /></div>
        ) : (
          <div className="flex flex-col items-center gap-4">
            {/* Chart with center label overlay */}
            <div className="relative h-[160px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={distData}
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={74}
                    paddingAngle={3}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {distData.map((_e, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(v: number) => [formatCurrency(v), '']}
                    contentStyle={TOOLTIP_STYLE}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Center label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[10px] text-slate-400 uppercase tracking-wide">Total</span>
                <span className="text-[10px] font-semibold text-slate-900 leading-tight">
                  {formatCurrency(distTotal)}
                </span>
              </div>
            </div>

            {/* Custom legend */}
            <div className="flex items-center justify-center gap-8 w-full border-t border-slate-100 pt-3">
              {distData.map((item, i) => {
                const pct = distTotal > 0 ? ((item.value / distTotal) * 100).toFixed(0) : '0';
                return (
                  <div key={item.name} className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: PIE_COLORS[i] }}
                    />
                    <div>
                      <p className="text-xs font-medium text-slate-700 leading-none">{item.name}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{formatCurrency(item.value)} · {pct}%</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

    </div>
  );
};
