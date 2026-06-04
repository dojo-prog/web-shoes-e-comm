const headers = ["order id", "customer", "status", "payment status", "amount"];

const data = [
  {
    orderId: "ORD-1001",
    customer: "John Doe",
    status: "Delivered",
    paymentStatus: "Paid",
    amount: "₱1,250.00",
  },
  {
    orderId: "ORD-1002",
    customer: "Jane Smith",
    status: "Processing",
    paymentStatus: "Pending",
    amount: "₱3,450.00",
  },
  {
    orderId: "ORD-1003",
    customer: "Mark Wilson",
    status: "Shipped",
    paymentStatus: "Paid",
    amount: "₱2,799.00",
  },
  {
    orderId: "ORD-1004",
    customer: "Emily Clark",
    status: "Cancelled",
    paymentStatus: "Refunded",
    amount: "₱899.00",
  },
  {
    orderId: "ORD-1005",
    customer: "Michael Brown",
    status: "Delivered",
    paymentStatus: "Paid",
    amount: "₱1,999.00",
  },
];

const getStatusStyles = (status: string) => {
  switch (status) {
    case "Delivered":
      return "bg-green-100 text-green-700";
    case "Shipped":
      return "bg-blue-100 text-blue-700";
    case "Processing":
      return "bg-amber-100 text-amber-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

const RecentOrdersTable = () => {
  return (
    <div className="product-card bg-surface border border-card-border overflow-hidden">
      <div className="px-6 py-5 flex items-center justify-between border-b border-card-border">
        <h3 className="text-headline-md text-primary font-bold">
          Recent Orders
        </h3>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-card-border bg-surface/50">
              {headers.map((header, index) => (
                <th
                  key={header}
                  className={`px-6 py-4 text-label-md text-on-surface-variant font-semibold tracking-wider ${
                    index === headers.length - 1 ? "text-right" : "text-left"
                  }`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-card-border">
            {data.map((row) => (
              <tr
                key={row.orderId}
                className="hover:bg-neutral-slate/50 transition-colors duration-150"
              >
                <td className="px-6 py-4 text-body-md text-on-surface align-middle">
                  {row.orderId}
                </td>
                <td className="px-6 py-4 text-body-md text-on-surface align-middle">
                  {row.customer}
                </td>
                <td className="px-6 py-4 text-body-md align-middle">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusStyles(
                      row.status,
                    )}`}
                  >
                    {row.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-body-md text-on-surface-variant align-middle">
                  {row.paymentStatus}
                </td>
                <td className="px-6 py-4 text-body-md text-primary font-bold text-right align-middle">
                  {row.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 border-t border-card-border text-center">
        <button className="text-label-md font-semibold text-secondary hover:underline cursor-pointer">
          View All Orders
        </button>
      </div>
    </div>
  );
};

export default RecentOrdersTable;
