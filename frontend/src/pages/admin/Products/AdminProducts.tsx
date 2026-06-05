import AdminProductsHeader from "./sections/AdminProductsHeader";
import Searchbox from "./components/Searchbox";
import FilterSelection from "./components/FilterSelection";
import ProductsTable from "./components/ProductsTable";
import useModalStore from "../../../features/ui/store/modal.store";
import ProductModal from "./components/ProductModal";
import useProductStore from "../../../features/products/store/product.store";
import { useEffect } from "react";

const AdminProducts = () => {
  const { productModalOpen } = useModalStore();
  const { fetchAllProducts } = useProductStore();

  useEffect(() => {
    fetchAllProducts();
  }, []);

  return (
    <div className="h-full w-full">
      <AdminProductsHeader />

      <div className="w-full p-4 rounded-md border border-gray-200 shadow flex items-center space-x-2 mb-6">
        <Searchbox />
        <FilterSelection />
        <FilterSelection />
      </div>

      <ProductsTable />

      {productModalOpen && <ProductModal />}
    </div>
  );
};

export default AdminProducts;
