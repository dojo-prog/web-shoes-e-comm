import { FolderIcon, PlusIcon } from "lucide-react";

interface EmptyStateProps {
  onAddCategoryClick?: () => void;
}

export const EmptyCategoriesState = ({
  onAddCategoryClick,
}: EmptyStateProps) => {
  return (
    <div className="w-full rounded-xl border border-dashed border-gray-300 bg-gray-50/50 px-4 py-16 text-center shadow-sm flex flex-col items-center justify-center">
      {/* Icon Placeholder Container */}
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-400 mb-4 ring-8 ring-gray-50">
        <FolderIcon size={26} className="stroke-[1.5]" />
      </div>

      {/* Narrative Messaging */}
      <h3 className="text-sm font-semibold text-gray-900 mb-1">
        No categories configured
      </h3>
      <p className="text-xs text-gray-500 max-w-xs mx-auto mb-6">
        Your catalog doesn't have any product classifications assigned yet.
        Create your first category to begin grouping merchandise collections.
      </p>

      {/* Primary Call To Action */}
      {onAddCategoryClick && (
        <button
          type="button"
          onClick={onAddCategoryClick}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow transition-all hover:bg-blue-700 active:scale-95 cursor-pointer"
        >
          <PlusIcon size={14} className="stroke-[2.5]" />
          Add Category
        </button>
      )}
    </div>
  );
};
