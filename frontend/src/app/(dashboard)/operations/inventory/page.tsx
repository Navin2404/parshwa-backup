import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Inventory' };

export default function InventoryPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Inventory</h1>
          <p className="text-gray-500 text-sm mt-1">Live stock tracking across warehouses.</p>
        </div>
        <button className="btn-primary">+ Adjust Stock</button>
      </div>

      {/* Category Filter */}
      <div className="card p-4 mb-4 flex flex-wrap gap-2">
        {['All', 'Plywood', 'Glass', 'Veneer', 'Laminate', 'Hardware'].map((cat) => (
          <button
            key={cat}
            className="px-3 py-1.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 hover:bg-orange-100 hover:text-orange-700 transition-colors"
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {['SKU', 'Product', 'Category', 'Brand', 'Stock', 'Min Stock', 'Status'].map(
                  (col) => (
                    <th
                      key={col}
                      className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide"
                    >
                      {col}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-gray-400 text-sm">
                  Connect backend API to load inventory.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
