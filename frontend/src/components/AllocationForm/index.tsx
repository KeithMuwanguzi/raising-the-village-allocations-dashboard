'use client';

import { useState, useEffect, useMemo, type ReactNode, type FormEvent } from 'react';
import { Allocation, AllocationFormData, CreateAllocationDto } from '@/types/allocation';
import { calculateTotalBudget } from '@/utils/calculations';
import { formatCurrency } from '@/utils/formatters';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

interface AllocationFormProps {
  existingClusters: string[];
  editingAllocation?: Allocation | null;
  onSubmit: (data: CreateAllocationDto) => Promise<void>;
  onCancel: () => void;
  isSubmitting: boolean;
}

interface FormErrors {
  village?: string;
  cluster?: string;
  beneficiaries?: string;
  seedsBudget?: string;
  toolsBudget?: string;
}

const EMPTY_FORM: AllocationFormData = {
  village: '',
  cluster: '',
  beneficiaries: '',
  seedsBudget: '',
  toolsBudget: '',
};

const validate = (data: AllocationFormData): FormErrors => {
  const errors: FormErrors = {};
  if (!data.village.trim()) errors.village = 'Village name is required';
  if (!data.cluster.trim()) errors.cluster = 'Cluster is required';
  if (!data.beneficiaries || isNaN(Number(data.beneficiaries)) || Number(data.beneficiaries) <= 0)
    errors.beneficiaries = 'Enter a positive number of beneficiaries';
  if (!data.seedsBudget || isNaN(Number(data.seedsBudget)) || Number(data.seedsBudget) < 0)
    errors.seedsBudget = 'Enter a valid seeds budget (≥ 0)';
  if (!data.toolsBudget || isNaN(Number(data.toolsBudget)) || Number(data.toolsBudget) < 0)
    errors.toolsBudget = 'Enter a valid tools budget (≥ 0)';
  return errors;
};

export const AllocationForm = ({
  existingClusters,
  editingAllocation,
  onSubmit,
  onCancel,
  isSubmitting,
}: AllocationFormProps) => {
  const [form, setForm] = useState<AllocationFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof AllocationFormData, boolean>>>({});

  useEffect(() => {
    if (editingAllocation) {
      setForm({
        village: editingAllocation.village,
        cluster: editingAllocation.cluster,
        beneficiaries: String(editingAllocation.beneficiaries),
        seedsBudget: String(editingAllocation.seedsBudget),
        toolsBudget: String(editingAllocation.toolsBudget),
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
    setTouched({});
  }, [editingAllocation]);

  const totalBudget = useMemo(() => {
    const seeds = parseFloat(form.seedsBudget) || 0;
    const tools = parseFloat(form.toolsBudget) || 0;
    return calculateTotalBudget(seeds, tools);
  }, [form.seedsBudget, form.toolsBudget]);

  const handleChange = (field: keyof AllocationFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const newErrors = validate({ ...form, [field]: value });
      setErrors((prev) => ({ ...prev, [field]: newErrors[field] }));
    }
  };

  const handleBlur = (field: keyof AllocationFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const newErrors = validate(form);
    setErrors((prev) => ({ ...prev, [field]: newErrors[field] }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const allTouched = Object.keys(EMPTY_FORM).reduce(
      (acc, key) => ({ ...acc, [key]: true }),
      {} as Record<keyof AllocationFormData, boolean>
    );
    setTouched(allTouched);
    const newErrors = validate(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    await onSubmit({
      village: form.village.trim(),
      cluster: form.cluster.trim(),
      beneficiaries: Number(form.beneficiaries),
      seedsBudget: Number(form.seedsBudget),
      toolsBudget: Number(form.toolsBudget),
    });
  };

  const uniqueClusters = useMemo(
    () => Array.from(new Set(existingClusters)).sort(),
    [existingClusters]
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field
          label="Cluster"
          error={touched.cluster ? errors.cluster : undefined}
          required
        >
          <input
            list="cluster-options"
            value={form.cluster}
            onChange={(e) => handleChange('cluster', e.target.value)}
            onBlur={() => handleBlur('cluster')}
            placeholder="e.g. Cluster A"
            className={inputClass(touched.cluster && !!errors.cluster)}
          />
          <datalist id="cluster-options">
            {uniqueClusters.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </Field>

        <Field
          label="Village Name"
          error={touched.village ? errors.village : undefined}
          required
        >
          <input
            type="text"
            value={form.village}
            onChange={(e) => handleChange('village', e.target.value)}
            onBlur={() => handleBlur('village')}
            placeholder="e.g. Kiyindi"
            className={inputClass(touched.village && !!errors.village)}
          />
        </Field>
      </div>

      <Field
        label="Number of Beneficiaries"
        error={touched.beneficiaries ? errors.beneficiaries : undefined}
        required
      >
        <input
          type="number"
          min={1}
          value={form.beneficiaries}
          onChange={(e) => handleChange('beneficiaries', e.target.value)}
          onBlur={() => handleBlur('beneficiaries')}
          placeholder="e.g. 120"
          className={inputClass(touched.beneficiaries && !!errors.beneficiaries)}
        />
      </Field>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field
          label="Seeds Budget (UGX)"
          error={touched.seedsBudget ? errors.seedsBudget : undefined}
          required
        >
          <input
            type="number"
            min={0}
            value={form.seedsBudget}
            onChange={(e) => handleChange('seedsBudget', e.target.value)}
            onBlur={() => handleBlur('seedsBudget')}
            placeholder="e.g. 2000000"
            className={inputClass(touched.seedsBudget && !!errors.seedsBudget)}
          />
        </Field>

        <Field
          label="Tools Budget (UGX)"
          error={touched.toolsBudget ? errors.toolsBudget : undefined}
          required
        >
          <input
            type="number"
            min={0}
            value={form.toolsBudget}
            onChange={(e) => handleChange('toolsBudget', e.target.value)}
            onBlur={() => handleBlur('toolsBudget')}
            placeholder="e.g. 1500000"
            className={inputClass(touched.toolsBudget && !!errors.toolsBudget)}
          />
        </Field>
      </div>

      <div className="flex items-center justify-between px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg">
        <span className="text-sm font-medium text-slate-600">Total Budget</span>
        <span className="text-sm font-bold text-brand-600">
          {formatCurrency(totalBudget)}
        </span>
      </div>

      <div className="flex justify-end gap-2 pt-1">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-brand-500 hover:bg-brand-600 rounded-lg transition-colors disabled:opacity-70"
        >
          {isSubmitting && <LoadingSpinner size="sm" />}
          {isSubmitting ? 'Saving...' : editingAllocation ? 'Save Changes' : 'Add Allocation'}
        </button>
      </div>
    </form>
  );
};

const inputClass = (hasError?: boolean) =>
  `w-full px-3 py-2 text-sm rounded-lg border bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 transition-colors ${
    hasError
      ? 'border-red-300 focus:ring-red-200'
      : 'border-slate-200 focus:ring-brand-300 focus:border-brand-400'
  }`;

const Field = ({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) => (
  <div className="space-y-1.5">
    <label className="block text-sm font-medium text-slate-700">
      {label}
      {required && <span className="text-brand-500 ml-0.5">*</span>}
    </label>
    {children}
    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
  </div>
);
