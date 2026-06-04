import { PenIcon, TrashIcon } from "lucide-react";

const headers = [
  "order ID",
  "customer",
  "status",
  "payment status",
  "total",
  "action",
];

const OrdersTable = () => {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] border-collapse text-left align-middle">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/70 backdrop-blur-sm">
              {headers.map((header, index) => (
                <th
                  key={header}
                  className={`px-6 py-3.5 text-[11px] font-bold uppercase tracking-wider text-gray-500 ${
                    index === headers.length - 1 ? "text-right" : "text-left"
                  }`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 bg-white">
            <tr className="group transition-colors duration-200 hover:bg-gray-50/50">
              {/* Order ID */}
              <td className="px-6 py-4">
                <span className="font-mono text-sm font-semibold text-blue-600 transition-colors group-hover:text-blue-700">
                  #ORD-87329
                </span>
              </td>

              {/* Customer */}
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gray-100 to-gray-200 text-xs font-semibold text-gray-700 ring-1 ring-gray-200/50">
                    JD
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="truncate text-sm font-semibold text-gray-900">
                      John Doe
                    </span>
                    <span className="truncate text-xs text-gray-400">
                      john.doe@example.com
                    </span>
                  </div>
                </div>
              </td>

              {/* Status */}
              <td className="px-6 py-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 ring-1 ring-inset ring-amber-600/10">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  Processing
                </span>
              </td>

              {/* Payment Status */}
              <td className="px-6 py-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/10">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Paid
                </span>
              </td>

              {/* Total */}
              <td className="px-6 py-4">
                <span className="text-sm font-semibold tabular-nums text-gray-900">
                  ₱4,599.00
                </span>
              </td>

              {/* Action */}
              <td className="px-6 py-4">
                <div className="flex items-center justify-end gap-1.5">
                  <button className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 transition-all hover:bg-gray-50 hover:text-gray-900 active:scale-95 shadow-sm cursor-pointer">
                    <PenIcon size={14} className="stroke-[2.2]" />
                  </button>

                  <button className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent bg-white text-gray-500 transition-all hover:border-red-100 hover:bg-red-50 hover:text-red-600 active:scale-95 cursor-pointer">
                    <TrashIcon size={14} className="stroke-[2.2]" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersTable;
