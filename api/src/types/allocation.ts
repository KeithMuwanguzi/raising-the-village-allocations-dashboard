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
