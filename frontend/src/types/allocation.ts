export interface Allocation {
  id: number;
  village: string;
  cluster: string;
  beneficiaries: number;
  seedsBudget: number;
  toolsBudget: number;
}

export type CreateAllocationDto = Omit<Allocation, 'id'>;
export type UpdateAllocationDto = Partial<CreateAllocationDto>;

export interface AllocationFormData {
  village: string;
  cluster: string;
  beneficiaries: string;
  seedsBudget: string;
  toolsBudget: string;
}

export interface BudgetSummary {
  clusters: number;
  totalVillages: number;
  totalBeneficiaries: number;
  totalSeedsBudget: number;
  totalToolsBudget: number;
  grandTotal: number;
}

export type SortField = 'totalBudget' | 'seedsBudget' | 'toolsBudget' | 'beneficiaries' | 'village' | 'cluster';
export type SortDirection = 'asc' | 'desc';

export interface TableFilters {
  search: string;
  cluster: string;
  sortField: SortField;
  sortDirection: SortDirection;
  page: number;
  pageSize: number;
}
