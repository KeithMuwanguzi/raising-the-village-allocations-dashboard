'use client';

import { useMemo, type ElementType } from 'react';
import { Users, MapPin, Layers, Sprout, Wrench, TrendingUp } from 'lucide-react';
import { Allocation } from '@/types/allocation';
import { calculateSummary } from '@/utils/calculations';
import { formatCurrency, formatNumber } from '@/utils/formatters';

interface SummaryCardsProps {
  allocations: Allocation[];
}

interface SummaryCard {
  label: string;
  value: string;
  icon: ElementType;
  iconBg: string;
  iconColor: string;
  accent: string;
}

export const SummaryCards = ({ allocations }: SummaryCardsProps) => {
  const summary = useMemo(() => calculateSummary(allocations), [allocations]);

  const cards: SummaryCard[] = [
    { label: 'Clusters',      value: formatNumber(summary.clusters),           icon: Layers,     iconBg: 'bg-violet-50',  iconColor: 'text-violet-500', accent: 'border-violet-200' },
    { label: 'Villages',      value: formatNumber(summary.totalVillages),       icon: MapPin,     iconBg: 'bg-sky-50',     iconColor: 'text-sky-500',    accent: 'border-sky-200' },
    { label: 'Beneficiaries', value: formatNumber(summary.totalBeneficiaries),  icon: Users,      iconBg: 'bg-amber-50',   iconColor: 'text-amber-500',  accent: 'border-amber-200' },
    { label: 'Seeds Budget',  value: formatCurrency(summary.totalSeedsBudget),  icon: Sprout,     iconBg: 'bg-green-50',   iconColor: 'text-green-600',  accent: 'border-green-200' },
    { label: 'Tools Budget',  value: formatCurrency(summary.totalToolsBudget),  icon: Wrench,     iconBg: 'bg-slate-50',   iconColor: 'text-slate-500',  accent: 'border-slate-200' },
    { label: 'Total Budget',  value: formatCurrency(summary.grandTotal),        icon: TrendingUp, iconBg: 'bg-brand-50',   iconColor: 'text-brand-500',  accent: 'border-brand-200' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className={`bg-white rounded-lg border ${card.accent} p-4`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-slate-500 font-medium">{card.label}</span>
              <div className={`p-1.5 rounded-md ${card.iconBg}`}>
                <Icon className={`w-3.5 h-3.5 ${card.iconColor}`} />
              </div>
            </div>
            <p className="text-base font-semibold text-slate-900 truncate leading-tight">
              {card.value}
            </p>
          </div>
        );
      })}
    </div>
  );
};
