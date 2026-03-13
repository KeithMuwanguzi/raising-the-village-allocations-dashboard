'use client';

import Image from 'next/image';

export const Header = () => {
  const today = new Date().toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="Raising The Village"
              width={32}
              height={32}
              className="rounded-full"
              priority
            />
            <span className="text-sm font-semibold text-slate-900">Raising The Village</span>
            <span className="hidden sm:block text-slate-300 text-sm">|</span>
            <span className="hidden sm:block text-sm text-slate-500">Budget Dashboard</span>
          </div>
          <span className="text-xs text-slate-400">{today}</span>
        </div>
      </div>
    </header>
  );
};
