'use client';

import { useState, useMemo } from 'react';
import { Plus, AlertCircle, X } from 'lucide-react';
import { useAllocations } from '@/hooks/useAllocations';
import { BudgetTable } from '@/components/BudgetTable';
import { AllocationForm } from '@/components/AllocationForm';
import { Modal } from '@/components/ui/Modal';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Allocation, CreateAllocationDto } from '@/types/allocation';

export const AllocationsPage = () => {
  const {
    allocations, loading, submitting, error,
    selectedAllocation, create, update, remove,
    selectAllocation, dismissError,
  } = useAllocations();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Allocation | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const existingClusters = useMemo(
    () => Array.from(new Set(allocations.map((a) => a.cluster))),
    [allocations]
  );

  const handleAddNew = () => { selectAllocation(null); setIsFormOpen(true); };
  const handleEdit = (a: Allocation) => { selectAllocation(a); setIsFormOpen(true); };
  const handleClose = () => { setIsFormOpen(false); selectAllocation(null); };

  const handleSubmit = async (data: CreateAllocationDto) => {
    if (selectedAllocation) await update(selectedAllocation.id, data);
    else await create(data);
    handleClose();
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try { await remove(deleteTarget.id); }
    finally { setIsDeleting(false); setDeleteTarget(null); }
  };

  return (
    <div className="space-y-4">
      {/* Page action bar */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          {allocations.length} allocation{allocations.length !== 1 ? 's' : ''} across all clusters
        </p>
        <button
          onClick={handleAddNew}
          className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-brand-500 hover:bg-brand-600 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Allocation
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-3 px-4 py-3 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
          <p className="text-sm text-red-700 flex-1">{error}</p>
          <button onClick={dismissError} className="text-red-400 hover:text-red-600 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <BudgetTable
        allocations={allocations}
        loading={loading}
        onAddNew={handleAddNew}
        onEdit={handleEdit}
        onDelete={(a) => setDeleteTarget(a)}
      />

      <Modal
        isOpen={isFormOpen}
        onClose={handleClose}
        title={selectedAllocation ? 'Edit Allocation' : 'Add New Allocation'}
      >
        <AllocationForm
          existingClusters={existingClusters}
          editingAllocation={selectedAllocation}
          onSubmit={handleSubmit}
          onCancel={handleClose}
          isSubmitting={submitting}
        />
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Allocation"
        message={`Are you sure you want to delete the allocation for "${deleteTarget?.village}"? This action cannot be undone.`}
        confirmLabel="Delete"
        isDestructive
        isLoading={isDeleting}
      />
    </div>
  );
};
