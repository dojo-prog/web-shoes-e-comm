interface LoaderProps {
  rowsCount?: number;
}

export const CategoriesTableLoader = ({ rowsCount = 5 }: LoaderProps) => {
  const skeletonRows = Array.from({ length: rowsCount });
  const headers = ["name", "slug", "date added", "actions"];

  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left align-middle">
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
                {/* 1. Category Name & ID Stack Skeleton */}
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-2 min-w-0 w-36">
                    <div className="h-4 bg-gray-200 rounded w-full" />
                    <div className="h-3 bg-gray-100 rounded w-3/4" />
                  </div>
                </td>

                {/* 2. Slug Badge Skeleton */}
                <td className="px-6 py-4">
                  <div className="h-6 w-24 bg-gray-200 rounded-md" />
                </td>

                {/* 3. Date Added Skeleton */}
                <td className="px-6 py-4">
                  <div className="h-4 w-24 bg-gray-200 rounded" />
                </td>

                {/* 4. Actions Skeleton */}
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
