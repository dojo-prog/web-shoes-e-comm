import AdminProductsHeader from "./sections/AdminProductsHeader";
import Searchbox from "./components/Searchbox";
import FilterSelection from "./components/FilterSelection";
import ProductsTable from "./components/ProductsTable";

const AdminProducts = () => {
  return (
    <div className="h-full w-full">
      <AdminProductsHeader />

      <div className="w-full p-4 rounded-md border border-gray-200 shadow flex items-center space-x-2 mb-6">
        <Searchbox />
        <FilterSelection />
        <FilterSelection />
      </div>

      <ProductsTable />
    </div>
  );
};

export default AdminProducts;
