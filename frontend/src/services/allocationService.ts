import { Allocation, CreateAllocationDto, UpdateAllocationDto } from '@/types/allocation';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
    throw new Error(body.error || `Request failed with status ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const getAllocations = async (): Promise<Allocation[]> => {
  const res = await fetch(`${API_BASE}/allocations`);
  return handleResponse<Allocation[]>(res);
};

export const createAllocation = async (data: CreateAllocationDto): Promise<Allocation> => {
  const res = await fetch(`${API_BASE}/allocations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse<Allocation>(res);
};

export const updateAllocation = async (id: number, data: UpdateAllocationDto): Promise<Allocation> => {
  const res = await fetch(`${API_BASE}/allocations/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse<Allocation>(res);
};

export const deleteAllocation = async (id: number): Promise<void> => {
  const res = await fetch(`${API_BASE}/allocations/${id}`, {
    method: 'DELETE',
  });
  return handleResponse<void>(res);
};
