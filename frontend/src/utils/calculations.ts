import { Allocation, BudgetSummary } from '@/types/allocation';

export const calculateTotalBudget = (seedsBudget: number, toolsBudget: number): number => {
  return seedsBudget + toolsBudget;
};

export const calculateSummary = (allocations: Allocation[]): BudgetSummary => {
  const clusters = new Set(allocations.map((a) => a.cluster)).size;
  const totalVillages = allocations.length;
  const totalBeneficiaries = allocations.reduce((sum, a) => sum + a.beneficiaries, 0);
  const totalSeedsBudget = allocations.reduce((sum, a) => sum + a.seedsBudget, 0);
  const totalToolsBudget = allocations.reduce((sum, a) => sum + a.toolsBudget, 0);
  const grandTotal = totalSeedsBudget + totalToolsBudget;

  return {
    clusters,
    totalVillages,
    totalBeneficiaries,
    totalSeedsBudget,
    totalToolsBudget,
    grandTotal,
  };
};

export const getBudgetByCluster = (allocations: Allocation[]): { name: string; seedsBudget: number; toolsBudget: number; total: number }[] => {
  const clusterMap = new Map<string, { seedsBudget: number; toolsBudget: number }>();

  allocations.forEach((a) => {
    const current = clusterMap.get(a.cluster) || { seedsBudget: 0, toolsBudget: 0 };
    clusterMap.set(a.cluster, {
      seedsBudget: current.seedsBudget + a.seedsBudget,
      toolsBudget: current.toolsBudget + a.toolsBudget,
    });
  });

  return Array.from(clusterMap.entries())
    .map(([name, budgets]) => ({
      name,
      seedsBudget: budgets.seedsBudget,
      toolsBudget: budgets.toolsBudget,
      total: budgets.seedsBudget + budgets.toolsBudget,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
};

export const getBudgetDistribution = (allocations: Allocation[]): { name: string; value: number }[] => {
  const totalSeedsBudget = allocations.reduce((sum, a) => sum + a.seedsBudget, 0);
  const totalToolsBudget = allocations.reduce((sum, a) => sum + a.toolsBudget, 0);

  return [
    { name: 'Seeds Budget', value: totalSeedsBudget },
    { name: 'Tools Budget', value: totalToolsBudget },
  ];
};

export const exportToCSV = (allocations: Allocation[]): void => {
  const headers = ['Cluster', 'Village', 'Beneficiaries', 'Seeds Budget (UGX)', 'Tools Budget (UGX)', 'Total Budget (UGX)'];
  const rows = allocations.map((a) => [
    a.cluster,
    a.village,
    a.beneficiaries,
    a.seedsBudget,
    a.toolsBudget,
    calculateTotalBudget(a.seedsBudget, a.toolsBudget),
  ]);

  const csvContent = [headers, ...rows].map((row) => row.join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `allocations-${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};
