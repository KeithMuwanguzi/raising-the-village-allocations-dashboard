'use client';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'w-4 h-4 border-2',
  md: 'w-8 h-8 border-3',
  lg: 'w-12 h-12 border-4',
};

export const LoadingSpinner = ({ size = 'md', className = '' }: LoadingSpinnerProps) => (
  <div
    className={`${sizeClasses[size]} rounded-full border-slate-200 border-t-brand-500 animate-spin ${className}`}
    role="status"
    aria-label="Loading"
  />
);

export const PageLoader = () => (
  <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
    <LoadingSpinner size="lg" />
    <p className="text-sm text-slate-400 animate-pulse">Loading allocations...</p>
  </div>
);

export const TableSkeleton = () => (
  <div className="space-y-3 animate-pulse">
    {Array.from({ length: 5 }).map((_, i) => (
      <div key={i} className="flex gap-4 px-4 py-4">
        <div className="h-4 bg-slate-100 rounded-full w-24" />
        <div className="h-4 bg-slate-100 rounded-full w-28" />
        <div className="h-4 bg-slate-100 rounded-full w-16" />
        <div className="h-4 bg-slate-100 rounded-full w-32" />
        <div className="h-4 bg-slate-100 rounded-full w-32" />
        <div className="h-4 bg-slate-100 rounded-full w-32 ml-auto" />
      </div>
    ))}
  </div>
);
