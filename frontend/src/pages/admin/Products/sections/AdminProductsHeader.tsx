import { PlusIcon } from "lucide-react";
import useModalStore from "../../../../features/ui/store/modal.store";

const AdminProductsHeader = () => {
  const { openProductModal } = useModalStore();

  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h2 className="text-headline-lg">Product Catalog</h2>
        <p className="mt-1 text-sm text-gray-500">
          Manage your inventory, pricing, and global storefront listings.
        </p>
      </div>

      <button
        className="h-12 px-4 bg-secondary hover:bg-secondary-container flex items-center text-on-secondary rounded-md cursor-pointer"
        onClick={() => openProductModal()}
      >
        <PlusIcon className="mr-3" />
        <span className="text-sm font-bold">Add New Product</span>
      </button>
    </div>
  );
};

export default AdminProductsHeader;
