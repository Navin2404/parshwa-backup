import type { Metadata } from 'next';
import { Shield, Users, ShoppingCart, Settings, TrendingUp } from 'lucide-react';

export const metadata: Metadata = { title: 'Super Admin — Overview' };

const OVERVIEW_STATS = [
  { label: 'Total Users', value: '4', icon: Users, color: 'text-violet-600', bg: 'bg-violet-50' },
  { label: 'Active Admins', value: '1', icon: Shield, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Active Roles', value: '4', icon: Settings, color: 'text-green-600', bg: 'bg-green-50' },
  { label: 'System Health', value: '100%', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
];

const ROLE_SUMMARY = [
  { role: 'ADMIN', label: 'Administrator', count: 1, desc: 'Full ERP access — all modules', color: 'bg-red-100 text-red-700 border-red-200' },
  { role: 'MANAGEMENT', label: 'Management', count: 1, desc: 'All modules except user creation', color: 'bg-purple-100 text-purple-700 border-purple-200' },
  { role: 'SALES', label: 'Sales Team', count: 1, desc: 'Orders, customers, invoices', color: 'bg-green-100 text-green-700 border-green-200' },
  { role: 'OPERATIONS', label: 'Operations', count: 1, desc: 'Inventory, vendors, logistics', color: 'bg-orange-100 text-orange-700 border-orange-200' },
];

export default function SuperAdminOverviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">System Overview</h1>
        <p className="text-gray-500 text-sm mt-1">Manage users, roles and system-wide settings.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {OVERVIEW_STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-0.5">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Roles Summary */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Role Summary</h2>
          <p className="text-sm text-gray-500">Users grouped by their access roles</p>
        </div>
        <div className="divide-y divide-gray-100">
          {ROLE_SUMMARY.map((item) => (
            <div key={item.role} className="px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${item.color}`}>
                  {item.role}
                </span>
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.label}</p>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
              </div>
              <span className="text-lg font-bold text-gray-700">{item.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid sm:grid-cols-2 gap-4">
        <a
          href="/super-admin/users"
          className="flex items-center gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-violet-300 transition-all group"
        >
          <div className="w-12 h-12 rounded-xl bg-violet-50 flex items-center justify-center group-hover:bg-violet-100 transition-colors">
            <Users className="w-6 h-6 text-violet-600" />
          </div>
          <div>
            <p className="font-semibold text-gray-900">Manage Users</p>
            <p className="text-sm text-gray-500">Create, edit, and deactivate user accounts</p>
          </div>
        </a>
        <a
          href="/super-admin/settings"
          className="flex items-center gap-4 p-5 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-violet-300 transition-all group"
        >
          <div className="w-12 h-12 rounded-xl bg-violet-50 flex items-center justify-center group-hover:bg-violet-100 transition-colors">
            <Settings className="w-6 h-6 text-violet-600" />
          </div>
          <div>
            <p className="font-semibold text-gray-900">System Settings</p>
            <p className="text-sm text-gray-500">Configure system-wide preferences</p>
          </div>
        </a>
      </div>
    </div>
  );
}
