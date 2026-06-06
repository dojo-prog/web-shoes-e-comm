import { PenIcon, TrashIcon, CalendarIcon, Loader2Icon } from "lucide-react";
import useBrandStore from "../../../../features/brands/store/brand.store";
import useModalStore from "../../../../features/ui/store/modal.store";
import { BrandsTableLoader } from "./BrandsTableLoader";
import { EmptyBrandsState } from "./EmptyBrandsState";
import type { Brand } from "@web-shoes-e-comm/shared";

const headers = ["brand", "date added", "actions"];

const BrandsTable = () => {
  const { brands, fetchingBrands, removeBrand, removing } = useBrandStore();
  const { openBrandModal } = useModalStore();

  if (fetchingBrands) return <BrandsTableLoader rowsCount={5} />;

  if (!brands || brands.length === 0)
    return (
      <EmptyBrandsState onAddBrandClick={() => openBrandModal("create")} />
    );

  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left align-middle">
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
            {brands.map((brand: Brand) => (
              <tr
                key={brand.id}
                className="group transition-colors duration-200 hover:bg-gray-50/50"
              >
                {/* Brand Profile (logo_url & name) */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    {brand.logo_url ? (
                      <img
                        src={brand.logo_url}
                        alt={`${brand.name} logo`}
                        className="h-12 w-12 shrink-0 rounded-lg border border-gray-100 bg-gray-50 object-contain p-1 shadow-sm transition-transform group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="h-12 w-12 shrink-0 rounded-lg border border-gray-100 bg-gray-50 shadow-sm flex items-center justify-center font-bold text-gray-400 select-none uppercase">
                        {brand.name.charAt(0)}
                      </div>
                    )}
                    <div className="flex flex-col min-w-0">
                      <span className="truncate text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {brand.name}
                      </span>
                      <span className="text-xs font-medium text-gray-400 font-mono">
                        {brand.id}
                      </span>
                    </div>
                  </div>
                </td>

                {/* Date Added (created_at formatting) */}
                <td className="px-6 py-4">
                  <div className="flex items-center text-sm text-gray-600 gap-2">
                    <CalendarIcon size={14} className="text-gray-400" />
                    <span>
                      {new Date(brand.created_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                </td>

                {/* Actions Row */}
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 transition-all hover:bg-gray-50 hover:text-gray-900 active:scale-95 shadow-sm cursor-pointer"
                      onClick={() => openBrandModal("update", brand)}
                    >
                      <PenIcon size={14} className="stroke-[2.2]" />
                    </button>

                    <button
                      type="button"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent bg-white text-gray-500 transition-all hover:border-red-100 hover:bg-red-50 hover:text-red-600 active:scale-95 cursor-pointer"
                      onClick={() => removeBrand(brand.id)}
                      disabled={removing.includes(brand.id)}
                    >
                      {!removing.includes(brand.id) ? (
                        <TrashIcon size={14} className="stroke-[2.2]" />
                      ) : (
                        <Loader2Icon
                          size={14}
                          className="stroke-[2.2] animate-spin"
                        />
                      )}
                    </button>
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

export default BrandsTable;
