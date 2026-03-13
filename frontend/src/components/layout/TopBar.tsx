'use client';

import { usePathname } from 'next/navigation';
import { Bell, Menu } from 'lucide-react';

const PAGE_META: Record<string, { title: string; subtitle: string }> = {
  '/':             { title: 'Dashboard',   subtitle: 'Program overview and key metrics' },
  '/allocations':  { title: 'Allocations', subtitle: 'Manage village budget allocations' },
  '/settings':     { title: 'Settings',    subtitle: 'Account and application preferences' },
};

interface TopBarProps {
  onMenuToggle: () => void;
}

export const TopBar = ({ onMenuToggle }: TopBarProps) => {
  const pathname = usePathname();
  const meta = PAGE_META[pathname] ?? PAGE_META['/'];

  return (
    <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-6 flex-shrink-0 sticky top-0 z-20">
      {/* Left: hamburger + page title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-1.5 rounded-md text-slate-500 hover:bg-slate-100 transition-colors"
          aria-label="Toggle menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-sm font-semibold text-slate-900">{meta.title}</h1>
          <p className="text-xs text-slate-400">{meta.subtitle}</p>
        </div>
      </div>

      {/* Right: bell + user */}
      <div className="flex items-center gap-2">
        <button
          className="relative p-1.5 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-brand-500" />
        </button>

        <div className="flex items-center gap-2.5 ml-1 pl-3 border-l border-slate-200">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center flex-shrink-0 shadow-sm">
            <span className="text-[11px] font-bold text-white">JN</span>
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-slate-900 leading-none">Jane Nakato</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Program Manager</p>
          </div>
        </div>
      </div>
    </header>
  );
};
