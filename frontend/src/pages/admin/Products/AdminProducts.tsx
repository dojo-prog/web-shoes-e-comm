import AdminProductsHeader from "./sections/AdminProductsHeader";
import Searchbox from "./components/Searchbox";
import FilterSelection from "./components/FilterSelection";

const AdminProducts = () => {
  return (
    <div className="h-full w-full">
      <AdminProductsHeader />

      <div className="w-full p-4 rounded-md border border-gray-200 shadow flex items-center space-x-2">
        <Searchbox />
        <FilterSelection />
        <FilterSelection />
      </div>
    </div>
  );
};

export default AdminProducts;
