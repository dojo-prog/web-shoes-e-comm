import AdminBrandsHeader from "./sections/AdminBrandsHeader";
import BrandsTable from "./components/BrandsTable";

const AdminBrands = () => {
  return (
    <div className="h-full w-full">
      <AdminBrandsHeader />

      <BrandsTable />

      {/* {productModalOpen && <ProductModal />} */}
    </div>
  );
};

export default AdminBrands;
