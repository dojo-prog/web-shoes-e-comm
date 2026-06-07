import { PenIcon, TrashIcon, CalendarIcon, Loader2Icon } from "lucide-react";
import useCategoryStore from "../../../../features/categories/store/category.store";
import useModalStore from "../../../../features/ui/store/modal.store";
import { CategoriesTableLoader } from "./CategoriesTableLoader";
import { EmptyCategoriesState } from "./EmptyCategoriesState";
import type { Category } from "@web-shoes-e-comm/shared";

const headers = ["name", "slug", "date added", "actions"];

const CategoriesTable = () => {
  const { categories, fetchingCategories, removeCategory, removing } =
    useCategoryStore();
  const { openCategoryModal } = useModalStore();

  if (fetchingCategories) return <CategoriesTableLoader rowsCount={5} />;

  if (!categories || categories.length === 0)
    return (
      <EmptyCategoriesState
        onAddCategoryClick={() => openCategoryModal("create")}
      />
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
            {categories.map((category: Category) => (
              <tr
                key={category.id}
                className="group transition-colors duration-200 hover:bg-gray-50/50"
              >
                {/* 1. Category Name & ID Stack */}
                <td className="px-6 py-4">
                  <div className="flex flex-col min-w-0">
                    <span className="truncate text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {category.name}
                    </span>
                    <span className="text-xs font-medium text-gray-400 font-mono">
                      {category.id}
                    </span>
                  </div>
                </td>

                {/* 2. Category Slug Row */}
                <td className="px-6 py-4">
                  <span className="inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10 font-mono max-w-50 truncate">
                    {category.slug ||
                      `/${category.name.toLowerCase().replace(/\s+/g, "-")}`}
                  </span>
                </td>

                {/* 3. Date Added Row */}
                <td className="px-6 py-4">
                  <div className="flex items-center text-sm text-gray-600 gap-2">
                    <CalendarIcon size={14} className="text-gray-400" />
                    <span>
                      {new Date(category.created_at).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        },
                      )}
                    </span>
                  </div>
                </td>

                {/* 4. Actions Row */}
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 transition-all hover:bg-gray-50 hover:text-gray-900 active:scale-95 shadow-sm cursor-pointer"
                      onClick={() => openCategoryModal("update", category)}
                    >
                      <PenIcon size={14} className="stroke-[2.2]" />
                    </button>

                    <button
                      type="button"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent bg-white text-gray-500 transition-all hover:border-red-100 hover:bg-red-50 hover:text-red-600 active:scale-95 cursor-pointer"
                      onClick={() => removeCategory(category.id)}
                      disabled={removing.includes(category.id)}
                    >
                      {!removing.includes(category.id) ? (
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

export default CategoriesTable;
