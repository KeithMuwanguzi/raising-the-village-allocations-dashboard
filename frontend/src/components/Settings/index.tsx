'use client';

import { useState } from 'react';
import { User, Building2, Bell, Shield } from 'lucide-react';

const Section = ({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) => (
  <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
    <div className="flex items-center gap-2.5 px-5 py-4 border-b border-slate-100">
      <Icon className="w-4 h-4 text-slate-400" />
      <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
    </div>
    <div className="px-5 py-5">{children}</div>
  </div>
);

const Field = ({ label, value }: { label: string; value: string }) => (
  <div className="grid grid-cols-3 gap-4 py-2.5 border-b border-slate-50 last:border-0">
    <span className="text-xs font-medium text-slate-500 pt-0.5">{label}</span>
    <span className="col-span-2 text-sm text-slate-900">{value}</span>
  </div>
);

const Toggle = ({ label, description, defaultOn = false }: { label: string; description: string; defaultOn?: boolean }) => {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
      <div>
        <p className="text-sm font-medium text-slate-800">{label}</p>
        <p className="text-xs text-slate-400 mt-0.5">{description}</p>
      </div>
      <button
        onClick={() => setOn((v) => !v)}
        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${on ? 'bg-brand-500' : 'bg-slate-200'}`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform ${on ? 'translate-x-5' : 'translate-x-0.5'}`}
        />
      </button>
    </div>
  );
};

export const SettingsPage = () => (
  <div className="max-w-2xl space-y-5">

    {/* Profile */}
    <Section title="Profile" icon={User}>
      <div className="flex items-center gap-4 mb-5 pb-5 border-b border-slate-100">
        <div className="w-12 h-12 rounded-full bg-brand-500 flex items-center justify-center flex-shrink-0">
          <span className="text-sm font-bold text-white">JN</span>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">Jane Nakato</p>
          <p className="text-xs text-slate-400">Program Manager · Eastern Uganda</p>
        </div>
        <button className="ml-auto text-xs font-medium text-brand-500 hover:text-brand-600 transition-colors">
          Edit photo
        </button>
      </div>
      <Field label="Full name"     value="Jane Nakato" />
      <Field label="Email"         value="j.nakato@raisingthevillage.org" />
      <Field label="Role"          value="Program Manager" />
      <Field label="Phone"         value="+256 700 123 456" />
      <Field label="Joined"        value="January 2023" />
    </Section>

    {/* Organisation */}
    <Section title="Organisation" icon={Building2}>
      <Field label="Organisation"  value="Raising The Village" />
      <Field label="Country"       value="Uganda" />
      <Field label="Region"        value="Eastern Uganda" />
      <Field label="Program Year"  value="2025" />
      <Field label="Focus areas"   value="Seeds, Tools, Agricultural inputs" />
    </Section>

    {/* Notifications */}
    <Section title="Notifications" icon={Bell}>
      <Toggle label="Email reports"    description="Receive weekly budget summaries via email"     defaultOn />
      <Toggle label="Weekly digest"    description="Overview of all allocation activity each Monday" defaultOn />
      <Toggle label="Budget alerts"    description="Notify when cluster budget exceeds 80%"          />
      <Toggle label="New allocations"  description="Alert when a new village is added"              />
    </Section>

    {/* Security */}
    <Section title="Security" icon={Shield}>
      <Field label="Password"      value="••••••••••" />
      <Field label="2FA"           value="Disabled" />
      <Field label="Last login"    value="Today, 09:14 AM" />
      <div className="pt-3 flex gap-3">
        <button className="px-4 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
          Change password
        </button>
        <button className="px-4 py-2 text-xs font-medium text-brand-600 border border-brand-200 rounded-lg hover:bg-brand-50 transition-colors">
          Enable 2FA
        </button>
      </div>
    </Section>

  </div>
);
