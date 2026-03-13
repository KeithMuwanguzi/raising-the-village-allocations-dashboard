import { Allocation } from '../types/allocation';

let nextId = 5;

export const db: Allocation[] = [
  {
    id: 1,
    village: 'Kiyindi',
    cluster: 'Cluster A',
    beneficiaries: 120,
    seedsBudget: 2000000,
    toolsBudget: 1500000,
  },
  {
    id: 2,
    village: 'Buwunga',
    cluster: 'Cluster A',
    beneficiaries: 90,
    seedsBudget: 1600000,
    toolsBudget: 1200000,
  },
  {
    id: 3,
    village: 'Nabuganyi',
    cluster: 'Cluster B',
    beneficiaries: 140,
    seedsBudget: 2500000,
    toolsBudget: 1800000,
  },
  {
    id: 4,
    village: 'Kalagala',
    cluster: 'Cluster C',
    beneficiaries: 110,
    seedsBudget: 2100000,
    toolsBudget: 1300000,
  },
];

export const getNextId = (): number => nextId++;
