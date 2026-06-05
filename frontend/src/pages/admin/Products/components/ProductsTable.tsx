import { PenIcon, TrashIcon } from "lucide-react";
import useProductStore from "../../../../features/products/store/product.store";
import useModalStore from "../../../../features/ui/store/modal.store";
import { ProductsTableLoader } from "./ProductsTableLoader";
import { EmptyProductsState } from "./EmptyProductsState";

const headers = ["product", "brand", "category", "price", "status", "actions"];

const ProductsTable = () => {
  const { products, fetchingProducts } = useProductStore();
  const { openProductModal } = useModalStore();

  if (fetchingProducts) return <ProductsTableLoader rowsCount={5} />;

  if (!products || products.length === 0)
    return <EmptyProductsState onAddProductClick={openProductModal} />;

  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-200 border-collapse text-left align-middle">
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
              {/* Product */}
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 shrink-0 rounded-lg border border-gray-100 bg-gray-50 object-cover shadow-sm transition-transform group-hover:scale-[1.02]" />
                  <div className="flex flex-col min-w-0">
                    <span className="truncate text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      Velocity X-1 Runner
                    </span>
                    <span className="text-xs font-medium text-gray-400">
                      ID: 12331287329
                    </span>
                  </div>
                </div>
              </td>

              {/* Brand */}
              <td className="px-6 py-4">
                <span className="inline-flex items-center rounded-md bg-gray-100 px-2 py-1 text-xs font-bold tracking-wide text-gray-700">
                  ELITE STEP
                </span>
              </td>

              {/* Category */}
              <td className="px-6 py-4">
                <span className="text-sm font-medium text-gray-600">
                  Men's Running Shoe
                </span>
              </td>

              {/* Price */}
              <td className="px-6 py-4">
                <span className="text-sm font-semibold tabular-nums text-gray-900">
                  ₱4,599.00
                </span>
              </td>

              {/* Status */}
              <td className="px-6 py-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/10">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Active
                </span>
              </td>

              {/* Actions */}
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

export default ProductsTable;
