import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  fetchAllocations,
  addAllocation,
  editAllocation,
  removeAllocation,
  setSelectedAllocation,
  clearError,
} from '@/store/slices/allocationsSlice';
import { Allocation, CreateAllocationDto, UpdateAllocationDto } from '@/types/allocation';

export const useAllocations = () => {
  const dispatch = useAppDispatch();
  const { items, loading, submitting, error, selectedAllocation } = useAppSelector(
    (state) => state.allocations
  );

  useEffect(() => {
    dispatch(fetchAllocations());
  }, [dispatch]);

  const create = async (data: CreateAllocationDto): Promise<void> => {
    await dispatch(addAllocation(data)).unwrap();
  };

  const update = async (id: number, data: UpdateAllocationDto): Promise<void> => {
    await dispatch(editAllocation({ id, data })).unwrap();
  };

  const remove = async (id: number): Promise<void> => {
    await dispatch(removeAllocation(id)).unwrap();
  };

  const selectAllocation = (allocation: Allocation | null): void => {
    dispatch(setSelectedAllocation(allocation));
  };

  const dismissError = (): void => {
    dispatch(clearError());
  };

  return {
    allocations: items,
    loading,
    submitting,
    error,
    selectedAllocation,
    create,
    update,
    remove,
    selectAllocation,
    dismissError,
  };
};
