import AdminBrandsHeader from "./sections/AdminBrandsHeader";
import BrandsTable from "./components/BrandsTable";
import useModalStore from "../../../features/ui/store/modal.store";
import BrandModal from "./components/BrandModal";

const AdminBrands = () => {
  const { brandModalOpen } = useModalStore();

  return (
    <div className="h-full w-full">
      <AdminBrandsHeader />

      <BrandsTable />

      {brandModalOpen && <BrandModal />}
    </div>
  );
};

export default AdminBrands;
