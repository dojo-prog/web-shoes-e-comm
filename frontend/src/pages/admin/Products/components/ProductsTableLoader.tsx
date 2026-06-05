interface LoaderProps {
  rowsCount?: number;
}

export const ProductsTableLoader = ({ rowsCount = 5 }: LoaderProps) => {
  const skeletonRows = Array.from({ length: rowsCount });
  const headers = [
    "product",
    "brand",
    "category",
    "price",
    "status",
    "actions",
  ];

  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-200 border-collapse text-left align-middle">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/70 backdrop-blur-sm">
              {headers.map((header, index) => (
                <th
                  key={index}
                  className={`px-6 py-3.5 text-[11px] font-bold uppercase tracking-wider text-gray-400 ${
                    index === headers.length - 1 ? "text-right" : "text-left"
                  }`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 bg-white animate-pulse">
            {skeletonRows.map((_, rowIndex) => (
              <tr key={rowIndex} className="bg-white">
                {/* Product Info */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 shrink-0 rounded-lg bg-gray-200" />
                    <div className="flex flex-col gap-2 min-w-0 w-32">
                      <div className="h-4 bg-gray-200 rounded w-full" />
                      <div className="h-3 bg-gray-150 rounded w-2/3" />
                    </div>
                  </div>
                </td>

                {/* Brand */}
                <td className="px-6 py-4">
                  <div className="h-6 w-16 bg-gray-200 rounded-md" />
                </td>

                {/* Category */}
                <td className="px-6 py-4">
                  <div className="h-4 w-28 bg-gray-200 rounded" />
                </td>

                {/* Price */}
                <td className="px-6 py-4">
                  <div className="h-4 w-16 bg-gray-200 rounded" />
                </td>

                {/* Status */}
                <td className="px-6 py-4">
                  <div className="h-6 w-20 bg-gray-200 rounded-full" />
                </td>

                {/* Actions */}
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-1.5 opacity-40">
                    <div className="h-8 w-8 rounded-lg bg-gray-200" />
                    <div className="h-8 w-8 rounded-lg bg-gray-200" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
