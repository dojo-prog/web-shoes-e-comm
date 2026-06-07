import { PlusIcon } from "lucide-react";
import useModalStore from "../../../../features/ui/store/modal.store";

const AdminCategoriesHeader = () => {
  const { openCategoryModal } = useModalStore();

  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h2 className="text-headline-lg">Category Management</h2>
        <p className="mt-1 text-sm text-gray-500">
          Organize your product catalog taxonomies, display groups, and filter
          metadata.
        </p>
      </div>

      <button
        type="button"
        className="h-12 px-4 bg-secondary hover:bg-secondary-container flex items-center text-on-secondary rounded-md cursor-pointer transition-colors"
        onClick={() => openCategoryModal("create")}
      >
        <PlusIcon className="mr-3" />
        <span className="text-sm font-bold">Add New Category</span>
      </button>
    </div>
  );
};

export default AdminCategoriesHeader;
