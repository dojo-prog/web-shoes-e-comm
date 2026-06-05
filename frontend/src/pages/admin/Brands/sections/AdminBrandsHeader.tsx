import { PlusIcon } from "lucide-react";
import useModalStore from "../../../../features/ui/store/modal.store";

const AdminBrandsHeader = () => {
  // TODO switch to brand modal
  const { openProductModal } = useModalStore();

  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h2 className="text-headline-lg">Brand Management</h2>
        <p className="mt-1 text-sm text-gray-500">
          Monitor your manufacture houses, brand metadata, and associated
          marketplace lines.
        </p>
      </div>

      <button
        type="button"
        className="h-12 px-4 bg-secondary hover:bg-secondary-container flex items-center text-on-secondary rounded-md cursor-pointer transition-colors"
        onClick={() => openProductModal()}
      >
        <PlusIcon className="mr-3" />
        <span className="text-sm font-bold">Add New Brand</span>
      </button>
    </div>
  );
};

export default AdminBrandsHeader;
