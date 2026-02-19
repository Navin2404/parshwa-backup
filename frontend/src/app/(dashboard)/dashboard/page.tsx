import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Dashboard' };

// Server Component — fetch summary data here via your API
// Example: const summary = await fetchDashboardData();

export default function DashboardPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Welcome back to Parshwa Ply & Glass.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Active Orders', value: '—', color: 'text-blue-600' },
          { label: 'Revenue (Month)', value: '—', color: 'text-green-600' },
          { label: 'Low Stock Items', value: '—', color: 'text-orange-600' },
          { label: 'Pending Payments', value: '—', color: 'text-red-600' },
        ].map((kpi) => (
          <div key={kpi.label} className="card p-4">
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">
              {kpi.label}
            </p>
            <p className={`text-2xl font-bold ${kpi.color}`}>{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Placeholder for charts / tables */}
      <div className="card p-6 text-center text-gray-400 text-sm">
        Connect the backend API to populate dashboard analytics.
      </div>
    </div>
  );
}
