import { PackageOpenIcon, PlusIcon } from "lucide-react";

interface EmptyStateProps {
  onAddProductClick?: () => void;
}

export const EmptyProductsState = ({ onAddProductClick }: EmptyStateProps) => {
  return (
    <div className="w-full rounded-xl border border-dashed border-gray-300 bg-gray-50/50 px-4 py-16 text-center shadow-sm flex flex-col items-center justify-center">
      {/* Icon Container */}
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-400 mb-4 ring-8 ring-gray-50">
        <PackageOpenIcon size={26} className="stroke-[1.5]" />
      </div>

      {/* Heading Text */}
      <h3 className="text-sm font-semibold text-gray-900 mb-1">
        No products found
      </h3>
      <p className="text-xs text-gray-500 max-w-xs mx-auto mb-6">
        Your inventory is empty. Get started by adding a brand new product
        catalog item to your repository.
      </p>

      {onAddProductClick && (
        <button
          type="button"
          onClick={onAddProductClick}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow transition-all hover:bg-blue-700 active:scale-95 cursor-pointer"
        >
          <PlusIcon size={14} className="stroke-[2.5]" />
          Add Product
        </button>
      )}
    </div>
  );
};
