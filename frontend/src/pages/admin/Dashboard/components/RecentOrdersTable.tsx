import { ArrowUpRight } from "lucide-react";

const headers = ["order id", "customer", "status", "payment status", "amount"];

const data = [
  {
    orderId: "ORD-1001",
    customer: "John Doe",
    email: "john.doe@example.com",
    status: "Delivered",
    paymentStatus: "Paid",
    amount: "₱1,250.00",
  },
  {
    orderId: "ORD-1002",
    customer: "Jane Smith",
    email: "jane.smith@example.com",
    status: "Processing",
    paymentStatus: "Pending",
    amount: "₱3,450.00",
  },
  {
    orderId: "ORD-1003",
    customer: "Mark Wilson",
    email: "m.wilson@example.com",
    status: "Shipped",
    paymentStatus: "Paid",
    amount: "₱2,799.00",
  },
  {
    orderId: "ORD-1004",
    customer: "Emily Clark",
    email: "emily.c@example.com",
    status: "Cancelled",
    paymentStatus: "Refunded",
    amount: "₱899.00",
  },
  {
    orderId: "ORD-1005",
    customer: "Michael Brown",
    email: "m.brown@example.com",
    status: "Delivered",
    paymentStatus: "Paid",
    amount: "₱1,999.00",
  },
];

const getStatusStyles = (status: string) => {
  switch (status) {
    case "Delivered":
      return "bg-emerald-50 text-emerald-700 ring-emerald-600/10 dot-emerald-500";
    case "Shipped":
      return "bg-blue-50 text-blue-700 ring-blue-600/10 dot-blue-500";
    case "Processing":
      return "bg-amber-50 text-amber-800 ring-amber-600/10 dot-amber-500";
    case "Cancelled":
      return "bg-red-50 text-red-700 ring-red-600/10 dot-red-500";
    default:
      return "bg-gray-50 text-gray-700 ring-gray-600/10 dot-gray-500";
  }
};

const getPaymentStyles = (status: string) => {
  switch (status) {
    case "Paid":
      return "bg-gray-100 text-gray-800 font-semibold";
    case "Pending":
      return "bg-gray-50 text-gray-500 border border-gray-200/60";
    case "Refunded":
      return "bg-gray-100 text-gray-500 line-through decoration-gray-300";
    default:
      return "bg-gray-50 text-gray-600";
  }
};

const RecentOrdersTable = () => {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-gray-100 bg-white px-6 py-5">
        <div className="flex flex-col gap-0.5">
          <h3 className="text-base font-bold text-gray-900">Recent Orders</h3>
          <p className="text-xs text-gray-500">
            Overview of the latest store transactions
          </p>
        </div>
        <button className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 text-xs font-semibold text-gray-600 shadow-sm transition-all hover:bg-gray-50 hover:text-gray-900 active:scale-95 cursor-pointer">
          <span>View All</span>
          <ArrowUpRight size={14} className="text-gray-400" />
        </button>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-210 border-collapse text-left align-middle">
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
            {data.map((row) => {
              const statusClass = getStatusStyles(row.status);
              const dotBg =
                statusClass
                  .split(" ")
                  .find((c) => c.startsWith("dot-"))
                  ?.replace("dot-", "bg-") || "bg-gray-500";

              return (
                <tr
                  key={row.orderId}
                  className="group transition-colors duration-200 hover:bg-gray-50/50"
                >
                  {/* Order ID */}
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm font-semibold text-blue-600 transition-colors group-hover:text-blue-700">
                      #{row.orderId.split("-")[1] || row.orderId}
                    </span>
                  </td>

                  {/* Customer */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gray-50 to-gray-100 text-xs font-bold text-gray-600 ring-1 ring-gray-200/50">
                        {row.customer
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="truncate text-sm font-semibold text-gray-900">
                          {row.customer}
                        </span>
                        <span className="truncate text-xs text-gray-400 font-medium">
                          {row.email}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusClass.replace(/dot-\w+-\d+/, "")}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${dotBg}`} />
                      {row.status}
                    </span>
                  </td>

                  {/* Payment Status */}
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium tracking-wide ${getPaymentStyles(row.paymentStatus)}`}
                    >
                      {row.paymentStatus}
                    </span>
                  </td>

                  {/* Amount */}
                  <td className="px-6 py-4 text-right">
                    <span className="text-sm font-semibold tabular-nums text-gray-900">
                      {row.amount}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentOrdersTable;
