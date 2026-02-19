import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Super Admin Settings' };

export default function SuperAdminSettingsPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl font-bold">System Settings</h2>
        <p className="text-gray-500">Configure global application settings</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="font-semibold text-gray-900 mb-2">Application</h3>
          <p className="text-sm text-gray-500 mb-4">Company name, timezone, branding</p>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-gray-500 block mb-1">Company Name</label>
              <input
                type="text"
                defaultValue="Parshwa Ply & Glass"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Timezone</label>
              <input
                type="text"
                defaultValue="Asia/Kolkata (IST)"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
              />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="font-semibold text-gray-900 mb-2">Security</h3>
          <p className="text-sm text-gray-500 mb-4">Password policy, session timeout</p>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-gray-500 block mb-1">Session Timeout (minutes)</label>
              <input
                type="number"
                defaultValue={60}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Min Password Length</label>
              <input
                type="number"
                defaultValue={8}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button className="px-6 py-2 bg-violet-600 text-white rounded-lg text-sm font-medium hover:bg-violet-700 transition-colors">
          Save Settings
        </button>
      </div>
    </div>
  );
}
