'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, BarChart3, Settings, X } from 'lucide-react';

const NAV = [
  { label: 'Dashboard',   href: '/',            icon: LayoutDashboard },
  { label: 'Allocations', href: '/allocations',  icon: BarChart3 },
  { label: 'Settings',    href: '/settings',     icon: Settings },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const pathname = usePathname();

  return (
    <aside
      className={`fixed inset-y-0 left-0 w-56 bg-white border-r border-slate-200 flex flex-col z-30 transition-transform duration-200 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
    >
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-4 h-14 border-b border-slate-100 flex-shrink-0">
        <button
          onClick={onClose}
          className="lg:hidden p-1 rounded text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors mr-1"
        >
          <X className="w-4 h-4" />
        </button>
        <Image src="/logo.png" alt="RTV" width={30} height={30} className="rounded-full" priority />
        <div className="min-w-0">
          <p className="text-xs font-bold text-slate-900 leading-none truncate">Raising The Village</p>
          <p className="text-[10px] text-slate-400 mt-0.5">Budget Dashboard</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="px-2.5 mb-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
          Menu
        </p>
        {NAV.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-2.5 py-2 rounded-md text-sm transition-colors ${
                active
                  ? 'bg-brand-50 text-brand-600 font-semibold'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon className={`w-4 h-4 flex-shrink-0 ${active ? 'text-brand-500' : 'text-slate-400'}`} />
              <span>{label}</span>
              {active && <span className="ml-auto w-1 h-4 rounded-full bg-brand-400" />}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 pb-4 flex-shrink-0 border-t border-slate-100 pt-3">
        <div className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2.5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-700">Program Year 2025</p>
            <span className="text-[10px] font-medium text-brand-500 bg-brand-50 border border-brand-100 px-1.5 py-0.5 rounded">Active</span>
          </div>
          <p className="text-[10px] text-slate-400 mt-1">Eastern Uganda</p>
        </div>
      </div>
    </aside>
  );
};
